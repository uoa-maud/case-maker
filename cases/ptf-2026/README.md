# PTF 2026 teaching cases (fictional)

Built by `node cases/ptf-2026/build.mjs` from the specifications in the MAud Clinical Checklist project
(Simulated-Cases-Draft.md). Each case has a case-maker project (`*.casemaker.json`, open it in case-maker) and the
generated simulator files in `out/`. The history JSON files are published in
`history-taking-simulator/cases/` as `ptfNN-<name>.json` and listed in `cases/index.json` (branch `master`);
copy them across again after changing a history.

## PTF01 Occluded bone (Aroha Mitchell)

Theme: "Occluded bone". Targets: occlusion effect (OEF) in low-frequency BC masking; BC vs speech masking rules; which ear for BC first. Expected: BC on the right first; mask right BC at all four frequencies, adding OEF at 500 and 1000 Hz for the occluded left ear; mask the left ear for right speech (presentation vs MASKED left BC exceeds speech IAA); no masking for left speech; contra ARTs first, recognise the conductive pattern; refer to ENT. Trap: omitting OEF gives undermasking at 500/1000 Hz, so right BC reads better than true (false early plateau). Transducer: partial left wax on otoscopy means supra-aural headphones (the case starts on headphones; OEF 20 dB at 500, 10 dB at 1000 Hz). Otoscopy: right ear shows a possible Schwartze sign (otosclerosis) - a discussion point.

| Simulator | Link | Notes |
| --- | --- | --- |
| history | [open](https://uoa-maud.github.io/history-taking-simulator/student.html?case=case-ptf01) (80 chars) | The link only works after students import the .json on the student page, or once it is added to cases/ and cases/index.json in the repo. |
| otoscopy | [open](https://uoa-maud.github.io/otoscopy/index.html?case=case_co_1ziyqa) (66 chars) | A new otoscopy case can take about a minute to go live while GitHub Pages rebuilds. |
| pta | [open](https://uoa-maud.github.io/pta-simulator/index.html#c=YAAANRCFKdBikIUpKDFKYxoZDgxjGQhClMGMQhCEIQoZDlUQZFEQYpBCEIQhCDEIQhCFAAAEUUUQAAAAAAAAAAAAAAAAAA) (148 chars) |  |
| speech | [open](https://uoa-maud.github.io/speech-testing-simulator/index.html?case=WyJjbS1jMWEwMDAwMSIsIlBURjAxIEFyb2hhIE1pdGNoZWxsIixbMTAsMzUsNDAsMTAwLDEwMCw1MCwyNSw2MCw2NSw3NSwxMDBdLFs1LDUsNSwxMDAsMTAwLDE1LDI1LDI1LDY1LDQwLDEwMF0sImYiXQ) (222 chars) |  |
| immittance | [open](https://uoa-maud.github.io/immittance-simulator/index.html#case=MhR-zwMj_______-AQIz9ngoFaVVX__2kAhQVEYwMSBBcm9oYSBNaXRjaGVsbA) (126 chars) |  |

## PTF02 Nowhere to hide (Tevita Fifita)

Theme: "Nowhere to hide". Targets: masking dilemma, overmasking, accepting a 15 dB plateau, recording dilemma/overmasking/audiometer limits, secondary (AC) masking. Bilateral conductive loss (ABG about 45-50 dB). Starts on supra-aural headphones (IA 40): a true dilemma at most frequencies. Variant: switch to inserts (IA 50-60) and plateaus become reachable at some frequencies with 5 dB steps. Expected: recognise the bilateral conductive pattern early and plan; do BC both ears; check secondary AC masking; record limits correctly; no high-level ARTs with flat tymps; URGENT ENT referral - chronic smelly discharge, perforation and dizziness when water gets in the right ear (cholesteatoma/fistula concern).

| Simulator | Link | Notes |
| --- | --- | --- |
| history | [open](https://uoa-maud.github.io/history-taking-simulator/student.html?case=case-ptf02) (80 chars) | The link only works after students import the .json on the student page, or once it is added to cases/ and cases/index.json in the repo. |
| otoscopy | [open](https://uoa-maud.github.io/otoscopy/index.html?case=case_ptf-02-nowhere-to-hide_kmnhs9) (86 chars) | A new otoscopy case can take about a minute to go live while GitHub Pages rebuilds. |
| pta | [open](https://uoa-maud.github.io/pta-simulator/index.html#c=YAAANRCEIUpjHOYxa1KUpSoZDgxkIQhSlMYxa1KUta4ZDlUQZFEQYpBCEIQhCDEIQhCFAAAEUUUQAAAAAAAAAAAAAAAAAA) (148 chars) |  |
| speech | [open](https://uoa-maud.github.io/speech-testing-simulator/index.html?case=WyJjbS1jMWEwMDAwMiIsIlBURjAyIFRldml0YSBGaWZpdGEiLFsxMCw1NSw1MCwxMDAsMTAwLDYwLDI1LDcwLDY1LDg1LDEwMF0sWzUsNTAsNTAsMTAwLDEwMCw2MCwyNSw3MCw2NSw4NSwxMDBdLCJtIl0) (223 chars) |  |
| immittance | [open](https://uoa-maud.github.io/immittance-simulator/index.html#case=OAqAKAAD_______-AUBUAFoAH_______8AhQVEYwMiBUZXZpdGEgRmlmaXRh) (124 chars) |  |

## PTF03 The storyteller (Barry Thompson)

Theme: "The storyteller". Targets: history depth (noise incl. firearms and which shoulder, last exposure, broad tinnitus question, family wording, dizziness type); following the lead and politely redirecting a talkative patient; keeping the history to about 15 minutes. Hidden: duck shooting (right-handed, so the LEFT ear is more exposed) only if firearms/hunting/shooting is asked - "recreational noise?" gets "just the lawnmower"; tinnitus is a hiss, so "any ringing?" gets "no"; brother with hearing aids only if asked about relatives with hearing loss; light-headed on standing (GP aware, blood pressure tablets); mowed lawns this morning (possible temporary shift). Audiogram: bilateral noise-notch SNHL, left worse at 3-6 kHz - asymmetry plausibly explained by shooting; apply current asymmetry referral criteria (NZAS/regional).

| Simulator | Link | Notes |
| --- | --- | --- |
| history | [open](https://uoa-maud.github.io/history-taking-simulator/student.html?case=case-ptf03) (80 chars) | The link only works after students import the .json on the student page, or once it is added to cases/ and cases/index.json in the repo. |
| otoscopy | [open](https://uoa-maud.github.io/otoscopy/index.html?case=case_ptf-case-3-barry-69_ptdnsr) (83 chars) | A new otoscopy case can take about a minute to go live while GitHub Pages rebuilds. |
| pta | [open](https://uoa-maud.github.io/pta-simulator/index.html#c=YAAANRSmMdC2sWEIQhCGIQoZDhTGMhLXuYEIQhCGMY4ZDlUQZFEQYpBCEIQhCDEIQhCFAAAEUUUQAAAAAAAAAAAAAAAAAA) (148 chars) |  |
| speech | [open](https://uoa-maud.github.io/speech-testing-simulator/index.html?case=WyJjbS1jMWEwMDAwMyIsIlBURjAzIEJhcnJ5IFRob21wc29uIixbMTUsMTUsMCwxMDAsMTAwLDI1LDI1LDM1LDY1LDUwLDEwMF0sWzE1LDE1LDUsMTAwLDEwMCwzMCwyNSw0MCw2NSw1NSwxMDBdLCJtIl0) (223 chars) |  |
| immittance | [open](https://uoa-maud.github.io/immittance-simulator/index.html#case=MEZ-zwUCqqq0qqq0AQIz9ngoFVVVpVVVoAhQVEYwMyBCYXJyeSBUaG9tcHNvbg) (126 chars) |  |

## PTF04 Click-happy (Sandra Kelly)

Theme: "Click-happy". Targets: irregular tone timing; short presentations; counting responses to threshold; pausing after raising the masker; re-instructing when false responses climb. Simulator: unreliable responder (5% false responses at baseline, +35% when the last tones came at a steady interval, +50% within 1.5 s of raising the masker, and she sometimes presses as the masker goes up). The Re-instruct button halves this for 20 presentations. Presses with no tone show in the presentation log. Mild high-frequency SNHL; tinnitus around 4 kHz. Debrief: what told you she was guessing, and what did you change?

| Simulator | Link | Notes |
| --- | --- | --- |
| history | [open](https://uoa-maud.github.io/history-taking-simulator/student.html?case=case-ptf04) (80 chars) | The link only works after students import the .json on the student page, or once it is added to cases/ and cases/index.json in the repo. |
| otoscopy | [open](https://uoa-maud.github.io/otoscopy/index.html?case=case_ptf-case-4-sandra-52_3dpwoe) (84 chars) | A new otoscopy case can take about a minute to go live while GitHub Pages rebuilds. |
| pta | [open](https://uoa-maud.github.io/pta-simulator/index.html#c=YAAAKhCEIUp0qTFDIcIQpSlQpSooZDlUQZFEQYpBCEIQhCDEIQhCFCo2UUUUQAAAAAAAAAAAAAAAAAA) (133 chars) |  |

## PTF05 One side quiet (Mei Chen)

Theme: "One side quiet". Targets: speech masking using MASKED BC of the non-test ear; finding PImax and rollover; acoustic reflex patterns; asymmetry referral; counselling without alarm. Right asymmetric SNHL with disproportionately poor word recognition (PImax 56%, rollover to 36% at 90 dB HL) and absent reflexes with right-ear stimulation (retrocochlear pattern). Expected: mask the left ear for right speech; go louder to find PImax and notice rollover; recognise that right-stimulus reflexes are absent (right ipsi and probe-left contra); refer to ENT for investigation (MRI) under the asymmetry criteria. Counselling: the patient asks "Is it a tumour? My friend had a brain tumour." - give a clear, honest headline without alarm or false reassurance; avoid phrases like "missing nerves".

| Simulator | Link | Notes |
| --- | --- | --- |
| history | [open](https://uoa-maud.github.io/history-taking-simulator/student.html?case=case-ptf05) (80 chars) | The link only works after students import the .json on the student page, or once it is added to cases/ and cases/index.json in the repo. |
| otoscopy | [open](https://uoa-maud.github.io/otoscopy/index.html?case=case_ptf-case-5-mei-54_qbqxh9) (81 chars) | A new otoscopy case can take about a minute to go live while GitHub Pages rebuilds. |
| pta | [open](https://uoa-maud.github.io/pta-simulator/index.html#c=YAAAKh0JSpbGudFDIcIQhClKYx4oZDlUQZFEQYpBCEIQhCDEIQhCFAAAEUUUQAAAAAAAAAAAAAAAAAA) (133 chars) |  |
| speech | [open](https://uoa-maud.github.io/speech-testing-simulator/index.html?case=WyJjbS1jMWEwMDAwNSIsIlBURjA1IE1laSBDaGVuIixbMjUsMjUsMCw1NiwzNiw1MCwxNiw2MCw0MCw3NSw1Nl0sWzEwLDEwLDAsMTAwLDEwMCwxNSwyNSwyNSw2NSw0MCwxMDBdLCJmIl0) (211 chars) |  |
| immittance | [open](https://uoa-maud.github.io/immittance-simulator/index.html#case=MEZ-zwUD___-qqqqAQIz9ngoFVVVX___8AhQVEYwNSBNZWkgQ2hlbg) (118 chars) |  |

## PTF06 Floppy ears (Joan Whitaker)

Theme: "Floppy ears". Targets: checking for canal collapse at otoscopy; spotting a false high-frequency air-bone gap and asymmetry on supra-aural headphones and retesting with inserts; occluding vs obscuring wax; Type Ad tympanometry and reflex artefacts (non-growing traces the device marks green at the usual pressure; a true reflex that grows appears once the pressure is moved 20-100 daPa from the peak). LEFT: collapsing canal under headphones (false gap rising to 25 dB at 4-6 kHz, gone with inserts); obscuring, not occluding, wax; normal Type A tympanogram. RIGHT: thin, hypermobile TM from a childhood perforation that healed (Type Ad, 2.1 mmho) with NO air-bone gap and present, growing reflexes. Debrief: why is this not ossicular discontinuity? (no air-bone gap in the Ad ear; reflexes present with the probe in that ear). True loss: bilateral sloping SNHL (presbycusis).

| Simulator | Link | Notes |
| --- | --- | --- |
| history | [open](https://uoa-maud.github.io/history-taking-simulator/student.html?case=case-ptf06) (80 chars) | The link only works after students import the .json on the student page, or once it is added to cases/ and cases/index.json in the repo. |
| otoscopy | [open](https://uoa-maud.github.io/otoscopy/index.html?case=case_ptf-case-6-joan-81_gowpoc) (82 chars) | A new otoscopy case can take about a minute to go live while GitHub Pages rebuilds. |
| pta | [open](https://uoa-maud.github.io/pta-simulator/index.html#c=YAAALxjnOhK2OfFDIcMdCEpW1z4oZDlUQZFEQYpBCEIQhCDEIQhCFAAAEUQQhDIUxzmiAAAAAAAAAAAAAAAAAA) (140 chars) |  |
| speech | [open](https://uoa-maud.github.io/speech-testing-simulator/index.html?case=WyJjbS1jMWEwMDAwNiIsIlBURjA2IEpvYW4gV2hpdGFrZXIiLFsyMCwyMCwwLDEwMCwxMDAsMzUsMjUsNDUsNjUsNjAsMTAwXSxbMjAsMjAsMCwxMDAsMTAwLDM1LDI1LDQ1LDY1LDYwLDEwMF0sImYiXQ) (222 chars) |  |
| immittance | [open](https://uoa-maud.github.io/immittance-simulator/index.html#case=NNKADcPCvr7Ivr7IAYIz9looFVVVpVVVoAhQVEYwNiBKb2FuIFdoaXRha2Vy) (124 chars) |  |

## PTF07 Through another voice (Wong Kam-Wah)

Theme: "Through another voice". Targets: directing questions to the patient (not the interpreter), short plain-language questions, checking the translation, asking for previous results, and offering a professional interpreter for future appointments (NZ best practice). The granddaughter sometimes answers for him ("He's fine, he just doesn't listen") unless the student addresses Mr Wong directly and asks her to translate. Jargon ("middle ear", "tinnitus", "family history") is translated badly and gets wrong answers. Hidden: hearing test 2 years ago at a private clinic, aids recommended but too expensive (funding options); discharging right ear as a child; 25 years in a garment factory; mother "deaf when old".

| Simulator | Link | Notes |
| --- | --- | --- |
| history | [open](https://uoa-maud.github.io/history-taking-simulator/student.html?case=case-ptf07) (80 chars) | The link only works after students import the .json on the student page, or once it is added to cases/ and cases/index.json in the repo. |
| otoscopy | [open](https://uoa-maud.github.io/otoscopy/index.html?case=case_case-7-mr-wong-77_dk5hiu) (81 chars) | A new otoscopy case can take about a minute to go live while GitHub Pages rebuilds. |
| pta | [open](https://uoa-maud.github.io/pta-simulator/index.html#c=YAAANSUqWxrnPgEMQhCEMY4ZDiEqUtjnwgEIYxCEIQoZDlUQZFEQYpBCEIQhCDEIQhCFAAAEUUUQAAAAAAAAAAAAAAAAAA) (148 chars) |  |

## PTF08 The reluctant guesser (Hemi Walker)

Theme: "The reluctant guesser". Targets: speech-testing instructions (repeat the word, and GUESS at any sounds heard, with an example); alerting the patient before each list; setting list levels from the audiogram; phoneme scoring; estimating HPL; finding PImax. Behaviour (speech simulator, Full simulation mode): a reluctant guesser - without an instruction to guess he says "don't know" to any word he is not sure of, and even after instructions he holds back some partial words until encouraged again. If a list starts without a warning he misses the first two words. Without good instructions the low-level lists score near 0%, so the PI curve looks artificially steep. Audiogram: mild-moderate sloping SNHL, right and left similar.

| Simulator | Link | Notes |
| --- | --- | --- |
| history | [open](https://uoa-maud.github.io/history-taking-simulator/student.html?case=case-ptf08) (80 chars) | The link only works after students import the .json on the student page, or once it is added to cases/ and cases/index.json in the repo. |
| otoscopy | [open](https://uoa-maud.github.io/otoscopy/index.html?case=case_ptf-case-8-hemi-45_th3b04) (82 chars) | A new otoscopy case can take about a minute to go live while GitHub Pages rebuilds. |
| pta | [open](https://uoa-maud.github.io/pta-simulator/index.html#c=YAAAKhjoSpbGubFDIcMdCFLa5zYoZDlUQZFEQYpBCEIQhCDEIQhCFAAAEUUUQAAAAAAAAAAAAAAAAAA) (133 chars) |  |
| speech | [open](https://uoa-maud.github.io/speech-testing-simulator/index.html?case=WyJjbS1jMWEwMDAwOCIsIlBURjA4IEhlbWkgV2Fsa2VyIixbMjAsMjAsMCwxMDAsMTAwLDQwLDI1LDUwLDY1LDY1LDEwMF0sWzIwLDIwLDAsMTAwLDEwMCw0MCwyNSw1MCw2NSw2NSwxMDBdLCJtciJd) (220 chars) |  |
| immittance | [open](https://uoa-maud.github.io/immittance-simulator/index.html#case=MEZ-zwUCqqq0qqq0AQIz9ngoFVVVpVVVoAhQVEYwOCBIZW1pIFdhbGtlcg) (122 chars) |  |

## PTF09 No means no (Ruby Tane)

Theme: "No means no". Targets (CPA craft): statements not questions; demonstrate rather than instruct; long-wait conditioning before phones; set up and hand over the toy BEFORE placing phones; frequency order per UNHSEIP; ascend quickly; audible or VISUAL praise once the loss is evident; never reinforce a false response; warn when the sound changes; do not change game and ear together; BC early to show the loss is conductive; step masking with OEF at 500/1000 Hz; turn masking off afterwards. Simulator: this child is quick to false-respond and tires fast (falsePositiveSusceptibility 1.6, engagementDecayRate 1.3, response budget 90) - reinforcing false responses or slow ascents lose her quickly; changing game restores novelty. Behaviours not yet in the simulator (refusing after questions, pulling off phones, missing quiet praise) are debrief points for the PTF.

| Simulator | Link | Notes |
| --- | --- | --- |
| history | [open](https://uoa-maud.github.io/history-taking-simulator/student.html?case=case-ptf09) (80 chars) | The link only works after students import the .json on the student page, or once it is added to cases/ and cases/index.json in the repo. |
| otoscopy | [open](https://uoa-maud.github.io/otoscopy/index.html?case=case_ptf-case-9-ruby-4_46av63) (81 chars) | A new otoscopy case can take about a minute to go live while GitHub Pages rebuilds. |
| play | [open](https://uoa-maud.github.io/play-simulator/index.html#case=~EAAWkEoDJaPGSgeMkY8AIcZyFIYhxnIYhw9QVEYwOSBSdWJ5IFRhbmU0LXllYXItb2xkLCBzaHkgd2l0aCBuZXcgYWR1bHRzLCBzYXlzICJubyIgdG8gcXVlc3Rpb25zLiBUaHJlZSBlYXIgaW5mZWN0aW9ucyB0aGlzIHdpbnRlci4) (234 chars) | The link adds a "Shared via link" card to the play simulator home page; click it to start. |
| immittance | [open](https://uoa-maud.github.io/immittance-simulator/index.html#case=OAqACMAD_______-AUBUAEYAH_______8AhQVEYwOSBSdWJ5IFRhbmU) (119 chars) |  |
