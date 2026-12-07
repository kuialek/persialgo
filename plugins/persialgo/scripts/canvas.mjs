// Obsidian edition (optional). Turned on by the presence of persi/OBSIDIAN.md.
// Reads only core files (CONTEXT-MAP.md) and writes persi/map.canvas in the open
// JSON Canvas format, so Obsidian can show the gates as a mind map.
// Deterministic script: costs zero model tokens. Claude never needs to read map.canvas.
import fs from 'node:fs';
import path from 'node:path';
import { read, write } from './lib.mjs';

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

function vaultRootFor(persi, project) {
  const flag = read(path.join(persi, 'OBSIDIAN.md'));
  const m = flag.match(/^\s*vault-root:\s*(persi|project)\s*$/im);
  return m && m[1].toLowerCase() === 'persi' ? persi : project;
}

function stripComments(md) {
  return md.replace(/<!--[\s\S]*?-->/g, '');
}

export function parseGates(mapMd) {
  const gates = [];
  let section = '';
  for (const line of stripComments(mapMd).split(/\r?\n/)) {
    const h = line.match(/^#{2,6}\s+(.*)$/);
    if (h) {
      section = h[1].trim();
      continue;
    }
    if (!/^\s*[-*]\s+/.test(line)) continue;
    const links = [...line.matchAll(LINK)];
    if (!links.length) continue;
    const condition = line
      .slice(0, links[0].index)
      .replace(/^\s*[-*]\s+/, '')
      .replace(/(→|->|=>|:)\s*$/u, '')
      .trim();
    for (const l of links) gates.push({ section, condition: condition || section || 'link', label: l[1], href: l[2] });
  }
  return gates;
}

export function buildCanvas(persi, project) {
  const vaultRoot = vaultRootFor(persi, project);
  const toVault = (abs) => path.relative(vaultRoot, abs).split(path.sep).join('/');
  const gates = parseGates(read(path.join(persi, 'CONTEXT-MAP.md')));

  const nodes = [
    { id: 'map', type: 'file', file: toVault(path.join(persi, 'CONTEXT-MAP.md')), x: 0, y: 0, width: 400, height: 260, color: '6' },
  ];
  const edges = [];
  const seen = new Map();
  const top = -((gates.length - 1) * 170) / 2;

  gates.forEach((g, i) => {
    if (/^[a-z]+:\/\//i.test(g.href)) return; // skip web links
    const abs = path.resolve(persi, decodeURI(g.href.split('#')[0]));
    let id = seen.get(abs);
    if (!id) {
      id = `n${seen.size + 1}`;
      seen.set(abs, id);
      const inVault = !path.relative(vaultRoot, abs).startsWith('..');
      const isFile = fs.existsSync(abs) ? fs.statSync(abs).isFile() : /\.[a-z0-9]+$/i.test(abs);
      const y = top + i * 170;
      nodes.push(
        inVault && isFile
          ? { id, type: 'file', file: toVault(abs), x: 620, y, width: 380, height: 140 }
          : { id, type: 'text', text: `**${g.label}**\n${toVault(abs)}`, x: 620, y, width: 380, height: 110 }
      );
    }
    const always = /always/i.test(g.section);
    edges.push({
      id: `e${i + 1}`,
      fromNode: 'map',
      fromSide: 'right',
      toNode: id,
      toSide: 'left',
      label: g.condition.length > 70 ? `${g.condition.slice(0, 67)}...` : g.condition,
      ...(always ? { color: '4' } : {}),
    });
  });

  write(path.join(persi, 'map.canvas'), JSON.stringify({ nodes, edges }, null, 2) + '\n');
}

// Allow running by hand: node canvas.mjs /path/to/project
if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('canvas.mjs')) {
  const project = path.resolve(process.argv[2] || process.cwd());
  const persi = path.join(project, 'persi');
  if (fs.existsSync(persi)) buildCanvas(persi, project);
}
