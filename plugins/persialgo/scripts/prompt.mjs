// UserPromptSubmit hook: remembers the user's message for the Stop hook to log,
// and nudges a reset when the thread has run long. Prints nothing most turns (zero tokens).
import path from 'node:path';
import { readStdinJson, persiDir, readJson, write, runtime } from './lib.mjs';

const RESET_HINT_AT = 12; // exchanges since the last reset
const HINT_EVERY = 3;

const input = await readStdinJson();
const persi = persiDir(input);
if (!persi) process.exit(0);

write(
  path.join(runtime(persi), 'pending.json'),
  JSON.stringify({ prompt: input.prompt || '', at: new Date().toISOString(), session: input.session_id || '' })
);

const { count = 0 } = readJson(path.join(runtime(persi), 'session.json'), {});
if (count >= RESET_HINT_AT && (count - RESET_HINT_AT) % HINT_EVERY === 0) {
  process.stdout.write(
    `PersiAlgo: ${count} exchanges since the last reset. If this topic or task is done, ` +
      `update state.md and suggest a reset to the user.\n`
  );
}
