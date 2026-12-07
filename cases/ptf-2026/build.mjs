// Builds the PTF-feedback teaching cases (fictional) as case-maker projects,
// then runs case-maker's own encoders to produce the simulator links and files.
// Run from the case-maker repo root:  node cases/ptf-2026/build.mjs
// Outputs (per case): <slug>.casemaker.json (open it in case-maker: Cases ▾ → Open),
// out/<slug>/* (simulator files), and README.md (index of links).
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { blankCase, normaliseCase, setReflexPattern } from '../../js/model.js';
import { buildAll } from '../../js/encoders/index.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const FIXED_DATE = '2026-12-08T00:00:00.000Z';

function setAud(c, ear, ac, bc) {
  Object.entries(ac).forEach(([f, v]) => { c.audiogram[ear].ac[f] = v; });
  Object.entries(bc).forEach(([f, v]) => { c.audiogram[ear].bc[f] = v; });
}

// Stable ids so links don't change between builds.
function base(id, historyId, title) {
  const c = blankCase();
  c.id = id;
  c.createdAt = c.updatedAt = FIXED_DATE;
  c.history.id = historyId;
  c.history.createdAt = FIXED_DATE;
  c.meta.title = title;
  c.meta.include = { history: true, otoscopy: false, pta: true, play: false, speech: true, immittance: true, dpoae: false, abr: false };
  return c;
}

// ─── Case 1 – "The Occluded Bone" ─────────────────────────────────────────
function case01() {
  const c = base('c1a00001-0c1d-4e2b-9a01-000000000001', 'case-ptf01', 'PTF01 Occluded bone');
  c.meta.notes = [
    'Targets: occlusion effect (OEF) in low-frequency BC masking; BC vs speech masking rules; which ear for BC first.',
    'Expected: BC on the right first; mask right BC at all four frequencies, adding OEF at 500 and 1000 Hz for the occluded left ear;',
    'mask the left ear for right speech (presentation vs MASKED left BC exceeds speech IAA); no masking for left speech;',
    'contra ARTs first, recognise the conductive pattern; refer to ENT.',
    'Trap: omitting OEF gives undermasking at 500/1000 Hz, so right BC reads better than true (false early plateau).',
    'Transducer: partial left wax on otoscopy means supra-aural headphones (the case starts on headphones; OEF 20 dB at 500, 10 dB at 1000 Hz). Otoscopy: right ear shows a possible Schwartze sign (otosclerosis) - a discussion point.',
  ].join(' ');
  const p = c.history.patient;
  Object.assign(p, {
    name: 'Aroha Mitchell', age: '38', occupation: 'Office administrator', pronoun: 'she/her',
    medicalKnowledge: 'basic', personality: 'neutral', chattiness: 3,
    additionalNotes: 'Answers what is asked. If asked "any family history?" she says "No, I don\'t think so"; only if asked whether anyone in the family had hearing loss or ear problems does she remember her mother\'s ear operation.',
  });
  c.history.meta = { category: ['Otosclerosis'], difficulty: 'moderate', clinicianNotes: 'Fictional. PTF 2026 case 1. Otosclerosis pattern, right ear.' };
  const hx = c.history.history;
  hx.reasonForAppointment = 'My right ear has been getting duller for about three years. It got worse after my second baby (now 18 months old).';
  hx.previousHearingTest = { had: false, details: 'Never had a hearing test as an adult.' };
  hx.hearing = { betterEar: 'left', decline: 'gradual', declineDetails: 'Gradual right-sided dulling over about 3 years, worse after her second pregnancy. [ASK: difficult listening situations] Oddly hears conversation better in noisy places like cafes than at home.' };
  hx.tinnitus = { present: true, location: 'right', details: 'A low hum in the right ear, worse when it is quiet. Not pulsing. [ASK: how much it bothers you] Mildly annoying at night only.' };
  hx.soundSensitivity = { present: false, location: '', details: '' };
  hx.balance = { concern: 'none', details: '' };
  hx.earHealth = { experiences: ['earWax'], details: 'No pain, discharge or blocked feeling. No ear infections. [ASK: wax or ear cleaning] Gets wax in the left ear; uses cotton buds now and then.' };
  hx.ent = { seen: false, history: [], details: '' };
  hx.generalHealth.majorIllnesses = 'None.';
  hx.generalHealth.medications = 'None regularly.';
  hx.noiseHistory = { type: [], details: 'No noisy work or hobbies.' };
  hx.familyHistory = { has: true, details: '[ASK: anyone in the family with hearing loss or ear problems] Her mother had "an operation on her ear" in her 40s because she was going deaf; she now hears well on that side.' };
  hx.otherConcerns = 'Worried she is going deaf like her mother was.';
  // Otoscopy: partial (non-occluding) wax in the LEFT canal, so testing uses supra-aural headphones,
  // where the OEF at 500/1000 Hz is largest (20/10 dB) and the trap shows most clearly.
  c.otoscopy.title = c.meta.title;
  c.otoscopy.description = 'Adult with gradual right-sided hearing loss.';
  c.otoscopy.findings = 'Right: canal clear, TM intact; possible reddish blush behind the TM (Schwartze sign). Left: partial wax, not occluding; TM partly visible and intact. Use supra-aural headphones (wax).';
  c.otoscopy.caseId = 'case_co_1ziyqa'; // otoscopy library: left partially occluding wax (img_oqynka), right ?Schwartze (img_wf6axv)
  c.meta.include.otoscopy = true;
  setAud(c, 'right',
    { 250: 50, 500: 50, 1000: 45, 2000: 45, 3000: 35, 4000: 35, 6000: 30, 8000: 30 },
    { 500: 10, 1000: 15, 2000: 30, 4000: 15 });
  setAud(c, 'left',
    { 250: 10, 500: 10, 1000: 5, 2000: 10, 3000: 10, 4000: 15, 6000: 15, 8000: 20 },
    { 500: 5, 1000: 5, 2000: 10, 4000: 15 });
  return c;
}

const CASES = [case01];

const index = ['# PTF 2026 teaching cases (fictional)', '',
  'Built by `node cases/ptf-2026/build.mjs` from the specifications in the MAud Clinical Checklist project',
  '(Simulated-Cases-Draft.md). Each case has a case-maker project (`*.casemaker.json`, open it in case-maker) and the',
  'generated simulator files in `out/`. History links work only once the case JSON is committed to',
  '`history-taking-simulator/cases/` and listed in `cases/index.json`.', ''];

for (const make of CASES) {
  const c = normaliseCase(make());
  const slug = c.meta.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
  writeFileSync(join(HERE, `${slug}.casemaker.json`), JSON.stringify(c, null, 2) + '\n');
  const built = await buildAll(c, 'deployed');
  const outDir = join(HERE, 'out', slug);
  mkdirSync(outDir, { recursive: true });
  index.push(`## ${c.meta.title}`, '', c.meta.notes, '', '| Simulator | Link | Notes |', '| --- | --- | --- |');
  for (const [key, r] of Object.entries(built)) {
    if (r.url && r.url.length > 255) console.warn(`[${slug}] ${key} link is ${r.url.length} chars (limit 255)`);
    if (!c.meta.include[key]) continue;
    (r.files || []).forEach((f) => writeFileSync(join(outDir, f.name), f.content + '\n'));
    const notes = [r.note, ...(r.warnings || [])].filter(Boolean).join(' ').replace(/\|/g, '/');
    index.push(`| ${key} | ${r.url ? `[open](${r.url}) (${r.url.length} chars)` : '—'} | ${notes} |`);
    (r.warnings || []).forEach((w) => console.warn(`[${slug}] ${w}`));
  }
  index.push('');
}
writeFileSync(join(HERE, 'README.md'), index.join('\n'));
console.log('Built', CASES.length, 'case(s).');
