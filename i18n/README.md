# PersiAlgo README translations

[← Back to the README](../README.md)

The English [README](../README.md) is the reference. PersiAlgo is at version **0.2.3**. Every translation below was made with AI help. The mark shows whether a native speaker has checked it.

| Language | Translated for | Check | Passages shown in English |
|---|---|---|---|
| [Español](README.es.md) | 0.2.3 | 🔍 Needs a native check | 0 |
| [日本語](README.ja.md) | 0.2.3 | 🔍 Needs a native check | 0 |
| [简体中文](README.zh-CN.md) | 0.2.3 | 🔍 Needs a native check | 0 |
| [हिन्दी](README.hi.md) | 0.2.3 | 🔍 Needs a native check | 0 |
| [العربية](README.ar.md) | 0.2.3 | 🔍 Needs a native check | 0 |
| [Français](README.fr.md) | 0.2.3 | 🔍 Needs a native check | 0 |
| [Deutsch](README.de.md) | 0.2.3 | 🔍 Needs a native check | 0 |
| [Português (Brasil)](README.pt-BR.md) | 0.2.3 | 🔍 Needs a native check | 0 |
| [Bahasa Indonesia](README.id.md) | 0.2.3 | 🔍 Needs a native check | 0 |
| [Italiano](README.it.md) | 0.2.3 | 🔍 Needs a native check | 0 |
| [Nederlands](README.nl.md) | 0.2.3 | 🔍 Needs a native check | 0 |
| [Polski](README.pl.md) | 0.2.3 | 🔍 Needs a native check | 0 |
| [Türkçe](README.tr.md) | 0.2.3 | 🔍 Needs a native check | 0 |
| [한국어](README.ko.md) | 0.2.3 | 🔍 Needs a native check | 0 |
| [Čeština](README.cs.md) | 0.2.3 | 🔍 Needs a native check | 0 |
| [Tiếng Việt](README.vi.md) | 0.2.3 | 🔍 Needs a native check | 0 |
| [Українська](README.uk.md) | 0.2.3 | 🔍 Needs a native check | 0 |
| [Magyar](README.hu.md) | 0.2.3 | 🔍 Needs a native check | 0 |
| [Русский](README.ru.md) | 0.2.3 | 🔍 Needs a native check | 0 |
| [فارسی](README.fa.md) | 0.2.3 | 🔍 Needs a native check | 0 |
| [Hausa](README.ha.md) | 0.2.3 | ⚠️ Low confidence, needs a native check | 0 |
| [Kiswahili](README.sw.md) | 0.2.3 | ⚠️ Low confidence, needs a native check | 0 |
| [తెలుగు](README.te.md) | 0.2.3 | ⚠️ Low confidence, needs a native check | 0 |
| [मराठी](README.mr.md) | 0.2.3 | ⚠️ Low confidence, needs a native check | 0 |
| [Naijá](README.pcm.md) | 0.2.3 | ⚠️ Low confidence, needs a native check | 0 |
| [اردو](README.ur.md) | 0.2.3 | ⚠️ Low confidence, needs a native check | 0 |
| [বাংলা](README.bn.md) | 0.2.3 | ⚠️ Low confidence, needs a native check | 0 |
| [Bahasa Melayu](README.ms.md) | 0.2.3 | 🔍 Needs a native check | 0 |

🔍 needs a native check · ⚠️ low confidence: the AI was less sure of this language, so expect more mistakes · ✅ checked by a native speaker

## Check or fix a translation

1. Open `i18n/strings/<code>.txt`, for example `i18n/strings/es.txt`. Each passage shows the English after `EN>` and the translation on the next line.
2. Fix the translation lines. Keep commands, file names, links and `<br/>` exactly as in the English. Button names and on-screen messages stay in English, because that is what readers see on screen.
3. When you have checked the whole file as a native speaker, change the line under `@@ meta.review` to `checked`.
4. Run `python3 i18n/tools/readme_i18n.py build` and open a pull request with the strings file and the rebuilt README.

You can also ask Claude: *"check the Spanish README translation with me"*.

## How updates work

- **The English README is the source.** Every translated README is rebuilt from it, so changes of format (new sections, moved text, new tables, new badges) reach every language by themselves.
- **A changed passage shows in English** until it is translated again. Each passage has an ID made from its English text, so when the English changes, the old translation no longer matches and the English shows instead. The count is in the table above and at the top of each translation.
- **A translation that drops a command, a link or a diagram rule also shows in English**, so a slip can't break a page.
- **"Translated for"** is the PersiAlgo version a language was last fully translated for.

| Command | What it does |
|---|---|
| `python3 i18n/tools/readme_i18n.py build` | Rebuilds every translation, the language switcher and this page. Run it after changing `README.md` |
| `python3 i18n/tools/readme_i18n.py status` | Lists what each language is missing |
| `python3 i18n/tools/readme_i18n.py todo <code>` | Prints the passages a language is missing, ready to translate and paste into its strings file |
| `python3 i18n/tools/readme_i18n.py stamp <code>` | Records that a language is translated for the current version (only when nothing is missing) |
| `python3 i18n/tools/readme_i18n.py prune <code>` | Removes passages the English README no longer uses |

To add a language, add it to `i18n/strings/languages.json` (with `"dir": "rtl"` for right-to-left scripts), create `i18n/strings/<code>.txt` with the `meta.` entries copied from another language and translated, then fill it with `todo` and run `build`.
