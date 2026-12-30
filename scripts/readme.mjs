// Rewrites the skill tables in README.md from the folders. A summary already in the README is kept.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { about } from '../always-on/skill-vault/vault.mjs';

process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
const titles = { 'always-on': 'Always on', 'vault/idiot/coding': 'idiot: coding and repositories', 'vault/idiot/web-and-ui': 'idiot: web and UI', 'vault/idiot/games': 'idiot: games', 'vault/idiot/writing': 'idiot: writing and publishing', 'vault/idiot/motion-graphics': 'idiot: motion graphics (start with the director)', 'vault/idiot/xr': 'idiot: XR, VR and AR (start with the director)', 'vault/design': 'Design and UI', 'vault/threejs': 'Three.js', 'vault/video': 'Video', 'vault/engineering': 'Engineering, testing and security', 'vault/agents': 'Agent teams', 'vault/claude': 'Claude products', 'vault/seo': 'SEO and AI search', 'vault/marketing': 'Marketing and content', 'vault/business': 'Business and people', 'vault/research': 'Research and sports' };
const under = (at) => fs.readdirSync(at, { withFileTypes: true }).filter((one) => one.isDirectory()).flatMap((one) => { const folder = `${at}/${one.name}`; return fs.existsSync(`${folder}/SKILL.md`) ? [folder] : under(folder); });
const all = [...under('always-on'), ...under('vault')];
const names = all.map((one) => path.basename(one));
const wrong = [...names.filter((one, at) => names.indexOf(one) !== at).map((one) => `twice: ${one}`), ...all.filter((one) => !titles[path.posix.dirname(one)]).map((one) => `no title for the folder of ${one}`), ...all.filter((one) => !about(one).description).map((one) => `no description: ${one}`)];
if (wrong.length) { console.error(wrong.join('\n')); process.exit(1); }

const readme = fs.readFileSync('README.md', 'utf8').replaceAll('\r\n', '\n');
const known = Object.fromEntries([...readme.matchAll(/^\| \[`([^`]+)`\]\([^)]+\) \| (.+) \|$/gm)].map((one) => [one[1], one[2]]));
const short = (text) => { const first = text.split(/(?<=[a-z)])\. /)[0].replaceAll('|', '/').replace(/\.$/, ''); return first.length > 110 ? `${first.slice(0, 110).replace(/\s\S*$/, '')}…` : first; };
const tables = Object.entries(titles).map(([folder, title]) => `### ${title}\n\nIn [\`${folder}/\`](${folder})\n\n| Skill | What it does |\n|-------|--------------|\n${all.filter((one) => path.posix.dirname(one) === folder).map((one) => { const name = path.basename(one); return `| [\`${name}\`](${one}) | ${known[name] ?? short(about(one).description)} |`; }).join('\n')}\n`).join('\n');
const next = readme.replace(/(<!-- skills -->\n)[\s\S]*(\n<!-- \/skills -->)/, (_, a, b) => `${a}\n${tables}${b}`).replace(/\*\*\d+ skills\*\*/, `**${all.length} skills**`);
if (!next.includes('<!-- skills -->')) { console.error('The README has no <!-- skills --> marks.'); process.exit(1); }
fs.writeFileSync('README.md', next);
console.log(`${all.length} skills listed.`);
