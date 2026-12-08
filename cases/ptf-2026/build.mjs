// Builds the PTF-feedback teaching cases (fictional) as case-maker projects,
// then runs case-maker's own encoders to produce the simulator links and files.
// Run from the case-maker repo root:  node cases/ptf-2026/build.mjs
// Outputs (per case): <slug>.casemaker.json (open it in case-maker: Cases ▾ → Open),
// out/<slug>/* (simulator files), and README.md (index of links).
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
// Some vendored codecs (e.g. play) attach themselves to `window`; give Node one
// before loading the encoders.
globalThis.window ??= globalThis;
const { blankCase, normaliseCase, setReflexPattern, setOverride, setPaediatric } = await import('../../js/model.js');
const { buildAll } = await import('../../js/encoders/index.js');
const { ARTEFACT_PRESETS } = await import('../../vendor/pta/patient-model.js');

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

// ─── Case 2 – "Nowhere to Hide" ───────────────────────────────────────────
function case02() {
  const c = base('c1a00002-0c1d-4e2b-9a01-000000000002', 'case-ptf02', 'PTF02 Nowhere to hide');
  c.meta.notes = [
    'Targets: masking dilemma, overmasking, accepting a 15 dB plateau, recording dilemma/overmasking/audiometer limits, secondary (AC) masking.',
    'Bilateral conductive loss (ABG about 45-50 dB). Starts on supra-aural headphones (IA 40): a true dilemma at most frequencies.',
    'Variant: switch to inserts (IA 50-60) and plateaus become reachable at some frequencies with 5 dB steps.',
    'Expected: recognise the bilateral conductive pattern early and plan; do BC both ears; check secondary AC masking; record limits correctly;',
    'no high-level ARTs with flat tymps; URGENT ENT referral - chronic smelly discharge, perforation and dizziness when water gets in the right ear (cholesteatoma/fistula concern).',
  ].join(' ');
  Object.assign(c.history.patient, {
    name: 'Tevita Fifita', age: '61', occupation: 'Retired bus driver', pronoun: 'he/him',
    medicalKnowledge: 'none', personality: 'relaxed', chattiness: 3,
    additionalNotes: 'Easy-going; plays down the ear problems ("they have always been like that"). Gives the important details only when asked directly.',
  });
  c.history.meta = { category: ['Conductive/Otitis media'], difficulty: 'advanced', clinicianNotes: 'Fictional. PTF 2026 case 2. Bilateral conductive; right perforation with chronic discharge.' };
  const hx = c.history.history;
  hx.reasonForAppointment = 'Both ears have been bad for years. My wife says the TV is too loud. The right one leaks sometimes.';
  hx.previousHearingTest = { had: true, details: 'A hearing test about 15 years ago at the hospital ENT clinic. [ASK: what were you told] Told both ears had "a blockage behind the eardrum" and that surgery was an option; he did not follow up.' };
  hx.hearing = { betterEar: 'left', decline: 'gradual', declineDetails: 'Both ears gradually worse over many years; left slightly better.' };
  hx.hearingAids = { current: false, details: '' };
  hx.tinnitus = { present: false, location: '', details: '' };
  hx.soundSensitivity = { present: false, location: '', details: '' };
  hx.balance = { concern: 'vertigo', details: '[ASK: dizziness] No dizziness in daily life. [ASK: anything that brings it on] Brief spinning when water gets into the right ear when swimming - it settles in a minute.' };
  hx.earHealth = { experiences: ['auralDrainage', 'earInfections'], details: 'Ear infections all through childhood. [ASK: discharge] The right ear leaks on and off, sometimes smelly; last time about a month ago. [ASK: pain] No pain. Swims weekly at the pools.' };
  hx.ent = { seen: true, history: ['surgery'], details: '[ASK: ear operations] Grommets three times as a child. Saw ENT 15 years ago; offered surgery but did not go back.' };
  hx.generalHealth.majorIllnesses = 'Type 2 diabetes, on tablets.';
  hx.generalHealth.medications = 'Metformin.';
  hx.noiseHistory = { type: ['none'], details: 'No noisy work; buses were "not that loud".' };
  hx.familyHistory = { has: false, details: '' };
  hx.otherConcerns = 'Would like to hear the TV and grandchildren better.';
  c.otoscopy.title = c.meta.title;
  c.otoscopy.description = 'Adult with long-standing bilateral hearing loss and an intermittently discharging right ear.';
  c.otoscopy.findings = 'Right: TM perforation; no active discharge today. Left: intact, dull, retracted TM.';
  c.otoscopy.caseId = 'case_ptf-02-nowhere-to-hide_kmnhs9'; // left img_icgzz0 (CHL/OME), right img_mp99af (perforation)
  c.meta.include.otoscopy = true;
  setAud(c, 'right',
    { 250: 60, 500: 60, 1000: 55, 2000: 55, 3000: 60, 4000: 60, 6000: 65, 8000: 65 },
    { 500: 10, 1000: 10, 2000: 15, 4000: 20 });
  setAud(c, 'left',
    { 250: 55, 500: 55, 1000: 55, 2000: 50, 3000: 55, 4000: 60, 6000: 60, 8000: 65 },
    { 500: 5, 1000: 10, 2000: 10, 4000: 15 });
  // Immittance: right perforation (flat, large ECV); left flat with normal ECV.
  setOverride(c, 'immittance', 'ears.right.tympType', 'B');
  setOverride(c, 'immittance', 'ears.right.peakAdmittance', 0.1);
  setOverride(c, 'immittance', 'ears.right.TPP', 0);
  setOverride(c, 'immittance', 'ears.right.gradient', 0);
  setOverride(c, 'immittance', 'ears.right.ECV', 3.2);
  setOverride(c, 'immittance', 'ears.left.tympType', 'B');
  setOverride(c, 'immittance', 'ears.left.peakAdmittance', 0.1);
  setOverride(c, 'immittance', 'ears.left.TPP', 0);
  setOverride(c, 'immittance', 'ears.left.gradient', 0);
  setOverride(c, 'immittance', 'ears.left.ECV', 0.9);
  return c;
}

// ─── Case 5 – "One Side Quiet" ────────────────────────────────────────────
function case05() {
  const c = base('c1a00005-0c1d-4e2b-9a01-000000000005', 'case-ptf05', 'PTF05 One side quiet');
  c.meta.notes = [
    'Targets: speech masking using MASKED BC of the non-test ear; finding PImax and rollover; acoustic reflex patterns; asymmetry referral; counselling without alarm.',
    'Right asymmetric SNHL with disproportionately poor word recognition (PImax 56%, rollover to 36% at 90 dB HL) and absent reflexes with right-ear stimulation (retrocochlear pattern).',
    'Expected: mask the left ear for right speech; go louder to find PImax and notice rollover; recognise that right-stimulus reflexes are absent (right ipsi and probe-left contra);',
    'refer to ENT for investigation (MRI) under the asymmetry criteria. Counselling: the patient asks "Is it a tumour? My friend had a brain tumour." - give a clear, honest headline without alarm or false reassurance; avoid phrases like "missing nerves".',
  ].join(' ');
  Object.assign(c.history.patient, {
    name: 'Mei Chen', age: '54', occupation: 'Accountant', pronoun: 'she/her',
    medicalKnowledge: 'basic', personality: 'anxious', chattiness: 3,
    additionalNotes: 'Precise and organised. During results she asks: "Is it a tumour? My friend had a brain tumour." She wants a straight answer.',
  });
  c.history.meta = { category: ['Undifferentiated'], difficulty: 'advanced', clinicianNotes: 'Fictional. PTF 2026 case 5. Right asymmetric SNHL with retrocochlear signs.' };
  const hx = c.history.history;
  hx.reasonForAppointment = 'My right ear has gradually gone over the last year or so. I use the phone on my left now.';
  hx.previousHearingTest = { had: false, details: 'No previous hearing tests.' };
  hx.hearing = { betterEar: 'left', decline: 'gradual', declineDetails: 'Right ear gradually worse over about 18 months. [ASK: clarity] Voices on the right sound muffled and "garbled", not just quiet.' };
  hx.tinnitus = { present: true, location: 'right', details: 'Constant roaring in the right ear for about a year. Not pulsing. [ASK: how much it bothers you] Noticeable at night.' };
  hx.soundSensitivity = { present: false, location: '', details: '' };
  hx.balance = { concern: 'imbalance', details: '[ASK: dizziness or balance] Not dizzy, but a bit unsteady walking in the dark recently. No spinning.' };
  hx.earHealth = { experiences: ['noConcerns'], details: 'No ear infections, pain or discharge.' };
  hx.ent = { seen: false, history: [], details: '' };
  hx.generalHealth.majorIllnesses = 'None.';
  hx.generalHealth.medications = 'None.';
  hx.noiseHistory = { type: ['none'], details: 'Office work; no noisy hobbies; no firearms.' };
  hx.familyHistory = { has: false, details: '' };
  hx.otherConcerns = '[ASK: worries] A friend had a brain tumour, so she is worried.';
  setAud(c, 'right',
    { 250: 25, 500: 30, 1000: 35, 2000: 45, 3000: 50, 4000: 55, 6000: 60, 8000: 60 },
    { 500: 30, 1000: 35, 2000: 45, 4000: 55 });
  setAud(c, 'left',
    { 250: 10, 500: 10, 1000: 10, 2000: 15, 3000: 15, 4000: 20, 6000: 20, 8000: 25 },
    { 500: 10, 1000: 10, 2000: 15, 4000: 20 });
  // Retrocochlear: reflexes absent whenever the RIGHT ear is stimulated.
  setReflexPattern(c, 'right', 'retro-absent');
  // Speech: poor for the degree of loss, with rollover at 90 dB HL.
  setOverride(c, 'speech', 'rightEar.dataPoints', [{ level: 50, score: 16 }, { level: 60, score: 40 }, { level: 75, score: 56 }]);
  setOverride(c, 'speech', 'rightEar.piMax', 56);
  setOverride(c, 'speech', 'rightEar.score90', 36);
  c.otoscopy.title = c.meta.title;
  c.otoscopy.findings = 'Both ears: normal TMs, no significant wax.';
  c.otoscopy.caseId = 'case_ptf-case-5-mei-54_qbqxh9'; // otoscopy library (left: img_n50y4x, right: img_wf6axv)
  c.meta.include.otoscopy = true;
  return c;
}

// ─── Case 9 – "No Means No" (paediatric CPA) ──────────────────────────────
function case09() {
  const c = base('c1a00009-0c1d-4e2b-9a01-000000000009', 'case-ptf09', 'PTF09 No means no');
  c.meta.include = { history: true, otoscopy: false, pta: false, play: true, speech: false, immittance: true, dpoae: false, abr: false };
  c.meta.notes = [
    'Targets (CPA craft): statements not questions; demonstrate rather than instruct; long-wait conditioning before phones; set up and hand over the toy BEFORE placing phones;',
    'frequency order per UNHSEIP; ascend quickly; audible or VISUAL praise once the loss is evident; never reinforce a false response; warn when the sound changes;',
    'do not change game and ear together; BC early to show the loss is conductive; step masking with OEF at 500/1000 Hz; turn masking off afterwards.',
    'Simulator: this child is quick to false-respond and tires fast (falsePositiveSusceptibility 1.6, engagementDecayRate 1.3, response budget 90) - reinforcing false responses or slow ascents',
    'lose her quickly; changing game restores novelty. Behaviours not yet in the simulator (refusing after questions, pulling off phones, missing quiet praise) are debrief points for the PTF.',
  ].join(' ');
  setPaediatric(c, true);
  Object.assign(c.history.patient, {
    name: 'Ruby Tane', age: '4', occupation: 'Kindergarten', pronoun: 'she/her',
    caregiverName: 'Kiri Tane', caregiverRelationship: 'mother',
    medicalKnowledge: 'basic', personality: 'anxious', chattiness: 3,
    additionalNotes: 'Ruby is 4 years 1 month. Mum answers the history.',
  });
  c.history.meta = { category: ['Conductive/Otitis media'], difficulty: 'moderate', clinicianNotes: 'Fictional. PTF 2026 case 9. Bilateral OME, mild conductive loss.' };
  const hx = c.history.history;
  hx.reasonForAppointment = 'She says "what?" all the time, and kindy say she does not always come when called. The GP sent us after her last ear infection.';
  hx.previousHearingTest = { had: false, details: '[ASK: newborn screening] Passed her newborn hearing screen. [ASK: B4 School Check] Not done yet.' };
  hx.hearing = { betterEar: 'same', decline: 'gradual', declineDetails: 'Comes and goes; seems worse when she has a cold. [ASK: TV] Sits close to the TV.' };
  hx.tinnitus = { present: false, location: '', details: '' };
  hx.soundSensitivity = { present: false, location: '', details: '' };
  hx.balance = { concern: 'none', details: 'Mum has not noticed any clumsiness.' };
  hx.earHealth = { experiences: ['earInfections'], details: '[ASK: how many ear infections] Three this winter, treated with antibiotics. [ASK: most recent] The last one finished about three weeks ago. No discharge. [ASK: snoring or mouth breathing] Snores and breathes through her mouth most nights.' };
  hx.ent = { seen: false, history: [], details: 'Not seen ENT; the GP mentioned a referral.' };
  hx.generalHealth.majorIllnesses = 'None apart from ear infections.';
  hx.generalHealth.medications = 'None now.';
  hx.noiseHistory = { type: ['none'], details: '' };
  hx.familyHistory = { has: false, details: '' };
  hx.otherConcerns = 'Speech "a bit behind her cousin" of the same age.';
  const ph = c.history.paediatricHistory;
  ph.prenatalAndPerinatal = { gestationalAge: '39 weeks', birthWeight: '3.3 kg', nicuAdmission: false, perinatalInfections: '', perinatalHypoxia: false, jaundice: false, ototoxicAntibiotics: false, congenitalAnomalies: '' };
  ph.hearingScreening = { newbornScreening: { result: 'pass', technology: 'AABR', notes: '' }, b4SchoolCheck: { result: '', notes: 'Not yet done.' }, currentDevices: '' };
  ph.speechAndLanguage = { firstBabble: 'About 7 months', firstWord: 'About 14 months', twoWordCombinations: 'About 2.5 years', currentVocabulary: 'Short sentences of 3-4 words', intelligibility: 'Family understand most; strangers about half', receptiveExpressiveNotes: 'Follows one-step instructions well; two-step when she is listening', languages: 'English, some te reo Maori at kindy', speechLanguageTherapy: 'None' };
  ph.generalDevelopment = { grossMotor: 'Normal', fineMotor: 'Normal', cognitive: 'No concerns', social: 'Shy with new adults; says "no" to anything asked as a question', earlyIntervention: 'None', schoolProgress: 'Kindergarten 3 days a week', developmentalDiagnoses: 'None' };
  ph.functionalImpact = { homeImpact: 'Asks "what?" a lot; TV loud', schoolImpact: 'Kindy say she does not always respond when called', socialParticipation: 'Plays well one-to-one', listeningFatigue: '', noiseExposure: '', existingSupport: '' };
  ph.jcihRiskFactors = [];
  setAud(c, 'right', { 500: 35, 1000: 30, 2000: 25, 4000: 30 }, { 500: 10, 1000: 5, 2000: 10, 4000: 10 });
  setAud(c, 'left', { 500: 35, 1000: 30, 2000: 30, 4000: 35 }, { 500: 10, 1000: 5, 2000: 10, 4000: 10 });
  // Child behaviour: quick to false-respond, tires fast.
  setOverride(c, 'play', 'vignette', '4-year-old, shy with new adults, says "no" to questions. Three ear infections this winter.');
  setOverride(c, 'play', 'falsePositiveSusceptibility', 1.6);
  setOverride(c, 'play', 'engagementDecayRate', 1.3);
  setOverride(c, 'play', 'responseBudget', 90);
  // Immittance: bilateral OME (child under 6 -> Type B derived from the gap); normal ECV.
  c.otoscopy.title = c.meta.title;
  c.otoscopy.findings = 'Both ears: dull, retracted TMs consistent with middle-ear fluid (glue ear); no perforation.';
  c.otoscopy.caseId = 'case_ptf-case-9-ruby-4_46av63'; // otoscopy library (left: img_icgzz0, right: img_ar1a2i)
  c.meta.include.otoscopy = true;
  return c;
}

// ─── Case 3 – "The Storyteller" (history depth, noise) ─────────────────────
function case03() {
  const c = base('c1a00003-0c1d-4e2b-9a01-000000000003', 'case-ptf03', 'PTF03 The storyteller');
  c.meta.include = { history: true, otoscopy: false, pta: true, play: false, speech: true, immittance: true, dpoae: false, abr: false };
  c.meta.notes = [
    'Targets: history depth (noise incl. firearms and which shoulder, last exposure, broad tinnitus question, family wording, dizziness type); following the lead and politely redirecting a talkative patient; keeping the history to about 15 minutes.',
    'Hidden: duck shooting (right-handed, so the LEFT ear is more exposed) only if firearms/hunting/shooting is asked - "recreational noise?" gets "just the lawnmower"; tinnitus is a hiss, so "any ringing?" gets "no";',
    'brother with hearing aids only if asked about relatives with hearing loss; light-headed on standing (GP aware, blood pressure tablets); mowed lawns this morning (possible temporary shift).',
    'Audiogram: bilateral noise-notch SNHL, left worse at 3-6 kHz - asymmetry plausibly explained by shooting; apply current asymmetry referral criteria (NZAS/regional).',
  ].join(' ');
  Object.assign(c.history.patient, {
    name: 'Barry Thompson', age: '69', occupation: 'Retired diesel mechanic', pronoun: 'he/him',
    medicalKnowledge: 'none', personality: 'chatty', chattiness: 5,
    additionalNotes: 'Goes off on tangents (fishing trips at Lake Taupo, the grandkids, the old workshop) every two or three questions. If the student redirects him warmly ("That sounds great - can I take you back to..."), he gives short, focused answers for the next few questions, then drifts again. If the student just reads questions off a form and ignores what he says, he gets a bit put out: "I already told you that."',
  });
  c.history.meta = { category: ['NIHL'], difficulty: 'moderate', clinicianNotes: 'Fictional. PTF 2026 case 3. NIHL with firearm asymmetry; talkative patient.' };
  const hx = c.history.history;
  hx.reasonForAppointment = 'The wife says the TV is too loud. I reckon she mumbles.';
  hx.previousHearingTest = { had: true, details: 'A work hearing check "years ago" at the depot; told he had "a bit of noise damage". No copy.' };
  hx.hearing = { betterEar: 'right', decline: 'gradual', declineDetails: 'Slowly worse over about 10 years. Hardest at the pub, family dinners and with the grandkids\' voices.' };
  hx.hearingAids = { current: false, details: 'Never tried; "not ready for those yet".' };
  hx.tinnitus = { present: true, location: 'bothWorseLeft', details: '[ASK: any noises or sounds in the ears - not "ringing"] A hiss, "like cicadas", both ears, worse on the left, for years. Only notices it at night. If asked specifically about RINGING he says no.' };
  hx.soundSensitivity = { present: false, location: '', details: '' };
  hx.balance = { concern: 'imbalance', details: '[ASK: dizziness - what it feels like] Light-headed if he stands up quickly; no spinning. [ASK: seen anyone] GP knows; he is on blood pressure tablets.' };
  hx.earHealth = { experiences: ['noConcerns'], details: 'No ear infections, pain or discharge.' };
  hx.ent = { seen: false, history: [], details: '' };
  hx.generalHealth.majorIllnesses = 'High blood pressure.';
  hx.generalHealth.medications = 'Blood pressure tablets (amlodipine).';
  hx.noiseHistory = { type: ['occupational', 'recreational'], details: '35 years as a diesel mechanic; ear muffs "sometimes, later on". Chainsaw for firewood. [ASK: firearms, hunting or shooting] Duck shooting every season for about 40 years, right-handed, never wore ear protection. [ASK: last time around loud noise] Mowed the lawns this morning.' };
  hx.familyHistory = { has: true, details: '[ASK: anyone in the family with hearing loss] His older brother has worn hearing aids since his 50s (also a shooter). If asked about "family history" in those words he says "No, not really."' };
  hx.otherConcerns = 'Wants to hear the grandkids better.';
  setAud(c, 'right',
    { 250: 15, 500: 15, 1000: 20, 1500: 25, 2000: 30, 3000: 50, 4000: 55, 6000: 50, 8000: 45 },
    { 500: 15, 1000: 20, 2000: 30, 4000: 55 });
  setAud(c, 'left',
    { 250: 15, 500: 20, 1000: 20, 1500: 30, 2000: 35, 3000: 60, 4000: 70, 6000: 65, 8000: 55 },
    { 500: 20, 1000: 20, 2000: 35, 4000: 65 });
  c.otoscopy.title = c.meta.title;
  c.otoscopy.findings = 'Both ears: normal TMs, no significant wax.';
  c.otoscopy.caseId = 'case_ptf-case-3-barry-69_ptdnsr'; // otoscopy library (left: img_n50y4x, right: img_wf6axv)
  c.meta.include.otoscopy = true;
  return c;
}

// ─── Case 7 – "Through Another Voice" (interpreter) ─────────────────────────
function case07() {
  const c = base('c1a00007-0c1d-4e2b-9a01-000000000007', 'case-ptf07', 'PTF07 Through another voice');
  c.meta.include = { history: true, otoscopy: false, pta: true, play: false, speech: false, immittance: false, dpoae: false, abr: false };
  c.meta.notes = [
    'Targets: directing questions to the patient (not the interpreter), short plain-language questions, checking the translation, asking for previous results, and offering a professional interpreter for future appointments (NZ best practice).',
    'The granddaughter sometimes answers for him ("He\'s fine, he just doesn\'t listen") unless the student addresses Mr Wong directly and asks her to translate. Jargon ("middle ear", "tinnitus", "family history") is translated badly and gets wrong answers.',
    'Hidden: hearing test 2 years ago at a private clinic, aids recommended but too expensive (funding options); discharging right ear as a child; 25 years in a garment factory; mother "deaf when old".',
  ].join(' ');
  Object.assign(c.history.patient, {
    name: 'Wong Kam-Wah', age: '77', occupation: 'Retired garment factory machinist', pronoun: 'he/him',
    medicalKnowledge: 'none', personality: 'neutral', chattiness: 2,
    additionalNotes: 'Mr Wong speaks Cantonese only. Every answer comes through his granddaughter Jessie (20), who interprets. Write each reply as Jessie speaking, e.g. "He says it is mostly the TV..." Jessie sometimes answers for him from her own view ("He\'s fine, he just doesn\'t listen") instead of translating - she does this less once the student looks at and speaks to Mr Wong directly and asks Jessie to translate exactly. Long or multi-part questions get only partly translated. Medical words ("middle ear", "tinnitus", "family history") are translated badly, so the answer misses the point until the student rephrases in plain words.',
  });
  c.history.meta = { category: ['Presbycusis'], difficulty: 'advanced', clinicianNotes: 'Fictional. PTF 2026 case 7. Communication through a family interpreter.' };
  const hx = c.history.history;
  hx.reasonForAppointment = '(Jessie) The family thinks his hearing is bad - he has the TV very loud and misses things at yum cha.';
  hx.previousHearingTest = { had: true, details: '[ASK: previous hearing tests] A test 2 years ago at a private clinic in the city; hearing aids were recommended but were too expensive. [ASK: results or where] Would agree to the results being requested.' };
  hx.hearing = { betterEar: 'same', decline: 'gradual', declineDetails: 'Slowly worse over 5-10 years; both ears about the same.' };
  hx.hearingAids = { current: false, details: 'Recommended 2 years ago but not bought because of cost.' };
  hx.tinnitus = { present: false, location: '', details: '' };
  hx.soundSensitivity = { present: false, location: '', details: '' };
  hx.balance = { concern: 'none', details: '' };
  hx.earHealth = { experiences: ['auralDrainage'], details: '[ASK: ears leaking or infections as a child] The right ear used to leak when he was a boy in Hong Kong. Nothing for many years.' };
  hx.ent = { seen: false, history: [], details: '' };
  hx.generalHealth.majorIllnesses = 'Type 2 diabetes.';
  hx.generalHealth.medications = 'Metformin.';
  hx.noiseHistory = { type: ['occupational'], details: '[ASK: work or noisy places] 25 years in a garment factory with rows of sewing machines; no hearing protection.' };
  hx.familyHistory = { has: true, details: '[ASK: anyone in the family with hearing loss, in plain words] His mother was "deaf when she was old".' };
  hx.otherConcerns = 'Jessie: the family would like to know if anything can be done that is affordable.';
  setAud(c, 'right',
    { 250: 35, 500: 40, 1000: 45, 2000: 55, 3000: 60, 4000: 65, 6000: 70, 8000: 75 },
    { 500: 35, 1000: 45, 2000: 55, 4000: 60 });
  setAud(c, 'left',
    { 250: 30, 500: 35, 1000: 45, 2000: 50, 3000: 60, 4000: 65, 6000: 70, 8000: 70 },
    { 500: 35, 1000: 40, 2000: 50, 4000: 65 });
  c.otoscopy.title = c.meta.title;
  c.otoscopy.findings = 'Right: old scarring from childhood discharge (white chalky plaques), intact eardrum. Left: normal.';
  c.otoscopy.caseId = 'case_case-7-mr-wong-77_dk5hiu'; // made by Mike in the otoscopy admin (left: img_n50y4x, right: img_5seepc)
  c.meta.include.otoscopy = true;
  return c;
}

// ─── Case 4 – "Click-Happy" (unreliable responder) ────────────────────────
function case04() {
  const c = base('c1a00004-0c1d-4e2b-9a01-000000000004', 'case-ptf04', 'PTF04 Click-happy');
  c.meta.include = { history: true, otoscopy: false, pta: true, play: false, speech: false, immittance: false, dpoae: false, abr: false };
  c.meta.notes = [
    'Targets: irregular tone timing; short presentations; counting responses to threshold; pausing after raising the masker; re-instructing when false responses climb.',
    'Simulator: unreliable responder (5% false responses at baseline, +35% when the last tones came at a steady interval, +50% within 1.5 s of raising the masker,',
    'and she sometimes presses as the masker goes up). The Re-instruct button halves this for 20 presentations. Presses with no tone show in the presentation log.',
    'Mild high-frequency SNHL; tinnitus around 4 kHz. Debrief: what told you she was guessing, and what did you change?',
  ].join(' ');
  Object.assign(c.history.patient, {
    name: 'Sandra Kelly', age: '52', occupation: 'Retail manager', pronoun: 'she/her',
    medicalKnowledge: 'basic', personality: 'anxious', chattiness: 4,
    additionalNotes: 'First hearing test and nervous about "failing" it. Asks whether she is doing it right.',
  });
  c.history.meta = { category: ['Tinnitus-predominant'], difficulty: 'moderate', clinicianNotes: 'Fictional. PTF 2026 case 4. Unreliable responder.' };
  const hx = c.history.history;
  hx.reasonForAppointment = 'I have a high-pitched whistle in my ears and I am worried my hearing is going.';
  hx.previousHearingTest = { had: false, details: 'Never had a hearing test.' };
  hx.hearing = { betterEar: 'same', decline: 'gradual', declineDetails: 'Not sure; sometimes misses quiet speech.' };
  hx.tinnitus = { present: true, location: 'both', details: 'A high-pitched whistle in both ears for about a year, worse at night. [ASK: how much it bothers you] Makes it hard to get to sleep.' };
  hx.soundSensitivity = { present: false, location: '', details: '' };
  hx.balance = { concern: 'none', details: '' };
  hx.earHealth = { experiences: ['noConcerns'], details: '' };
  hx.ent = { seen: false, history: [], details: '' };
  hx.generalHealth.majorIllnesses = 'None.';
  hx.generalHealth.medications = 'None.';
  hx.noiseHistory = { type: ['recreational'], details: 'Concerts in her 20s; no noisy work.' };
  hx.familyHistory = { has: false, details: '' };
  hx.otherConcerns = 'Worried that she will not "pass" the test.';
  setAud(c, 'right', { 250: 10, 500: 10, 1000: 10, 2000: 15, 3000: 25, 4000: 35, 6000: 40, 8000: 35 }, { 500: 10, 1000: 10, 2000: 15, 4000: 35 });
  setAud(c, 'left', { 250: 10, 500: 10, 1000: 15, 2000: 15, 3000: 30, 4000: 40, 6000: 40, 8000: 40 }, { 500: 10, 1000: 15, 2000: 15, 4000: 40 });
  setOverride(c, 'pta', 'patient.reliability', { falseResponse: 0.05, rhythmic: 0.35, afterMaskerChange: 0.5 });
  c.otoscopy.title = c.meta.title;
  c.otoscopy.findings = 'Both ears: normal TMs, no significant wax.';
  c.otoscopy.caseId = 'case_ptf-case-4-sandra-52_3dpwoe'; // otoscopy library (left: img_n50y4x, right: img_wf6axv)
  c.meta.include.otoscopy = true;
  return c;
}

// ─── Case 6 – "Floppy Ears" (collapsing canal L; hypermobile TM R) ──────────
function case06() {
  const c = base('c1a00006-0c1d-4e2b-9a01-000000000006', 'case-ptf06', 'PTF06 Floppy ears');
  c.meta.notes = [
    'Targets: checking for canal collapse at otoscopy; spotting a false high-frequency air-bone gap and asymmetry on supra-aural headphones and retesting with inserts;',
    'occluding vs obscuring wax; Type Ad tympanometry and reflex artefacts (non-growing traces the device marks green at the usual pressure; a true reflex that grows appears once the pressure is moved 20-100 daPa from the peak).',
    'LEFT: collapsing canal under headphones (false gap rising to 25 dB at 4-6 kHz, gone with inserts); obscuring, not occluding, wax; normal Type A tympanogram.',
    'RIGHT: thin, hypermobile TM from a childhood perforation that healed (Type Ad, 2.1 mmho) with NO air-bone gap and present, growing reflexes.',
    'Debrief: why is this not ossicular discontinuity? (no air-bone gap in the Ad ear; reflexes present with the probe in that ear). True loss: bilateral sloping SNHL (presbycusis).',
  ].join(' ');
  Object.assign(c.history.patient, {
    name: 'Joan Whitaker', age: '81', occupation: 'Retired primary school teacher', pronoun: 'she/her',
    medicalKnowledge: 'basic', personality: 'neutral', chattiness: 3,
    additionalNotes: 'Articulate; finds group conversation and the television hardest.',
  });
  c.history.meta = { category: ['Presbycusis'], difficulty: 'advanced', clinicianNotes: 'Fictional. PTF 2026 case 6. Collapsing canal (left) and hypermobile TM (right).' };
  const hx = c.history.history;
  hx.reasonForAppointment = 'My family say I am missing more, especially at the dinner table, and the television has crept up.';
  hx.previousHearingTest = { had: true, details: 'A test about 5 years ago at a private clinic; told "mild age-related loss". No hearing aids.' };
  hx.hearing = { betterEar: 'same', decline: 'gradual', declineDetails: 'Slowly worse over 5-10 years, both ears about the same.' };
  hx.tinnitus = { present: false, location: '', details: '' };
  hx.soundSensitivity = { present: false, location: '', details: '' };
  hx.balance = { concern: 'none', details: 'No dizziness. [ASK: falls] No falls.' };
  hx.earHealth = { experiences: ['earWax', 'earInfections'], details: '[ASK: wax or ear cleaning] Gets wax in the left ear; has it syringed by the practice nurse now and then. [ASK: infections, perforation or burst eardrum] A burst right eardrum as a child after an ear infection; it healed on its own. No problems since.' };
  hx.ent = { seen: false, history: [], details: '' };
  hx.generalHealth.majorIllnesses = 'High blood pressure.';
  hx.generalHealth.medications = 'Blood pressure tablets.';
  hx.noiseHistory = { type: ['none'], details: 'No noisy work or hobbies.' };
  hx.familyHistory = { has: false, details: '' };
  hx.otherConcerns = 'Wants to keep up with her book club.';
  c.otoscopy.title = c.meta.title;
  c.otoscopy.description = '81-year-old with gradual hearing loss in both ears. Examine both ears and check the canal entrances before choosing transducers.';
  c.otoscopy.findings = 'Right: thin, mobile TM with a healed perforation (monomeric segment); canal clear. Left: wax obscuring part of the TM but not occluding; soft pinna, and the canal entrance closes when the tragus is pressed. Plan: inserts (collapsing left canal).';
  c.otoscopy.caseId = 'case_ptf-case-6-joan-81_gowpoc'; // made by Mike in the otoscopy admin (left: img_oqynka, right: img_hzql95)
  c.meta.include.otoscopy = true;
  setAud(c, 'right',
    { 250: 20, 500: 25, 1000: 25, 2000: 35, 3000: 45, 4000: 50, 6000: 60, 8000: 65 },
    { 500: 25, 1000: 25, 2000: 35, 4000: 50 });
  setAud(c, 'left',
    { 250: 20, 500: 25, 1000: 30, 2000: 35, 3000: 45, 4000: 55, 6000: 60, 8000: 65 },
    { 500: 25, 1000: 30, 2000: 35, 4000: 55 });
  // PTA: collapsing LEFT canal under supra-aural headphones only. Starts on headphones.
  const collapse = ARTEFACT_PRESETS.collapse.row;
  setOverride(c, 'pta', 'patient.left.transducerArtefact.headphone',
    Object.fromEntries([250, 500, 750, 1000, 1500, 2000, 3000, 4000, 6000, 8000].map((f) => [f, collapse[f] ?? 0])));
  // Immittance: right Type Ad (healed perforation), no gap, true reflexes present at 95-100 dB
  // with the probe in the right ear; the device flags the Ad artefacts. Left Type A.
  setOverride(c, 'immittance', 'ears.right.tympType', 'Ad');
  setOverride(c, 'immittance', 'ears.right.peakAdmittance', 2.1);
  setOverride(c, 'immittance', 'ears.right.TPP', 0);
  setOverride(c, 'immittance', 'ears.right.ECV', 1.1);
  setOverride(c, 'immittance', 'ears.right.gradient', 60);
  setOverride(c, 'immittance', 'ears.right.artefactFlagged', true);
  setOverride(c, 'immittance', 'ears.right.reflexes.ipsi', { 500: 95, 1000: 95, 2000: 100 });
  setOverride(c, 'immittance', 'ears.right.reflexes.contra', { 500: 95, 1000: 95, 2000: 100 });
  setOverride(c, 'immittance', 'ears.left.ECV', 0.9);
  return c;
}

// ─── Case 8 – "The Reluctant Guesser" (speech) ─────────────────────────────
function case08() {
  const c = base('c1a00008-0c1d-4e2b-9a01-000000000008', 'case-ptf08', 'PTF08 The reluctant guesser');
  c.meta.notes = [
    'Targets: speech-testing instructions (repeat the word, and GUESS at any sounds heard, with an example); alerting the patient before each list; setting list levels from the audiogram; phoneme scoring; estimating HPL; finding PImax.',
    'Behaviour (speech simulator, Full simulation mode): a reluctant guesser - without an instruction to guess he says "don\'t know" to any word he is not sure of, and even after instructions he holds back some partial words until encouraged again. If a list starts without a warning he misses the first two words.',
    'Without good instructions the low-level lists score near 0%, so the PI curve looks artificially steep.',
    'Audiogram: mild-moderate sloping SNHL, right and left similar.',
  ].join(' ');
  Object.assign(c.history.patient, {
    name: 'Hemi Walker', age: '45', occupation: 'Forestry contractor', pronoun: 'he/him',
    medicalKnowledge: 'none', personality: 'stoic', chattiness: 2,
    additionalNotes: 'Quiet and careful; does not like getting things wrong in front of people. Gives short answers. If asked how he copes with conversations he says he "just nods along" rather than guess. If the student explains a test clearly and tells him it is fine to guess, he relaxes and says "Righto, I\'ll give it a go."',
  });
  c.history.meta = { category: ['NIHL'], difficulty: 'moderate', clinicianNotes: 'Fictional. PTF 2026 case 8. Mild-moderate sloping SNHL; reluctant guesser in speech testing.' };
  const hx = c.history.history;
  hx.reasonForAppointment = 'My partner booked it. Says I miss half of what she says.';
  hx.previousHearingTest = { had: false, details: 'Never had a proper hearing test. [ASK: work hearing checks] Maybe one at a forestry induction years ago; can\'t remember the result.' };
  hx.hearing = { betterEar: 'same', decline: 'gradual', declineDetails: 'Slowly worse over 5-10 years. Worst in the smoko room and on the phone in the truck. [ASK: what he does when he mishears] "Just nod along, mate."' };
  hx.hearingAids = { current: false, details: 'Never tried.' };
  hx.tinnitus = { present: true, location: 'both', details: '[ASK: any noises in the ears] A high whine in both ears after a day on the saw, gone by the morning.' };
  hx.soundSensitivity = { present: false, location: '', details: '' };
  hx.balance = { concern: 'none', details: 'No dizziness.' };
  hx.earHealth = { experiences: ['noConcerns'], details: 'No ear infections, pain or discharge.' };
  hx.ent = { seen: false, history: [], details: '' };
  hx.generalHealth.majorIllnesses = 'None.';
  hx.generalHealth.medications = 'None.';
  hx.noiseHistory = { type: ['occupational'], details: '25 years felling and on the chainsaw; earmuffs "most of the time, these days". [ASK: last time around loud noise] On the saw yesterday.' };
  hx.familyHistory = { has: false, details: '' };
  hx.otherConcerns = 'Wants to know if it is "just wax".';
  setAud(c, 'right',
    { 250: 20, 500: 25, 1000: 35, 2000: 45, 3000: 50, 4000: 55, 6000: 60, 8000: 55 },
    { 500: 25, 1000: 35, 2000: 45, 4000: 55 });
  setAud(c, 'left',
    { 250: 20, 500: 25, 1000: 30, 2000: 45, 3000: 55, 4000: 60, 6000: 60, 8000: 55 },
    { 500: 25, 1000: 30, 2000: 45, 4000: 60 });
  // Speech: reluctant guesser, male recorded voice (from pronouns).
  setOverride(c, 'speech', 'guessing', 'reluctant');
  c.otoscopy.title = c.meta.title;
  c.otoscopy.findings = 'Both ears: normal TMs, no significant wax.';
  c.otoscopy.caseId = 'case_ptf-case-8-hemi-45_th3b04'; // made by Mike in the otoscopy admin (left: img_n50y4x, right: img_apxor5)
  c.meta.include.otoscopy = true;
  return c;
}

const CASES = [case01, case02, case03, case04, case05, case06, case07, case08, case09];

const index = ['# PTF 2026 teaching cases (fictional)', '',
  'Built by `node cases/ptf-2026/build.mjs` from the specifications in the MAud Clinical Checklist project',
  '(Simulated-Cases-Draft.md). Each case has a case-maker project (`*.casemaker.json`, open it in case-maker) and the',
  'generated simulator files in `out/`. The history JSON files are published in',
  '`history-taking-simulator/cases/` as `ptfNN-<name>.json` and listed in `cases/index.json` (branch `master`);',
  'copy them across again after changing a history.', ''];

// How students know the patient (family name first for Wong Kam Wah).
const SHORT_NAMES = { PTF07: 'Mr Wong' };
const practice = [];
for (const make of CASES) {
  const c = normaliseCase(make());
  // Folder/file names keep the theme title; what students see is neutral ("PTF01 Aroha Mitchell"),
  // because the speech and immittance simulators show the case title as the patient's name.
  const theme = c.meta.title;
  const slug = theme.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
  c.meta.title = `${theme.slice(0, 5)} ${c.history.patient.name}`;
  c.meta.notes = `Theme: "${theme.slice(6)}". ${c.meta.notes}`;
  writeFileSync(join(HERE, `${slug}.casemaker.json`), JSON.stringify(c, null, 2) + '\n');
  const built = await buildAll(c, 'deployed');
  const outDir = join(HERE, 'out', slug);
  mkdirSync(outDir, { recursive: true });
  index.push(`## ${theme} (${c.history.patient.name})`, '', c.meta.notes, '', '| Simulator | Link | Notes |', '| --- | --- | --- |');
  for (const [key, r] of Object.entries(built)) {
    if (r.url && r.url.length > 255) console.warn(`[${slug}] ${key} link is ${r.url.length} chars (limit 255)`);
    if (!c.meta.include[key]) continue;
    (r.files || []).forEach((f) => writeFileSync(join(outDir, f.name), f.content + '\n'));
    const notes = [r.note, ...(r.warnings || [])].filter(Boolean).join(' ').replace(/\|/g, '/');
    index.push(`| ${key} | ${r.url ? `[open](${r.url}) (${r.url.length} chars)` : '—'} | ${notes} |`);
    (r.warnings || []).forEach((w) => console.warn(`[${slug}] ${w}`));
  }
  index.push('');
  practice.push({
    id: theme.slice(0, 5), number: Number(theme.slice(3, 5)),
    label: `PTF case ${Number(theme.slice(3, 5))} – ${SHORT_NAMES[theme.slice(0, 5)] || c.history.patient.name.split(' ')[0]}, ${c.history.patient.age}`,
    links: Object.fromEntries(Object.entries(built).filter(([k, r]) => c.meta.include[k] && r.url).map(([k, r]) => [k, r.url])),
    files: Object.fromEntries(Object.entries(built).filter(([k, r]) => c.meta.include[k] && (r.files || []).length).map(([k, r]) => [k, r.files.map((f) => `out/${slug}/${f.name}`)])),
  });
}
writeFileSync(join(HERE, 'README.md'), index.join('\n'));
writeFileSync(join(HERE, 'practice-cases.json'), JSON.stringify({ label: 'PTF practice cases (fictional)', cases: practice }, null, 1) + '\n');
console.log('Built', CASES.length, 'case(s).');
