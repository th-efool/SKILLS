#!/usr/bin/env node
// Finds skills in the vault and keeps the apps' skill folders small. Node 18+, no packages.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const readJson = (file, or) => { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return or; } };
const isSkill = (folder) => fs.existsSync(path.join(folder, 'SKILL.md'));
const folders = (at) => (fs.existsSync(at) ? fs.readdirSync(at) : []).filter((one) => !one.startsWith('.') && fs.statSync(path.join(at, one), { throwIfNoEntry: false })?.isDirectory());

/** The name and description at the top of a SKILL.md, also when the description runs over several lines. */
export function about(folder) {
  const head = fs.readFileSync(path.join(folder, 'SKILL.md'), 'utf8').replace(/^\uFEFF/, '').match(/^---\s*\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  const get = (key) => (head.match(new RegExp(`^${key}:[ \\t]*((?:.*)(?:\\r?\\n(?:[ \\t]+.*|(?=\\r?\\n)))*)`, 'm'))?.[1] ?? '').replace(/^[>|][-+]?\s/, '').replace(/\s+/g, ' ').trim().replace(/^(["'])(.*)\1$/, '$2');
  return { name: get('name') || path.basename(folder), description: get('description') };
}

/** Every app's skill folder in one home, each real folder once: some are links to another. */
export function places(home) {
  const seen = new Set();
  return ['.claude/skills', '.gemini/config/skills', '.codex/skills', '.agents/skills'].map((one) => path.join(home, one)).filter((one) => {
    if (!fs.existsSync(one)) return false;
    const real = fs.realpathSync(one).toLowerCase();
    return !seen.has(real) && seen.add(real);
  });
}

/** Moves a folder, also to another drive. */
export function move(from, to) {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  try { fs.renameSync(from, to); } catch { fs.cpSync(from, to, { recursive: true, errorOnExist: true, force: false }); fs.rmSync(from, { recursive: true }); }
}

export function tidy({ home, vault, always }, really, say = console.log) {
  let count = 0;
  for (const place of places(home)) for (const name of folders(place)) {
    const from = path.join(place, name);
    if (always.includes(name) || !isSkill(from)) continue;
    // A linked skill belongs to whatever made the link, such as another installer.
    if (fs.lstatSync(from).isSymbolicLink()) { say(`linked, left alone: ${from}`); continue; }
    let to = path.join(vault, name);
    // One already there wins; the other is kept where the search does not look.
    for (let n = 1; fs.existsSync(to); n++) to = path.join(vault, '.duplicates', `${name}-${n}`);
    say(`${really ? 'moved' : 'would move'} ${from} -> ${to}`);
    if (really) move(from, to);
    count++;
  }
  say(really ? `${count} moved.` : count ? `${count} to move. Nothing was changed. To do it: --tidy with install.mjs, --yes with vault.mjs.` : 'Nothing to tidy.');
}

const words = (text) => (text.toLowerCase().replace(/three\.?js/g, 'threejs').match(/[a-z0-9]+/g) ?? []).filter((one) => !['a', 'an', 'the', 'for', 'to', 'of', 'and', 'or', 'in', 'on', 'my', 'me', 'with', 'use', 'make', 'skill', 'it', 'is'].includes(one)).map((one) => (one.length > 4 ? one.replace(/(ations?|ing|ers?|ed|es|s|e)$/, '') : one));

export function find(vault, asked, most = 5) {
  const all = folders(vault).filter((one) => isSkill(path.join(vault, one))).map((folder) => {
    const one = about(path.join(vault, folder));
    return { ...one, folder, inName: new Set(words(`${one.name} ${folder}`)), inText: new Set(words(one.description)) };
  });
  const query = [...new Set(words(asked))];
  const plain = asked.trim().toLowerCase().replace(/^\//, '').replace(/[^a-z0-9]+/g, '-');
  // A word that few skills have says more than one that many have.
  const worth = new Map(query.map((word) => [word, Math.log(1 + all.length / (1 + all.filter((one) => one.inName.has(word) || one.inText.has(word)).length))]));
  const scored = all.map((one) => {
    const exact = [one.name, one.folder].some((name) => name.toLowerCase() === plain || name.toLowerCase().replaceAll('-', '') === plain.replaceAll('-', ''));
    return { ...one, score: (exact ? 1000 : 0) + query.reduce((sum, word) => sum + worth.get(word) * (one.inName.has(word) ? 2.5 : one.inText.has(word) ? 1 : 0), 0) };
  }).filter((one) => one.score > 0).sort((a, b) => b.score - a.score || a.folder.length - b.folder.length);
  if (scored[0]?.score >= 1000) return scored.slice(0, 1);
  const names = new Set();
  return scored.filter((one) => one.score >= scored[0].score * 0.4 && !names.has(one.name) && names.add(one.name)).slice(0, most);
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const config = readJson(path.join(here, 'vault.json'));
  if (!config) { console.error('vault.json is missing. Run install.mjs from the SKILLS repository.'); process.exit(1); }
  const home = config.home ?? os.homedir();
  const [command, ...rest] = process.argv.slice(2);
  if (command === 'find' && rest.length) {
    const plain = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '');
    const shown = config.always.find((one) => plain(one) === plain(rest.join('')));
    if (shown) { console.log(`${shown} is not archived. It is in the app's own skill list; load it from there.`); process.exit(0); }
    const found = find(config.vault, rest.join(' '));
    if (!found.length) console.log('No archived skill matches. Carry on without one.');
    for (const one of found) console.log(`${one.name}\n  ${one.description.length > 260 ? `${one.description.slice(0, 260)}…` : one.description}\n  ${path.join(config.vault, one.folder, 'SKILL.md')}`);
  } else if (command === 'list') {
    const by = {};
    for (const one of folders(config.vault)) if (isSkill(path.join(config.vault, one))) (by[config.subjects?.[one] ?? 'other'] ??= []).push(one);
    for (const subject of Object.keys(by).sort()) console.log(`${subject}: ${by[subject].join(', ')}`);
  } else if (command === 'tidy') tidy({ home, vault: config.vault, always: config.always }, rest.includes('--yes'));
  else console.log('vault.mjs find <words> | list | tidy [--yes]');
}
