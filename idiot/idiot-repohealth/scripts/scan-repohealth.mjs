#!/usr/bin/env node
/**
 * Zero-dependency deterministic repository health & AI token-bloat scanner.
 * Usage: node scan-repohealth.mjs [repoRoot] [--json]
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const root = path.resolve(process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : process.cwd());
const asJson = process.argv.includes('--json');

const SKIP_TOP = new Set(['.git', 'node_modules', '.next', 'out', 'coverage']);
const RULE_FILES = ['AGENTS.md', 'CLAUDE.md', 'GEMINI.md', '.cursorrules', '.windsurfrules', '.github/copilot-instructions.md'];
const IGNORE_FILES = ['.gitignore', '.rgignore', '.claudeignore', '.cursorignore'];

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function walkStats(dir) {
  let files = 0;
  let bytes = 0;
  const stack = [dir];
  while (stack.length) {
    const cur = stack.pop();
    let entries;
    try {
      entries = fs.readdirSync(cur, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const e of entries) {
      const full = path.join(cur, e.name);
      if (e.isSymbolicLink()) continue;
      if (e.isDirectory()) {
        stack.push(full);
      } else if (e.isFile()) {
        files++;
        try {
          bytes += fs.statSync(full).size;
        } catch {}
      }
    }
  }
  return { files, bytes, mb: Number((bytes / (1024 * 1024)).toFixed(2)) };
}

function collectFiles(dir, predicate, skipDirs = SKIP_TOP, out = []) {
  if (!fs.existsSync(dir)) return out;
  const stack = [dir];
  while (stack.length) {
    const cur = stack.pop();
    let entries;
    try {
      entries = fs.readdirSync(cur, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const e of entries) {
      if (e.isSymbolicLink()) continue;
      const full = path.join(cur, e.name);
      if (e.isDirectory()) {
        if (!skipDirs.has(e.name)) stack.push(full);
      } else if (e.isFile() && predicate(full, e.name)) {
        out.push(full);
      }
    }
  }
  return out;
}

function git(args, cwd = root) {
  try {
    return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  } catch {
    return null;
  }
}

// 1. Top-level directories
const topDirs = [];
for (const e of fs.readdirSync(root, { withFileTypes: true })) {
  if (!e.isDirectory() || SKIP_TOP.has(e.name)) continue;
  topDirs.push({ name: e.name, ...walkStats(path.join(root, e.name)) });
}
topDirs.sort((a, b) => b.bytes - a.bytes);

// 2. Rule files & exact duplicate detection
const rules = [];
const ruleByHash = new Map();
for (const rel of RULE_FILES) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) continue;
  const buf = fs.readFileSync(full);
  const hash = sha256(buf.toString('utf8').replace(/\r\n/g, '\n').trim());
  const lines = buf.toString('utf8').split(/\r?\n/).length;
  rules.push({ file: rel, bytes: buf.length, lines, hash: hash.slice(0, 12) });
  ruleByHash.set(hash, [...(ruleByHash.get(hash) ?? []), rel]);
}
const duplicateRuleGroups = [...ruleByHash.values()].filter((g) => g.length > 1);

// 3. Ignore files check
const missingIgnores = IGNORE_FILES.filter((f) => !fs.existsSync(path.join(root, f)));

// 4. Workspace skills & agent log bloat
const skillDirs = ['.agents/skills', '.claude/skills', '.codex/skills']
  .map((rel) => {
    const full = path.join(root, rel);
    if (!fs.existsSync(full)) return null;
    const count = fs.readdirSync(full, { withFileTypes: true }).filter((d) => d.isDirectory()).length;
    return { path: rel, skillCount: count, ...walkStats(full) };
  })
  .filter(Boolean);

// 5. Markdown duplicates & large text/code files (>=60 KB) outside ignored/vendor/video folders
const mdSkip = new Set([...SKIP_TOP, '.tmp', 'generated', '.vercel', '.swc']);
const mdFiles = collectFiles(root, (_full, name) => /\.(md|mdx)$/i.test(name), mdSkip);
const mdHashGroups = new Map();
for (const full of mdFiles) {
  try {
    const norm = fs.readFileSync(full, 'utf8').replace(/\r\n/g, '\n').trim();
    if (norm.length < 500) continue;
    const h = sha256(norm);
    const rel = path.relative(root, full).replace(/\\/g, '/');
    mdHashGroups.set(h, [...(mdHashGroups.get(h) ?? []), { file: rel, kb: Number((Buffer.byteLength(norm) / 1024).toFixed(1)) }]);
  } catch {}
}
const duplicateDocs = [...mdHashGroups.values()].filter((g) => g.length > 1);

const largeTextFiles = collectFiles(
  root,
  (full, name) =>
    /\.(md|txt|json|yaml|yml|html|ts|tsx|js|css)$/i.test(name) &&
    name !== 'package-lock.json' &&
    !/[\\/]public[\\/](videos|media)[\\/]/i.test(full),
  mdSkip,
)
  .map((full) => {
    const sz = fs.statSync(full).size;
    return { file: path.relative(root, full).replace(/\\/g, '/'), kb: Number((sz / 1024).toFixed(1)) };
  })
  .filter((x) => x.kb >= 60)
  .sort((a, b) => b.kb - a.kb)
  .slice(0, 20);

// 6. Loose root planning/guide/assessment markdowns
const looseRootDocs = fs
  .readdirSync(root, { withFileTypes: true })
  .filter((e) => e.isFile() && /\.md$/i.test(e.name) && /(plan|guide|assessment|handoff|audit|todo|task)/i.test(e.name))
  .map((e) => e.name);

// 7. Submodule health
const submodules = [];
const gitmodulesPath = path.join(root, '.gitmodules');
if (fs.existsSync(gitmodulesPath)) {
  const raw = fs.readFileSync(gitmodulesPath, 'utf8');
  const blocks = raw.split(/\[submodule\s+"[^"]+"\]/).slice(1);
  for (const b of blocks) {
    const pMatch = b.match(/^\s*path\s*=\s*(.+)$/m);
    const uMatch = b.match(/^\s*url\s*=\s*(.+)$/m);
    if (!pMatch) continue;
    const subPath = pMatch[1].trim();
    const url = uMatch ? uMatch[1].trim() : null;
    const lsFiles = git(['ls-files', '-s', subPath]);
    const indexSha = lsFiles ? lsFiles.split(/\s+/)[1] : null;
    const workSha = git(['rev-parse', 'HEAD'], path.join(root, subPath));
    let remoteHasIndexSha = null;
    if (url && indexSha) {
      const remoteHeads = git(['ls-remote', url]);
      if (remoteHeads !== null) {
        const localRemoteContain = git(['branch', '-r', '--contains', indexSha], path.join(root, subPath));
        remoteHasIndexSha = Boolean((localRemoteContain && localRemoteContain.trim()) || remoteHeads.includes(indexSha));
      }
    }
    submodules.push({ path: subPath, url, indexSha, workSha, inSyncLocally: indexSha === workSha, remoteHasIndexSha });
  }
}

const report = {
  root,
  topDirs: topDirs.slice(0, 15),
  rules,
  duplicateRuleGroups,
  missingIgnores,
  skillDirs,
  duplicateDocs,
  largeTextFiles,
  looseRootDocs,
  submodules,
};

if (asJson) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(`=== IdiotRepoHealth Scan: ${root} ===\n`);
  console.log('1. Top Directories (excl. .git, node_modules, .next):');
  for (const d of report.topDirs) console.log(`   - ${d.name.padEnd(24)} ${String(d.files).padStart(6)} files | ${d.mb} MB`);

  console.log('\n2. Instruction / Rule Files:');
  for (const r of report.rules) console.log(`   - ${r.file.padEnd(24)} ${String(r.lines).padStart(5)} lines (${r.bytes} B) [${r.hash}]`);
  if (report.duplicateRuleGroups.length) {
    console.log(`   ! DUPLICATE RULE FILES: ${report.duplicateRuleGroups.map((g) => g.join(' == ')).join('; ')}`);
  }

  console.log('\n3. Missing Search/AI Ignore Files:', report.missingIgnores.length ? report.missingIgnores.join(', ') : 'None (all present)');

  console.log('\n4. Workspace Skill Directories:', report.skillDirs.length ? '' : 'None');
  for (const s of report.skillDirs) console.log(`   - ${s.path}: ${s.skillCount} skills (${s.files} files, ${s.mb} MB)`);

  console.log('\n5. Exact Duplicate Markdown Docs:', report.duplicateDocs.length ? '' : 'None');
  for (const g of report.duplicateDocs) console.log(`   - ${g.map((x) => `${x.file} (${x.kb} KB)`).join(' == ')}`);

  console.log('\n6. Largest Searchable Text/Code Files (>=60 KB):');
  for (const f of report.largeTextFiles.slice(0, 12)) console.log(`   - ${f.file} (${f.kb} KB)`);

  console.log('\n7. Loose Root Plan/Guide Docs:', report.looseRootDocs.length ? report.looseRootDocs.join(', ') : 'None');

  console.log('\n8. Submodules:', report.submodules.length ? '' : 'None');
  for (const s of report.submodules) {
    console.log(`   - ${s.path}: index=${s.indexSha?.slice(0, 8)} worktree=${s.workSha?.slice(0, 8)} inSync=${s.inSyncLocally} onRemote=${s.remoteHasIndexSha}`);
  }
}
