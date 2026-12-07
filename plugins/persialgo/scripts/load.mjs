// SessionStart hook: loads the small persistent context into a fresh session.
// Runs on startup, resume, /clear and compaction. Whatever this prints becomes context.
import path from 'node:path';
import { ENGINE_ROOT, readStdinJson, persiDir, read, write, clip, runtime } from './lib.mjs';

// Hook output is capped at 10,000 characters; stay safely under it.
const BUDGET = { state: 3200, map: 2200, thread: 2600 };
const MORE = 'open the file for the rest';

const input = await readStdinJson();
const source = input.source || 'startup';
const persi = persiDir(input);

// Never call process.exit() right after writing: on some platforms piped stdout
// is asynchronous and the output would be cut off.
if (!persi) {
  // Installed but not enabled here: one line, nearly free.
  process.stdout.write(
    `PersiAlgo is installed (engine: ${ENGINE_ROOT}) but not enabled in this project. ` +
      `If the user wants persistent context here, suggest /persialgo:init.\n`
  );
} else {
  emit(persi);
}

function emit(persi) {
  // A fresh session (startup or /clear) restarts the exchange counter used for reset hints.
  if (source === 'startup' || source === 'clear') {
    write(path.join(runtime(persi), 'session.json'), JSON.stringify({ count: 0, started: new Date().toISOString() }));
  }

  const protocol = read(path.join(ENGINE_ROOT, 'PROTOCOL.md')).trim();
  const stateRaw = read(path.join(persi, 'state.md'));
  const mapRaw = read(path.join(persi, 'CONTEXT-MAP.md'));
  const threadRaw = read(path.join(persi, 'thread.md'));

  const notes = [];
  if (stateRaw.length > BUDGET.state) notes.push('state.md is over budget: condense it this turn.');
  if (mapRaw.length > BUDGET.map) notes.push('CONTEXT-MAP.md is over budget: merge or prune gates this turn.');

  const out = [
    `# PersiAlgo active · engine: ${ENGINE_ROOT} · project memory: ${persi} · session start: ${source}`,
    protocol,
    notes.length ? `\n> ${notes.join(' ')}` : '',
    '\n---\n## persi/state.md\n' + (clip(stateRaw, BUDGET.state, MORE) || '(empty)'),
    '\n## persi/CONTEXT-MAP.md\n' + (clip(mapRaw, BUDGET.map, MORE) || '(empty)'),
    '\n## persi/thread.md (last exchanges before this session)\n' + (clip(threadRaw, BUDGET.thread, MORE) || '(none yet)'),
  ].join('\n');

  process.stdout.write(out + '\n');
}
