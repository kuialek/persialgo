// Stop hook: records the finished exchange without using any model tokens.
//  - appends the full exchange to persi/log/YYYY-MM-DD.md (searchable history)
//  - rewrites persi/thread.md with the last few exchanges (loaded at the next session start)
//  - if persi/OBSIDIAN.md exists, regenerates persi/map.canvas for Obsidian
// It never blocks Claude from stopping and never prints into the conversation.
import fs from 'node:fs';
import path from 'node:path';
import { readStdinJson, persiDir, projectDir, readJson, write, append, clip, today, clock, runtime } from './lib.mjs';

const KEEP_EXCHANGES = 3;
const CLIP = { you: 700, claude: 1100 };

try {
  const input = await readStdinJson();
  const persi = persiDir(input);
  if (!persi) process.exit(0);

  const rt = runtime(persi);
  const pendingFile = path.join(rt, 'pending.json');
  const pending = readJson(pendingFile, {});
  const you = (pending.prompt || '').trim();
  const claude = (input.last_assistant_message || '').trim();

  if (you || claude) {
    const now = new Date();

    // 1. Full log, one file per day.
    append(
      path.join(persi, 'log', `${today(now)}.md`),
      `\n### ${clock(now)}\n**You:** ${you || '(no prompt captured)'}\n\n**Claude:** ${claude || '(no text reply)'}\n`
    );

    // 2. Rolling thread of the last few exchanges.
    const threadFile = path.join(rt, 'thread.json');
    const thread = readJson(threadFile, []);
    thread.push({ at: `${today(now)} ${clock(now)}`, you, claude });
    const recent = thread.slice(-KEEP_EXCHANGES);
    write(threadFile, JSON.stringify(recent));
    write(
      path.join(persi, 'thread.md'),
      '<!-- Written automatically after every reply. Do not edit. -->\n' +
        recent
          .map((e) => `### ${e.at}\n**You:** ${clip(e.you, CLIP.you)}\n\n**Claude:** ${clip(e.claude, CLIP.claude)}\n`)
          .join('\n')
    );

    // 3. Exchange counter for reset hints.
    const sessionFile = path.join(rt, 'session.json');
    const session = readJson(sessionFile, { count: 0 });
    session.count = (session.count || 0) + 1;
    write(sessionFile, JSON.stringify(session));
  }

  try {
    fs.rmSync(pendingFile, { force: true });
  } catch {}

  // 4. Optional Obsidian edition: one flag file turns it on.
  if (fs.existsSync(path.join(persi, 'OBSIDIAN.md'))) {
    const { buildCanvas } = await import('./canvas.mjs');
    buildCanvas(persi, projectDir(input));
  }
} catch {
  // Recording is best-effort; never interfere with the session.
}
process.exit(0);
