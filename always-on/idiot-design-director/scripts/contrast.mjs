/**
 * Which text colour is readable on which fill? Node, no packages.
 *
 *   node contrast.mjs --text "#241326,#ffffff" --on "#D3E2E1,#E2492F,#F2A02E" [--faded 0.8]
 *
 * Checks EVERY text on EVERY fill, at full strength and faded (secondary text, placeholders, finished
 * items). Add --best when the product itself picks the text colour: then only the best one per fill
 * counts. Exit code 1 if something is under 4.5:1 at full strength.
 */
const arg = (name, other) => { const i = process.argv.indexOf(`--${name}`); return i < 0 ? other : process.argv[i + 1]; };
const list = (text) => (text || '').split(',').map((one) => one.trim()).filter(Boolean);
const rgb = (hex) => {
  let h = hex.replace('#', '');
  if (h.length === 3) h = [...h].map((c) => c + c).join('');
  if (!/^[0-9a-f]{6}$/i.test(h)) { console.error(`Not a hex colour: ${hex}`); process.exit(2); }
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
const light = (c) => { const [r, g, b] = c.map((v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [light(a), light(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

const texts = list(arg('text')), fills = list(arg('on')), faded = Number(arg('faded', '0.8'));
if (!texts.length || !fills.length || !(faded > 0 && faded <= 1)) { console.error('Use: --text "#111111,#ffffff" --on "#fill,#fill" [--faded 0.8]'); process.exit(2); }

let bad = 0;
console.log(`fill      text      full   at ${Math.round(faded * 100)}%`);
for (const fill of fills) {
  const on = rgb(fill);
  const all = texts.map((text) => {
    const c = rgb(text);
    return { text, full: ratio(c, on), weak: ratio(c.map((v, i) => v * faded + on[i] * (1 - faded)), on) };
  }).sort((a, b) => b.full - a.full);
  for (const best of process.argv.includes('--best') ? all.slice(0, 1) : all) {
  const note = best.full < 4.5 ? 'UNREADABLE together' : best.weak < 4.5 ? 'never fade text here' : '';
  if (best.full < 4.5) bad++;
  console.log(`${fill.padEnd(10)}${best.text.padEnd(10)}${best.full.toFixed(1).padEnd(7)}${best.weak.toFixed(1).padEnd(7)}${note}`);
  }
}
process.exit(bad ? 1 : 0);
