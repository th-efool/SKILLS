#!/usr/bin/env node
/**
 * Installs these skills for Claude Code, Codex and Antigravity. Node 18+, no packages.
 *   node install.mjs            install; skills that are already there are left alone
 *   --update                    also bring skills that are already there up to date (your version is kept in the vault)
 *   --tidy                      also move your other skills out of the apps' folders into the vault
 *   --apps claude,codex         only these apps (default: every one of claude, codex, antigravity that is on this computer)
 *   --vault <folder>            where the vault goes (default: ~/.skill-vault)
 *   --home <folder>             another user's home folder
 *   --dry                       only say what would happen
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { places, readJson, tidy } from './always-on/skill-vault/vault.mjs';

const repo = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const has = (flag) => args.includes(flag);
const value = (flag) => (has(flag) ? args[args.indexOf(flag) + 1] : undefined);
const known = ['--update', '--tidy', '--apps', '--vault', '--home', '--dry'];
const odd = args.find((one) => one.startsWith('--') && !known.includes(one));
if (odd) { console.error(`Unknown option ${odd}. Use ${known.join(', ')}.`); process.exit(1); }

const home = path.resolve(value('--home') ?? os.homedir());
const dry = has('--dry');
const apps = { claude: ['.claude', '.claude/skills'], codex: ['.codex', '.codex/skills'], antigravity: ['.gemini', '.gemini/config/skills'] };
const chosen = value('--apps')?.split(',') ?? Object.keys(apps).filter((one) => fs.existsSync(path.join(home, apps[one][0])));
if (!chosen.length || chosen.some((one) => !apps[one])) { console.error('Found none of the apps. Name them: --apps claude,codex,antigravity'); process.exit(1); }

const before = Object.values(apps).map(([, at]) => readJson(path.join(home, at, 'skill-vault', 'vault.json'))).find(Boolean);
const vault = path.resolve(value('--vault') ?? before?.vault ?? path.join(home, '.skill-vault'));
const under = (at) => fs.readdirSync(at, { withFileTypes: true }).filter((one) => one.isDirectory()).flatMap((one) => { const folder = path.join(at, one.name); return fs.existsSync(path.join(folder, 'SKILL.md')) ? [folder] : under(folder); });
const always = under(path.join(repo, 'always-on'));
const archived = under(path.join(repo, 'vault'));

const files = (at, rel = '') => fs.readdirSync(path.join(at, rel), { withFileTypes: true }).flatMap((one) => (one.isDirectory() ? files(at, path.join(rel, one.name)) : [path.join(rel, one.name)]));
const text = (file) => fs.readFileSync(file).toString('latin1').replaceAll('\r\n', '\n');
const differs = (from, to) => files(from).some((one) => !fs.existsSync(path.join(to, one)) || text(path.join(from, one)) !== text(path.join(to, one)));

function put(from, to, count) {
  if (!fs.existsSync(path.join(to, 'SKILL.md'))) count.new++;
  else if (!differs(from, to)) { count.same++; return; }
  else if (!has('--update')) { count.kept.push(path.basename(to)); return; }
  else {
    count.updated++;
    if (!dry) {
      let old; let n = 1;
      do old = path.join(vault, '.duplicates', `${path.basename(to)}-${n++}`); while (fs.existsSync(old));
      fs.cpSync(to, old, { recursive: true });
    }
  }
  // Files of yours that are not in this repository stay.
  if (!dry) fs.cpSync(from, to, { recursive: true });
}
const report = (where, count) => console.log(`${where}\n  ${count.new} new, ${count.same} already the same, ${count.updated} updated${count.kept.length ? `, ${count.kept.length} different and left alone (--update replaces them): ${count.kept.join(', ')}` : ''}`);
const fresh = () => ({ new: 0, same: 0, updated: 0, kept: [] });

const toVault = fresh();
for (const from of archived) put(from, path.join(vault, path.basename(from)), toVault);
report(`Vault: ${vault}`, toVault);

// One list for all apps. Names you added yourself to an earlier vault.json stay always-on.
const config = {
  vault, ...(value('--home') ? { home } : {}),
  always: [...new Set([...always.map((one) => path.basename(one)), ...(before?.always ?? []).filter((one) => !archived.some((from) => path.basename(from) === one))])],
  subjects: Object.fromEntries(archived.map((one) => [path.basename(one), path.relative(path.join(repo, 'vault'), path.dirname(one)).split(path.sep).join('/')])),
};
if (!dry) for (const one of chosen) fs.mkdirSync(path.join(home, apps[one][1]), { recursive: true });
const done = new Set();
for (const one of chosen) {
  const at = path.join(home, apps[one][1]);
  const real = fs.existsSync(at) ? fs.realpathSync(at) : at;
  if (done.has(real)) { console.log(`${at}\n  the same folder as another app's`); continue; }
  done.add(real);
  const count = fresh();
  for (const from of always) put(from, path.join(at, path.basename(from)), count);
  if (!dry) fs.writeFileSync(path.join(at, 'skill-vault', 'vault.json'), `${JSON.stringify(config, null, 2)}\n`);
  report(`Always on: ${at}`, count);
}
const extra = places(home).length;
if (extra) { console.log(has('--tidy') ? '\nTidy' : '\nTidy (only shown; --tidy does it)'); tidy({ home, vault, always: config.always }, has('--tidy') && !dry); }
console.log('\nStart a new chat for the change to show.');
