#!/usr/bin/env node
/**
 * idiot-memory survey: zero-dependency, read-only repo scan for memory bootstrap.
 * Usage: node survey-memory.mjs [repoRoot] [--json]
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const root = path.resolve(args.find(a => !a.startsWith('--')) ?? process.cwd());
const asJson = args.includes('--json');

const SKIP = new Set(['.git', 'node_modules', '.godot', '.import', '.next', 'dist', 'build', 'builds',
  'out', 'coverage', 'target', '.venv', 'venv', '__pycache__', '.mono', 'Library', 'Temp', 'obj', 'bin']);
const RULE_FILES = ['AGENTS.md', 'CLAUDE.md', 'GEMINI.md', '.cursorrules', '.windsurfrules',
  '.github/copilot-instructions.md', 'CLAUDE.local.md'];
const IGNORE_FILES = ['.gitignore', '.ignore', '.rgignore', '.claudeignore', '.cursorignore'];
const STACK_MARKERS = {
  'project.godot': 'Godot', 'package.json': 'Node/JS', 'tsconfig.json': 'TypeScript',
  'Cargo.toml': 'Rust', 'pyproject.toml': 'Python', 'requirements.txt': 'Python', 'go.mod': 'Go',
  'pom.xml': 'Java/Maven', 'build.gradle': 'Gradle', 'CMakeLists.txt': 'C/C++ CMake', 'Makefile': 'Make',
  'ProjectSettings/ProjectVersion.txt': 'Unity', 'Gemfile': 'Ruby', 'composer.json': 'PHP',
};
const DOMAIN_LINE_BUDGET = 300, DOMAIN_BYTE_BUDGET = 30 * 1024, INDEX_LINE_BUDGET = 80;
const BUDGET = { 'AGENTS.md': 60, 'CLAUDE.md': 20 };

const exists = p => fs.existsSync(path.join(root, p));
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const lines = s => s.split(/\r?\n/).length;
const rel = p => path.relative(root, p).split(path.sep).join('/');

function walk(dir, out = []) {
  let ents; try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch { return out; }
  for (const e of ents) {
    if (SKIP.has(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out);
    else if (e.isFile()) { try { out.push({ path: rel(full), size: fs.statSync(full).size }); } catch {} }
  }
  return out;
}

const files = walk(root);
const report = { root, stack: [], topDirs: [], ruleFiles: [], ruleDupes: [], ignoreFiles: {},
  harvest: [], memory: null, gitLog: [] };

for (const [m, name] of Object.entries(STACK_MARKERS)) if (exists(m)) report.stack.push(`${name} (${m})`);

const dirs = {};
for (const f of files) {
  const top = f.path.includes('/') ? f.path.split('/')[0] + '/' : '(root files)';
  (dirs[top] ??= { files: 0, bytes: 0 }); dirs[top].files++; dirs[top].bytes += f.size;
}
report.topDirs = Object.entries(dirs).map(([d, v]) => ({ dir: d, files: v.files, mb: +(v.bytes / 1048576).toFixed(2) }))
  .sort((a, b) => b.mb - a.mb);

// Instruction files + duplicated non-trivial lines across them
const lineOwners = new Map();
for (const r of RULE_FILES) {
  if (!exists(r)) continue;
  const txt = read(r);
  const n = lines(txt);
  report.ruleFiles.push({ file: r, lines: n, bytes: Buffer.byteLength(txt), budget: BUDGET[r] ?? null,
    overBudget: BUDGET[r] ? n > BUDGET[r] : false, importsAgents: /^@AGENTS\.md/m.test(txt) });
  for (const l of txt.split(/\r?\n/)) {
    const k = l.trim().replace(/^[-*\d.)\s>]+/, '').toLowerCase();
    if (k.length < 40) continue;
    (lineOwners.get(k) ?? lineOwners.set(k, new Set()).get(k)).add(r);
  }
}
const memIndex = ['MEMORY/00_INDEX_AND_RULES.md', ...(exists('MEMORY') ? fs.readdirSync(path.join(root, 'MEMORY'))
  .filter(f => /^00_.*\.md$/.test(f)).map(f => 'MEMORY/' + f) : [])].find(exists);
if (memIndex) for (const l of read(memIndex).split(/\r?\n/)) {
  const k = l.trim().replace(/^[-*\d.)\s>]+/, '').toLowerCase();
  if (lineOwners.has(k)) lineOwners.get(k).add(memIndex);
}
for (const [k, owners] of lineOwners) if (owners.size > 1) report.ruleDupes.push({ files: [...owners], line: k.slice(0, 120) });

for (const i of IGNORE_FILES) report.ignoreFiles[i] = exists(i);

// Markdown outside MEMORY = harvest candidates
report.harvest = files.filter(f => /\.md$/i.test(f.path) && !f.path.startsWith('MEMORY/') && !RULE_FILES.includes(f.path)
  && !/(^|\/)(addons|vendor|third_party)\//.test(f.path))
  .map(f => ({ file: f.path, kb: +(f.size / 1024).toFixed(1), lines: lines(read(f.path)) }))
  .sort((a, b) => b.kb - a.kb).slice(0, 40);

// Existing MEMORY/
if (exists('MEMORY')) {
  const memFiles = files.filter(f => f.path.startsWith('MEMORY/') && /\.md$/i.test(f.path) && !f.path.startsWith('MEMORY/archive/'));
  const indexTxt = memIndex ? read(memIndex) : '';
  const allPaths = new Set(files.map(f => f.path));
  const refRe = /`([\w.\-]+(?:\/[\w.\-]+)+\.[A-Za-z0-9]{1,8})`|res:\/\/([\w.\-\/]+\.[A-Za-z0-9]{1,8})/g;
  report.memory = memFiles.map(f => {
    const txt = read(f.path), n = lines(txt);
    const isIndex = /\/00_/.test(f.path);
    const broken = new Set();
    for (const m of txt.matchAll(refRe)) {
      const p = (m[1] ?? m[2]).replace(/^\.\//, '');
      if (/[*{}<>]/.test(p) || /^(user|https?):/.test(p) || !/[A-Za-z]/.test(p.split('/')[0])) continue;
      const candidates = [p, 'MEMORY/' + p, path.posix.join(path.posix.dirname(f.path), p)];
      if (candidates.some(c => allPaths.has(c) || exists(c))) continue;
      // Paths written relative to a subfolder (e.g. a pack dir under assets/)
      if (files.some(x => x.path.endsWith('/' + p) || x.path.includes('/' + p + '/'))) continue;
      broken.add(p);
    }
    const changelogEntries = (txt.match(/^- \*{0,2}\d{4}-\d{2}-\d{2}/gm) ?? []).length;
    return {
      file: f.path, lines: n, kb: +(f.size / 1024).toFixed(1),
      overBudget: isIndex ? n > INDEX_LINE_BUDGET : (n > DOMAIN_LINE_BUDGET || f.size > DOMAIN_BYTE_BUDGET),
      hasHotFacts: /^## Hot Facts/m.test(txt), hasGotchas: /^## .*Gotchas/mi.test(txt),
      inIndex: isIndex || indexTxt.includes(path.posix.basename(f.path)),
      changelogEntries, brokenRefs: [...broken].slice(0, 15), brokenRefCount: broken.size,
    };
  });
}

try {
  report.gitLog = execFileSync('git', ['-C', root, 'log', '--oneline', '-40'], { encoding: 'utf8' }).trim().split('\n');
} catch { report.gitLog = ['(no git history)']; }

if (asJson) { console.log(JSON.stringify(report, null, 2)); process.exit(0); }

const h = t => console.log(`\n## ${t}`);
console.log(`# idiot-memory survey — ${root}`);
h('Stack'); console.log(report.stack.join(', ') || '(no markers found)');
h('Top-level dirs (by MB)'); for (const d of report.topDirs.slice(0, 25)) console.log(`${d.dir.padEnd(32)} ${String(d.files).padStart(6)} files ${String(d.mb).padStart(9)} MB`);
h('Instruction files (always-loaded = paid every turn)');
if (!report.ruleFiles.length) console.log('(none)');
for (const r of report.ruleFiles) console.log(`${r.file.padEnd(34)} ${String(r.lines).padStart(4)} lines ${String(r.bytes).padStart(7)} B${r.budget ? `  budget ${r.budget}${r.overBudget ? '  OVER' : ''}` : ''}${r.file === 'CLAUDE.md' ? (r.importsAgents ? '  imports @AGENTS.md' : '  does NOT import @AGENTS.md') : ''}`);
console.log(`Always-loaded total: ${report.ruleFiles.filter(r => r.file !== 'AGENTS.md' || !report.ruleFiles.find(x => x.file === 'CLAUDE.md')?.importsAgents).reduce((s, r) => s + r.lines, 0)} lines (approx, CLAUDE.md + imports)`);
h(`Duplicated rule lines across instruction files / memory index (${report.ruleDupes.length})`);
for (const d of report.ruleDupes.slice(0, 20)) console.log(`- [${d.files.join(' + ')}] ${d.line}`);
h('Ignore files'); console.log(Object.entries(report.ignoreFiles).map(([k, v]) => `${k}: ${v ? 'yes' : 'MISSING'}`).join('  '));
h('Harvest candidates (Markdown outside MEMORY, largest first)');
for (const m of report.harvest) console.log(`${m.file.padEnd(60)} ${String(m.kb).padStart(7)} KB ${String(m.lines).padStart(5)} lines`);
h('Existing MEMORY/');
if (!report.memory) console.log('(none — Fresh mode)');
else for (const m of report.memory) {
  const flags = [m.overBudget && 'OVER-BUDGET', !m.inIndex && 'NOT-IN-INDEX', !/\/00_/.test(m.file) && !m.hasHotFacts && 'no-hot-facts',
    m.changelogEntries > 30 && `changelog ${m.changelogEntries}>30`, m.brokenRefCount && `${m.brokenRefCount} broken refs`].filter(Boolean);
  console.log(`${m.file.padEnd(52)} ${String(m.lines).padStart(4)} lines ${String(m.kb).padStart(6)} KB  ${flags.join(', ')}`);
  if (m.brokenRefs.length) console.log(`    broken: ${m.brokenRefs.join(', ')}`);
}
h('Recent commits'); for (const l of report.gitLog) console.log(l);
