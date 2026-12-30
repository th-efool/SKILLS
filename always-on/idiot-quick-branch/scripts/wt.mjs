#!/usr/bin/env node
/**
 * Fast worktrees. Node 20+, git, no packages.
 *   wt.mjs start <task> [--from <ref>]   wt.mjs full <folder>   wt.mjs park <folder>   wt.mjs remove <folder>   wt.mjs list
 *
 * Copying or hard-linking node_modules takes minutes on Windows (tens of thousands of files), so:
 *  - a finished worktree is parked with its installed packages and reused by the next task;
 *  - without one, node_modules gets one link per package into a checkout with the same lockfile. Packages that
 *    belong to the repository itself are linked to the worktree's own copy, never to the other checkout's.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const LOCKS = { 'package-lock.json': ['npm', 'ci', '--prefer-offline', '--no-audit', '--no-fund'], 'pnpm-lock.yaml': ['pnpm', 'install', '--frozen-lockfile', '--prefer-offline'], 'yarn.lock': ['yarn', 'install', '--frozen-lockfile'], 'bun.lock': ['bun', 'install', '--frozen-lockfile'], 'bun.lockb': ['bun', 'install', '--frozen-lockfile'] };
const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 28 }).trim();
const tried = (run, or = '') => { try { return run(); } catch { return or; } };
const stop = (words) => { console.error(words); process.exit(1); };
const same = (a, b) => path.relative(a, b) === '';

const [command, name, ...rest] = process.argv.slice(2);
const here = ['full', 'park', 'remove'].includes(command) ? path.resolve(name ?? stop('Which folder?')) : process.cwd();
if (!fs.existsSync(here)) stop(`No such folder: ${here}`);
const common = tried(() => path.resolve(here, git(here, 'rev-parse', '--git-common-dir'))) || stop('Not a git repository.');
const trees = () => git(here, 'worktree', 'list', '--porcelain').split(/\r?\n\r?\n/).map((one) => path.resolve(one.match(/^worktree (.+)$/m)[1])).filter((one) => fs.existsSync(path.join(one, '.git')));
const main = trees()[0];
const home = path.join(main, '.tmp', 'worktrees');

// What we know about a worktree lives in its git folder, where it can never be committed.
const note = (tree, state) => path.join(path.resolve(tree, git(tree, 'rev-parse', '--git-dir')), `quick-branch.${state}`);
const stateOf = (tree) => (fs.existsSync(note(tree, 'busy')) ? 'busy' : fs.existsSync(note(tree, 'parked')) ? 'parked' : null);
const lockOf = (tree) => { const file = Object.keys(LOCKS).find((one) => fs.existsSync(path.join(tree, one))); return file && { file, id: git(tree, 'hash-object', file) }; };
const isLink = (at) => !!fs.lstatSync(at, { throwIfNoEntry: false })?.isSymbolicLink();
const linkMark = (tree) => path.join(tree, 'node_modules', '.linked-from');
const modeOf = (tree) => (!fs.existsSync(path.join(tree, 'node_modules')) ? 'none' : isLink(path.join(tree, 'node_modules')) || fs.existsSync(linkMark(tree)) ? 'links' : 'full');
/** The lockfile that the packages in a worktree were installed from; empty after an install that never finished. */
const installed = (tree) => tried(() => fs.readFileSync(path.join(tree, 'node_modules', '.installed-lock'), 'utf8'), modeOf(tree) === 'full' && !stateOf(tree) ? lockOf(tree)?.id : '');

function link(donor, tree) {
  const [from, to, root] = [path.join(donor, 'node_modules'), path.join(tree, 'node_modules'), fs.realpathSync(donor)];
  const put = (rel) => {
    fs.mkdirSync(path.join(to, rel), { recursive: true });
    for (const entry of fs.readdirSync(path.join(from, rel), { withFileTypes: true })) {
      // Caches are written to, so every worktree has its own.
      if (!rel && ['.cache', '.vite', '.vite-temp', '.vitest', '.linked-from', '.installed-lock'].includes(entry.name)) continue;
      const inside = path.join(rel, entry.name);
      const source = path.join(from, inside);
      if (entry.isSymbolicLink()) {
        const target = tried(() => fs.realpathSync(source));
        if (!target) continue;
        const own = path.relative(root, target);
        const local = !own.startsWith('..') && !path.isAbsolute(own) && !own.split(path.sep).includes('node_modules');
        if (local || fs.statSync(target).isDirectory()) fs.symlinkSync(local ? path.join(tree, own) : target, path.join(to, inside), 'junction');
        else fs.symlinkSync(target, path.join(to, inside));
      } else if (entry.isDirectory()) {
        if (!rel && (entry.name.startsWith('@') || entry.name === '.bin')) put(inside);
        else fs.symlinkSync(source, path.join(to, inside), 'junction');
      } else fs.copyFileSync(source, path.join(to, inside));
    }
  };
  put('');
  fs.writeFileSync(linkMark(tree), donor);
}

const modules = (tree) => tried(() => git(tree, 'config', '-f', '.gitmodules', '--get-regexp', '\\.path$')).split(/\r?\n/).filter(Boolean).map((line) => line.slice(line.indexOf(' ') + 1)).filter((at) => fs.existsSync(path.join(tree, at, '.git')));
const changed = (tree, ...more) => execFileSync('git', ['status', '--porcelain', ...more], { cwd: tree, encoding: 'utf8', maxBuffer: 1 << 28 }).split(/\r?\n/).filter(Boolean);
const output = /^ M ("?)(dist|build)\//;
/** Files of a submodule that an install or build wrote again. */
const built = (tree) => changed(tree).filter((one) => output.test(one)).map((one) => one.slice(3).replaceAll('"', ''));
/** Work that would be lost, also inside submodules; rebuilt output does not count. */
const unsaved = (tree) => [...changed(tree, '--ignore-submodules=dirty'), ...modules(tree).flatMap((at) => changed(path.join(tree, at)).filter((one) => !output.test(one)).map((one) => `${one}   (in ${at})`))].join('\n');

function submodules(tree) {
  if (!fs.existsSync(path.join(tree, '.gitmodules'))) return;
  for (const line of tried(() => git(tree, 'config', '-f', '.gitmodules', '--get-regexp', '\\.path$')).split(/\r?\n/).filter(Boolean)) {
    const [key, at] = [line.slice(0, line.indexOf(' ')).slice('submodule.'.length, -'.path'.length), line.slice(line.indexOf(' ') + 1)];
    const store = path.join(common, 'modules', key);
    // This computer's saved address can be out of date, so the one in the repository is second.
    const url = tried(() => git(tree, 'config', '-f', '.gitmodules', `submodule.${key}.url`));
    const get = (...first) => spawnSync('git', [...first, 'submodule', 'update', '--init', ...(fs.existsSync(store) ? ['--reference', store] : []), '--', at], { cwd: tree, encoding: 'utf8' });
    let got = get();
    if (got.status && /^(https:|ssh:|git@)/.test(url)) got = get('-c', `submodule.${key}.url=${url}`);
    if (got.status) console.log(`! submodule ${at} was not checked out: ${got.stderr.trim().split('\n').pop()}`);
  }
}

function tell(tree, branch, began) {
  const scripts = tried(() => JSON.parse(fs.readFileSync(path.join(tree, 'package.json'), 'utf8')).scripts, {}) ?? {};
  const lock = lockOf(tree);
  const mode = modeOf(tree) === 'full' && lock && installed(tree) !== lock.id ? 'old' : modeOf(tree);
  console.log(`folder  ${tree}\nbranch  ${branch}\nmode    ${mode}\ntook    ${((Date.now() - began) / 1000).toFixed(1)} s`);
  if (mode === 'links') console.log(`linked  ${fs.readFileSync(linkMark(tree), 'utf8')}`);
  if (scripts.prebuild) console.log(`next    npm run prebuild   (only if the task needs what it builds)`);
  if (fs.existsSync(path.join(tree, 'prisma', 'schema.prisma'))) console.log(`next    npx prisma generate   (before types or database code)`);
}

if (command === 'start') {
  const began = Date.now();
  const slug = (name ?? stop('What is the task called?')).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || stop('Give the task a short name in letters.');
  const remote = tried(() => git(main, 'remote')).split(/\r?\n/).includes('origin');
  if (remote && spawnSync('git', ['fetch', '-q', 'origin'], { cwd: main }).status) console.log('! could not fetch; starting from what is known here');
  const base = rest[rest.indexOf('--from') + 1] && rest.includes('--from') ? rest[rest.indexOf('--from') + 1]
    : tried(() => git(main, 'rev-parse', '--abbrev-ref', 'origin/HEAD')) || ['origin/main', 'origin/master', 'main', 'master'].find((one) => tried(() => git(main, 'rev-parse', '--verify', '-q', one))) || 'HEAD';
  let branch = slug;
  for (let n = 2; tried(() => git(main, 'rev-parse', '--verify', '-q', `refs/heads/${branch}`)) || tried(() => git(main, 'rev-parse', '--verify', '-q', `refs/remotes/origin/${branch}`)); n++) branch = `${slug}-${n}`;
  const lock = Object.keys(LOCKS).map((file) => ({ file, id: tried(() => git(main, 'rev-parse', '-q', '--verify', `${base}:${file}`)) })).find(({ id }) => id);

  // 1. A parked one, best with the same packages. Renaming its note takes it: only one can win.
  const parked = trees().filter((tree) => stateOf(tree) === 'parked' && !tried(() => unsaved(tree), 'x'));
  parked.sort((a, b) => Number(installed(b) === lock?.id) - Number(installed(a) === lock?.id));
  const donor = lock && donorFor(lock.id);
  for (const tree of parked) {
    // Older packages are still a quick update away, unless good ones can be linked right now.
    if (donor && modeOf(tree) === 'full' && installed(tree) !== lock.id) continue;
    if (!tried(() => { fs.renameSync(note(tree, 'parked'), note(tree, 'busy')); return true; })) continue;
    git(tree, 'switch', '-q', '--no-track', '-c', branch, base);
    submodules(tree);
    if (modeOf(tree) === 'links') unlink(tree);
    if (modeOf(tree) === 'none') share(tree, lock);
    tell(tree, branch, began);
    process.exit(0);
  }

  // 2. A new one.
  if (!tried(() => git(main, 'check-ignore', '-q', '.tmp/worktrees/x') || 'yes')) fs.appendFileSync(path.join(common, 'info', 'exclude'), '\n/.tmp/worktrees/\n');
  fs.mkdirSync(home, { recursive: true });
  let tree = path.join(home, branch);
  for (let n = 2; fs.existsSync(tree); n++) tree = path.join(home, `${branch}-${n}`);
  const made = spawnSync('git', ['-c', 'checkout.workers=0', 'worktree', 'add', '-q', '--no-track', '-b', branch, tree, base], { cwd: main, encoding: 'utf8' });
  if (made.status) stop(made.stderr);
  fs.writeFileSync(note(tree, 'busy'), '');
  submodules(tree);
  share(tree, lock);
  tell(tree, branch, began);
} else if (command === 'full') {
  const lock = lockOf(here) ?? stop('No lockfile here.');
  if (git(here, 'status', '--porcelain', '--', lock.file)) stop(`Commit ${lock.file} first.`);
  if (modeOf(here) === 'full' && installed(here) === lock.id) { console.log('Already has its own packages.'); process.exit(0); }
  if (same(here, main) || !stateOf(here)) stop('Only for worktrees made by this script.');
  if (modeOf(here) === 'links') unlink(here);
  // Over older packages npm install only fetches what changed; npm ci would start from nothing.
  const update = lock.file === 'package-lock.json' && installed(here);
  if (update) fs.unlinkSync(path.join(here, 'node_modules', '.installed-lock'));
  const ran = spawnSync(update ? 'npm install --prefer-offline --no-audit --no-fund' : LOCKS[lock.file].join(' '), { cwd: here, stdio: 'inherit', shell: true });
  if (ran.status) stop('The install failed; see above.');
  if (update) git(here, 'checkout', '--', lock.file);
  fs.writeFileSync(path.join(here, 'node_modules', '.installed-lock'), lock.id);
  console.log('mode    full');
} else if (command === 'park') {
  if (!stateOf(here)) stop('Not a worktree of this script.');
  if (stateOf(here) === 'parked') { console.log('Already parked.'); process.exit(0); }
  const open = unsaved(here);
  if (open) stop(`Commit or throw away these first:\n${open}`);
  const branch = git(here, 'branch', '--show-current');
  // Rebuilt output goes back, so the next task can move the submodules.
  for (const at of modules(here)) for (const one of built(path.join(here, at))) git(path.join(here, at), 'checkout', '-q', '--', one);
  git(here, 'switch', '-q', '--detach');
  fs.renameSync(note(here, 'busy'), note(here, 'parked'));
  console.log(`Parked. The branch ${branch} keeps its commits.`);
} else if (command === 'remove') {
  if (!stateOf(here)) stop('Not a worktree of this script.');
  const open = unsaved(here);
  if (open) stop(`Commit or throw away these first:\n${open}`);
  if (!git(here, 'branch', '--show-current') && !git(here, 'branch', '-a', '--contains', 'HEAD').split(/\r?\n/).some((one) => one && !one.includes('('))) stop('Its last commits are on no branch.');
  // Links go first, by themselves: nothing may follow them into the other checkout.
  if (modeOf(here) === 'links') unlink(here);
  process.chdir(main);
  // Submodules make git ask for --force; everything was checked above.
  const gone = spawnSync('git', ['worktree', 'remove', '--force', here], { cwd: main, encoding: 'utf8' });
  if (gone.status) stop(`${gone.stderr.trim()}\nA terminal or program is still open in that folder. Close it (or cd out), then delete what is left; the links are already gone.`);
  console.log('Removed. Its branch stays.');
} else if (command === 'list') {
  for (const tree of trees()) { const state = stateOf(tree); if (state) console.log(`${state.padEnd(7)}${modeOf(tree).padEnd(6)}${(git(tree, 'branch', '--show-current') || '-').padEnd(30)}${tree}`); }
} else stop('wt.mjs start <task> [--from <ref>] | full <folder> | park <folder> | remove <folder> | list');

/** Links break when their donor goes away, so one of ours or the main checkout comes before anybody else's. */
function donorFor(id) {
  const good = trees().filter((one) => modeOf(one) === 'full' && installed(one) === id);
  return good.find((one) => stateOf(one)) ?? good[0];
}
function share(tree, lock) { const donor = lock && donorFor(lock.id); if (donor) link(donor, tree); }
/** Takes away node_modules made of links. The links are removed, never what they lead to. */
function unlink(tree) {
  const at = path.join(tree, 'node_modules');
  if (isLink(at)) return fs.unlinkSync(at);
  const clear = (folder) => {
    for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
      const one = path.join(folder, entry.name);
      if (entry.isSymbolicLink()) { try { fs.unlinkSync(one); } catch { fs.rmdirSync(one); } } else if (entry.isDirectory()) clear(one); else fs.unlinkSync(one);
    }
    fs.rmdirSync(folder);
  };
  clear(at);
}
