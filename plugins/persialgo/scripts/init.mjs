// Enables PersiAlgo in a project: copies the persi/ template without overwriting anything,
// and adds one pointer line to CLAUDE.md.
// Usage: node init.mjs [projectDir] [--obsidian]
import fs from 'node:fs';
import path from 'node:path';
import { ENGINE_ROOT, PERSI_DIRNAME, read, write } from './lib.mjs';

const args = process.argv.slice(2);
const wantObsidian = args.includes('--obsidian');
const project = path.resolve(args.find((a) => !a.startsWith('--')) || process.env.CLAUDE_PROJECT_DIR || process.cwd());
const persi = path.join(project, PERSI_DIRNAME);
const created = [];
const kept = [];

function copyTree(src, dest) {
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      fs.mkdirSync(d, { recursive: true });
      copyTree(s, d);
    } else if (fs.existsSync(d)) {
      kept.push(path.relative(project, d));
    } else {
      fs.mkdirSync(path.dirname(d), { recursive: true });
      fs.copyFileSync(s, d);
      created.push(path.relative(project, d));
    }
  }
}

copyTree(path.join(ENGINE_ROOT, 'templates', 'persi'), persi);
if (wantObsidian) copyTree(path.join(ENGINE_ROOT, 'templates', 'obsidian'), persi);
fs.mkdirSync(path.join(persi, '.runtime'), { recursive: true });

// One pointer line in CLAUDE.md, so any Claude session (even without the plugin) knows where memory lives.
const POINTER = 'This project uses PersiAlgo: persistent context lives in persi/ (start with persi/state.md and persi/CONTEXT-MAP.md).';
const claudeMd = path.join(project, 'CLAUDE.md');
const current = read(claudeMd);
if (!current.includes('persi/state.md')) {
  write(claudeMd, (current ? current.replace(/\s*$/, '\n\n') : '') + POINTER + '\n');
  created.push('CLAUDE.md (pointer line added)');
}

process.stdout.write(
  JSON.stringify({ project, persi, created, kept_existing: kept }, null, 2) + '\n'
);
