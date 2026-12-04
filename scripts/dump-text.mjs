import fs from 'node:fs';
import i18n from '../src/i18n/index.js';
import { detectiveRounds } from '../src/data/quiz.js';
import { SARI_LINES } from '../src/data/sari.js';
import { studyAreas } from '../src/data/sites.js';
import { atlasSites } from '../src/data/atlas.js';

const OUT = '/home/gaballahtech/Documents/txt/sothis-echo-text.txt';

function flatten(obj, prefix, out) {
  for (const [k, v] of Object.entries(obj || {})) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) flatten(v, key, out);
    else if (Array.isArray(v)) out.push(`${key}: ${JSON.stringify(v)}`);
    else out.push(`${key}: ${v}`);
  }
}

const L = [];
const push = (s = '') => L.push(s);

push('SOTHIS ECHO — FULL SITE TEXT');
push(`Generated: ${new Date().toISOString()}`);
push('');

for (const lang of ['en', 'ar']) {
  push(`=== UI STRINGS (${lang.toUpperCase()}) ===`);
  const bundle = i18n.getResourceBundle(lang, 'translation') || {};
  const out = [];
  flatten(bundle, '', out);
  out.sort();
  for (const line of out) push(line);
  push('');
}

push('=== DETECTIVE GAME (quiz) ===');
detectiveRounds.forEach((r, i) => {
  push(`\nRound ${i + 1}: ${r.title?.en || r.title || ''}`);
  if (r.brief) push(`brief: ${r.brief.en || r.brief}`);
  if (r.question) push(`question: ${r.question.en || r.question}`);
  if (r.options) for (const o of r.options) push(`  - ${o.label?.en || o.label || o.id}`);
  if (r.answer) push(`answer: ${r.answer}`);
  if (r.explanation) push(`explanation: ${r.explanation.en || r.explanation}`);
});
push('');

push('=== SARI LINES ===');
for (const [k, v] of Object.entries(SARI_LINES || {})) {
  push(`\n[${k}]`);
  push(`  en: ${v.en || ''}`);
  push(`  ar: ${v.ar || ''}`);
}
push('');

push('=== STUDY AREAS (sites) ===');
for (const s of studyAreas || []) {
  push(`\n[${s.id}] ${s.name?.en || ''} / ${s.name?.ar || ''}`);
  if (s.headline) push(`  headline: ${s.headline.en || ''} / ${s.headline.ar || ''}`);
  if (s.summary) push(`  summary: ${s.summary.en || ''} / ${s.summary.ar || ''}`);
  if (Array.isArray(s.story)) for (const p of s.story) push(`  - ${p.en || ''} / ${p.ar || ''}`);
  if (s.signalNote) push(`  signalNote: ${s.signalNote.en || ''} / ${s.signalNote.ar || ''}`);
  if (s.impact) push(`  impact: ${s.impact.en || ''} / ${s.impact.ar || ''}`);
}
push('');

push('=== ATLAS ENTRIES ===');
for (const a of atlasSites || []) {
  push(`\n[${a.id}] ${a.name?.en || ''} / ${a.name?.ar || ''}`);
  if (a.summary) push(`  summary: ${a.summary.en || ''} / ${a.summary.ar || ''}`);
  if (a.radar) push(`  radar: ${a.radar.en || ''} / ${a.radar.ar || ''}`);
  if (a.measure) push(`  measure: ${a.measure.en || ''} / ${a.measure.ar || ''}`);
}
push('');

fs.writeFileSync(OUT, L.join('\n'), 'utf8');
console.log('wrote', OUT, L.length, 'lines');