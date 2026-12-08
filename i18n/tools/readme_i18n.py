#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-or-later
"""PersiAlgo README translations: build, check and update them. Python 3 standard library only.

Run from anywhere inside the repository:

  python3 i18n/tools/readme_i18n.py build          rebuild every i18n/README.<code>.md, the language
                                                    switcher in README.md, and the status page i18n/README.md
  python3 i18n/tools/readme_i18n.py status         per language: version, review status, passages in English
  python3 i18n/tools/readme_i18n.py todo <code>    print the passages <code> is missing, ready to translate
  python3 i18n/tools/readme_i18n.py stamp <code>   record that <code> is translated for the current version
  python3 i18n/tools/readme_i18n.py prune <code>   drop entries the English README no longer uses

How it works. README.md is the source. It is split into passages (a heading, a paragraph, a table cell,
a diagram label), and each passage gets an ID made from its English text. A translation file,
i18n/strings/<code>.txt, maps IDs to translated text. Building rebuilds each translated README from the
English one, so any change of format (new sections, moved text, new tables, new badges) carries over by
itself. A passage whose English changed has a new ID, so it shows in English until someone translates it
again. A translated passage that drops a command, a link or a diagram rule also shows in English.
"""
import hashlib, json, re, sys, unicodedata
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
README = ROOT / 'README.md'
I18N = ROOT / 'i18n'
STRINGS = I18N / 'strings'
LANGS_FILE = STRINGS / 'languages.json'
PLUGIN_JSON = ROOT / 'plugins' / 'persialgo' / '.claude-plugin' / 'plugin.json'

REVIEW = {
    'unchecked': ('🔍', 'NOTE', 'needs_native_check', 'e3a008', 'Needs a native check'),
    'low-confidence': ('⚠️', 'WARNING', 'low_confidence', 'c0392b', 'Low confidence, needs a native check'),
    'checked': ('✅', 'TIP', 'checked_by_a_native_speaker', '2e7d32', 'Checked by a native speaker'),
}
META_KEYS = ['meta.version', 'meta.review', 'meta.note', 'meta.check', 'meta.translated_for', 'meta.stale']
CODE_RE = re.compile(r'`[^`]+`')
LINK_RE = re.compile(r'\]\(([^)\s]+)\)')
HREF_RE = re.compile(r'href="([^"]+)"')


# ---------------------------------------------------------------- passages

def pid(text):
    return hashlib.sha1(text.encode('utf-8')).hexdigest()[:8]


def gh_slug(text):
    """GitHub's heading anchor: lowercase, letters/digits/-/_ kept, spaces to hyphens."""
    text = re.sub(r'<[^>]+>', '', text)
    text = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', text)
    text = text.replace('`', '').replace('*', '').strip().lower()
    out = []
    for ch in text:
        cat = unicodedata.category(ch)
        if ch in '-_' or cat[0] in 'LN' or cat in ('Mn', 'Mc'):
            out.append(ch)
        elif ch == ' ':
            out.append('-')
    return ''.join(out)


def split_readme(src):
    """Return (skeleton, passages). The skeleton has {P:id} where a passage goes and {A:slug} for anchors.
    passages: ordered dict id -> (english text, kind) with kind 'mermaid' or 'text'."""
    passages, out = {}, []

    def slot(text, kind='text'):
        k = pid(text)
        passages.setdefault(k, (text, kind))
        return '{P:%s}' % k

    fence, in_comment = None, False
    for line in src.split('\n'):
        st = line.strip()
        if in_comment:
            out.append(line)
            in_comment = '-->' not in line
            continue
        if fence is not None:
            if st.startswith('```'):
                fence = None
                out.append(line)
            elif fence == 'mermaid':
                out.append(line if st.startswith('%%') else
                           re.sub(r'"([^"]+)"', lambda m: '"' + slot(m.group(1), 'mermaid') + '"', line))
            elif re.search(r'\s{2,}[✗✓←] ', line):          # comments in a folder tree
                m = re.match(r'^(.*?\s{2,}[✗✓←] )(.*)$', line)
                out.append(m.group(1) + slot(m.group(2)))
            else:
                out.append(line)
            continue
        if st.startswith('```'):
            fence = 'mermaid' if st == '```mermaid' else 'code'
            out.append(line)
            continue
        if st.startswith('<!--') and '-->' not in st:
            in_comment = True
            out.append(line)
            continue
        if (not st or st == '---' or st.startswith('<!--') or st.startswith('[![') or st.startswith('🌐 ')
                or re.fullmatch(r'</?(table|tr|div[^>]*|details|a name="[^"]+"></a|img [^>]*)>', st)):
            out.append(line)
            continue
        m = re.fullmatch(r'(<(h3|th[^>]*|td[^>]*)>)(.*)(</(h3|th|td)>)', st)
        if m:
            out.append(m.group(1) + slot(m.group(3)) + m.group(4)); continue
        m = re.fullmatch(r'(<details>)?(<summary>)(<b>)?(.*?)(</b>)?(</summary>)', st)
        if m:
            out.append((m.group(1) or '') + m.group(2) + (m.group(3) or '') + slot(m.group(4))
                       + (m.group(5) or '') + m.group(6)); continue
        m = re.fullmatch(r'(<p align="right"><a href="#readme-top">)(.*)(</a></p>)', st)
        if m:
            out.append(m.group(1) + slot(m.group(2)) + m.group(3)); continue
        m = re.match(r'^(#{1,6} )(.*)$', line)
        if m:
            out.append(m.group(1) + '{A:%s}' % gh_slug(m.group(2)) + slot(m.group(2))); continue
        if st.startswith('|'):
            if re.fullmatch(r'\|(\s*:?-+:?\s*\|)+', st):
                out.append(line); continue
            cells = [c.strip() for c in st.strip('|').split(' | ')]
            out.append('| ' + ' | '.join(slot(c) if c else '' for c in cells) + ' |'); continue
        if re.match(r'^\s*> \[!\w+\]$', line):
            out.append(line); continue
        m = re.match(r'^(\s*(?:[-*] |\d+\. |> )?)(.*)$', line)
        prefix, text = m.group(1), m.group(2)
        cm = re.search(r'\s*(<!--.*-->)\s*$', text)
        comment = ''
        if cm:
            text, comment = text[:cm.start()], ' ' + cm.group(1)
        out.append(prefix + slot(text) + comment)
    return '\n'.join(out), passages


# ---------------------------------------------------------------- translation files

def read_strings(path):
    """Entries: '@@ id', an optional 'EN> english' line, then the translation on the next line."""
    entries, key, en = {}, None, None
    if not path.exists():
        return entries
    for line in path.read_text(encoding='utf-8').split('\n'):
        if line.startswith('@@ '):
            key, en = line[3:].strip(), None
            continue
        if key is None:
            continue
        if line.startswith('EN> ') and en is None:
            en = line[4:]
            continue
        entries[key] = {'en': en, 'text': line}
        key = None
    return entries


def write_strings(path, lang, entries, passages, keep_unused=True):
    """Write entries in README order, each with its current English. Entries the README no longer
    uses are kept at the end (prune removes them)."""
    head = [
        f'# PersiAlgo README translation: {lang["name"]} ({lang["code"]})',
        '# Each passage is "@@ <id>", the English after "EN> ", and the translation on the next line.',
        '# Keep commands, file names, links and <br/> exactly as in the English. Leave a translation line',
        '# empty to show the English. Build with: python3 i18n/tools/readme_i18n.py build',
        '',
    ]
    lines = head[:]
    for k in META_KEYS:
        if k in entries:
            lines += ['@@ ' + k, entries[k]['text']]
    for k, (en, _) in passages.items():
        if k in entries:
            lines += ['@@ ' + k, 'EN> ' + en, entries[k]['text']]
    unused = [k for k in entries if not k.startswith('meta.') and k not in passages]
    if keep_unused and unused:
        lines += ['', '# No longer used by the English README. Remove with: readme_i18n.py prune ' + lang['code']]
        for k in unused:
            e = entries[k]
            lines += ['@@ ' + k] + (['EN> ' + e['en']] if e.get('en') is not None else []) + [e['text']]
    path.write_text('\n'.join(lines) + '\n', encoding='utf-8')


def has_words(text):
    t = CODE_RE.sub('', text).replace('PersiAlgo', '')
    t = re.sub(r'\]\([^)]*\)', ']', t)
    t = re.sub(r'<[^>]+>', '', t)
    return any(unicodedata.category(c)[0] == 'L' for c in t)


def problems(en, tr, kind):
    p = []
    if Counter(CODE_RE.findall(en)) != Counter(CODE_RE.findall(tr)):
        p.append('commands or code differ')
    if Counter(LINK_RE.findall(en) + HREF_RE.findall(en)) != Counter(LINK_RE.findall(tr) + HREF_RE.findall(tr)):
        p.append('links differ')
    if tr.count('**') % 2:
        p.append('unbalanced **')
    if kind == 'mermaid' and ('"' in tr or tr.count('<br/>') != en.count('<br/>')):
        p.append('diagram label breaks the diagram')
    return p


def fix_bold(line):
    """GitHub won't close **bold** that ends in punctuation right before a letter (common in CJK,
    Korean, Turkish). Turn such pairs into <b>..</b>, leaving code spans alone."""
    parts = re.split(r'(`[^`]*`)', line)
    text, spans = '', []
    for i, part in enumerate(parts):
        if i % 2:
            spans.append(part); text += '\x00%d\x00' % (len(spans) - 1)
        else:
            text += part
    pos = [m.start() for m in re.finditer(r'\*\*', text)]
    out, last = [], 0
    is_p = lambda ch: unicodedata.category(ch)[0] in 'PS'
    for a, b in zip(pos[0::2], pos[1::2]):
        inner = re.sub(r'\x00\d+\x00', 'x', text[a + 2:b])
        before = text[a - 1] if a else ' '
        after = text[b + 2] if b + 2 < len(text) else ' '
        bad = inner and ((is_p(inner[-1]) and after.isalnum()) or (is_p(inner[0]) and before.isalnum()))
        out += [text[last:a], ('<b>' + text[a + 2:b] + '</b>') if bad else text[a:b + 2]]
        last = b + 2
    out.append(text[last:])
    return re.sub(r'\x00(\d+)\x00', lambda m: spans[int(m.group(1))], ''.join(out))


# ---------------------------------------------------------------- build

def langs():
    return json.loads(LANGS_FILE.read_text(encoding='utf-8'))


def current_version():
    return json.loads(PLUGIN_JSON.read_text(encoding='utf-8'))['version']


def badge(label, message, color):
    esc = lambda s: s.replace('-', '--').replace(' ', '_')
    return f'https://img.shields.io/badge/{esc(label)}-{esc(message)}-{color}'


def resolve(lang, passages):
    """Return (texts by id, list of ids shown in English with a reason)."""
    entries = read_strings(STRINGS / f'{lang["code"]}.txt')
    texts, english = {}, []
    for k, (en, kind) in passages.items():
        e = entries.get(k)
        tr = e['text'] if e else ''
        if not tr.strip():
            texts[k] = en
            if has_words(en):
                english.append((k, 'not translated yet'))
            continue
        bad = problems(en, tr, kind)
        if bad:
            texts[k] = en
            english.append((k, '; '.join(bad)))
        else:
            texts[k] = fix_bold(tr)
    return entries, texts, english


def switcher(current, rel_prefix):
    items = []
    for l in [{'code': 'en', 'name': 'English'}] + langs():
        if l['code'] == current:
            items.append(f'**{l["name"]}**')
        elif l['code'] == 'en':
            items.append('[English](../README.md)')
        else:
            items.append(f'[{l["name"]}]({rel_prefix}README.{l["code"]}.md)')
    return '🌐 ' + ' · '.join(items)


def build_lang(lang, skel, passages):
    entries, texts, english = resolve(lang, passages)
    meta = lambda k, d='': entries.get(k, {}).get('text', d)
    version = meta('meta.version', '?')
    review = meta('meta.review', 'unchecked')
    icon, alert, bmsg, bcolor, _ = REVIEW.get(review, REVIEW['unchecked'])

    text = re.sub(r'\{P:([0-9a-f]{8})\}', lambda m: texts[m.group(1)], skel)
    text = re.sub(r'\{A:([^}]+)\}', lambda m: '<a name="%s"></a>' % m.group(1), text)

    def rel(t):
        if t.startswith(('#', 'http://', 'https://', 'mailto:')):
            return t
        if t == 'i18n':
            return './'
        if t.startswith('i18n/'):
            return t[5:]
        return '../' + t
    text = LINK_RE.sub(lambda m: '](' + rel(m.group(1)) + ')', text)
    text = re.sub(r'(src|href)="([^"]+)"', lambda m: '%s="%s"' % (m.group(1), rel(m.group(2))), text)
    text = re.sub(r'🌐 .*', lambda m: switcher(lang['code'], ''), text, count=1)

    lines = text.split('\n')
    # translation badges after the last badge of the header
    start = lines.index('<!-- LANGUAGES:START -->')
    last_badge = max(i for i in range(start) if lines[i].startswith('[!['))
    lines[last_badge + 1:last_badge + 1] = [
        f'[![Translated for PersiAlgo {version}]({badge("translated for", "PersiAlgo " + version, "D97757")})](README.md)',
        f'[![{REVIEW.get(review, REVIEW["unchecked"])[4]}]({badge("translation", bmsg.replace("_", " "), bcolor)})](README.md)',
    ]
    # callout after the header
    end = lines.index('<!-- LANGUAGES:END -->')
    close = next(i for i in range(end, len(lines)) if lines[i].strip() == '</div>')
    second = meta('meta.note') + ' ' + meta('meta.translated_for').replace('{version}', version)
    if english:
        second += ' ' + meta('meta.stale').replace('{count}', str(len(english)))
    call = ['', f'> [!{alert}]']
    if review != 'checked':
        call += [f'> {icon} ' + fix_bold(meta('meta.check')), '>']
    call += ['> ' + second.strip()]
    lines[close + 1:close + 1] = call

    if lang.get('dir') == 'rtl':
        lines = [l.replace('<p align="right"><a href="#readme-top">', '<p align="left"><a href="#readme-top">')
                 for l in lines]
        out, inside = [], False
        for l in lines:
            if l.strip().startswith('```'):
                out += (['', '<div dir="ltr">', '', l] if not inside else [l, '', '</div>', ''])
                inside = not inside
            else:
                out.append(l)
        lines = [out[0], '', '<div dir="rtl">'] + out[1:]
        while lines and not lines[-1].strip():
            lines.pop()
        lines += ['', '</div>']
    (I18N / f'README.{lang["code"]}.md').write_text('\n'.join(lines).rstrip('\n') + '\n', encoding='utf-8')
    return version, review, english


def update_english_switcher():
    src = README.read_text(encoding='utf-8')
    new = re.sub(r'(?m)^🌐 .*$', lambda m: switcher('en', 'i18n/').replace('[English](../README.md)', '**English**'),
                 src, count=1)
    new = new.replace('🌐 **English** · **English**', '🌐 **English**')
    if new != src:
        README.write_text(new, encoding='utf-8')


def status_page(rows, version):
    out = [
        '# PersiAlgo README translations',
        '',
        '[← Back to the README](../README.md)',
        '',
        f'The English [README](../README.md) is the reference. PersiAlgo is at version **{version}**. Every translation below was made with AI help. The mark shows whether a native speaker has checked it.',
        '',
        '| Language | Translated for | Check | Passages shown in English |',
        '|---|---|---|---|',
    ]
    for l, v, review, english in rows:
        icon, *_, label = REVIEW.get(review, REVIEW['unchecked'])
        out.append(f'| [{l["name"]}](README.{l["code"]}.md) | {v} | {icon} {label} | {len(english)} |')
    out += [
        '',
        '🔍 needs a native check · ⚠️ low confidence: the AI was less sure of this language, so expect more mistakes · ✅ checked by a native speaker',
        '',
        '## Check or fix a translation',
        '',
        '1. Open `i18n/strings/<code>.txt`, for example `i18n/strings/es.txt`. Each passage shows the English after `EN>` and the translation on the next line.',
        '2. Fix the translation lines. Keep commands, file names, links and `<br/>` exactly as in the English. Button names and on-screen messages stay in English, because that is what readers see on screen.',
        '3. When you have checked the whole file as a native speaker, change the line under `@@ meta.review` to `checked`.',
        '4. Run `python3 i18n/tools/readme_i18n.py build` and open a pull request with the strings file and the rebuilt README.',
        '',
        'You can also ask Claude: *"check the Spanish README translation with me"*.',
        '',
        '## How updates work',
        '',
        '- **The English README is the source.** Every translated README is rebuilt from it, so changes of format (new sections, moved text, new tables, new badges) reach every language by themselves.',
        '- **A changed passage shows in English** until it is translated again. Each passage has an ID made from its English text, so when the English changes, the old translation no longer matches and the English shows instead. The count is in the table above and at the top of each translation.',
        '- **A translation that drops a command, a link or a diagram rule also shows in English**, so a slip can\'t break a page.',
        '- **"Translated for"** is the PersiAlgo version a language was last fully translated for.',
        '',
        '| Command | What it does |',
        '|---|---|',
        '| `python3 i18n/tools/readme_i18n.py build` | Rebuilds every translation, the language switcher and this page. Run it after changing `README.md` |',
        '| `python3 i18n/tools/readme_i18n.py status` | Lists what each language is missing |',
        '| `python3 i18n/tools/readme_i18n.py todo <code>` | Prints the passages a language is missing, ready to translate and paste into its strings file |',
        '| `python3 i18n/tools/readme_i18n.py stamp <code>` | Records that a language is translated for the current version (only when nothing is missing) |',
        '| `python3 i18n/tools/readme_i18n.py prune <code>` | Removes passages the English README no longer uses |',
        '',
        'To add a language, add it to `i18n/strings/languages.json` (with `"dir": "rtl"` for right-to-left scripts), create `i18n/strings/<code>.txt` with the `meta.` entries copied from another language and translated, then fill it with `todo` and run `build`.',
        '',
    ]
    (I18N / 'README.md').write_text('\n'.join(out), encoding='utf-8')


def cmd_build(_):
    skel, passages = split_readme(README.read_text(encoding='utf-8'))
    update_english_switcher()
    skel, passages = split_readme(README.read_text(encoding='utf-8'))
    rows = []
    for l in langs():
        v, review, english = build_lang(l, skel, passages)
        rows.append((l, v, review, english))
        note = f'{len(english)} in English' if english else 'complete'
        print(f'{l["code"]:6} translated for {v:7} {review:15} {note}')
    status_page(rows, current_version())


def cmd_status(_):
    skel, passages = split_readme(README.read_text(encoding='utf-8'))
    for l in langs():
        entries, texts, english = resolve(l, passages)
        unused = [k for k in entries if not k.startswith('meta.') and k not in passages]
        v = entries.get('meta.version', {}).get('text', '?')
        print(f'{l["code"]:6} translated for {v:7} {len(english):3} in English, {len(unused)} unused')
        for k, why in english:
            print(f'         {k}  {why}: {passages[k][0][:70]}')


def cmd_todo(args):
    code = args[0]
    lang = next(l for l in langs() if l['code'] == code)
    skel, passages = split_readme(README.read_text(encoding='utf-8'))
    _, _, english = resolve(lang, passages)
    for k, why in english:
        print(f'@@ {k}\nEN> {passages[k][0]}\n')


def cmd_stamp(args):
    code = args[0]
    lang = next(l for l in langs() if l['code'] == code)
    skel, passages = split_readme(README.read_text(encoding='utf-8'))
    entries, _, english = resolve(lang, passages)
    if english:
        sys.exit(f'{code}: {len(english)} passages still show in English; translate them first (todo {code}).')
    entries['meta.version'] = {'en': None, 'text': current_version()}
    write_strings(STRINGS / f'{code}.txt', lang, entries, passages)
    print(f'{code}: translated for {current_version()}')


def cmd_prune(args):
    code = args[0]
    lang = next(l for l in langs() if l['code'] == code)
    skel, passages = split_readme(README.read_text(encoding='utf-8'))
    entries = read_strings(STRINGS / f'{code}.txt')
    kept = {k: v for k, v in entries.items() if k.startswith('meta.') or k in passages}
    write_strings(STRINGS / f'{code}.txt', lang, kept, passages, keep_unused=False)
    print(f'{code}: removed {len(entries) - len(kept)} unused passages')


if __name__ == '__main__':
    cmds = {'build': cmd_build, 'status': cmd_status, 'todo': cmd_todo, 'stamp': cmd_stamp, 'prune': cmd_prune}
    if len(sys.argv) < 2 or sys.argv[1] not in cmds:
        sys.exit(__doc__)
    cmds[sys.argv[1]](sys.argv[2:])
