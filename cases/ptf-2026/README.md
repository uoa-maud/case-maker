# PTF 2026 teaching cases (fictional)

Built by `node cases/ptf-2026/build.mjs` from the specifications in the MAud Clinical Checklist project
(Simulated-Cases-Draft.md). Each case has a case-maker project (`*.casemaker.json`, open it in case-maker) and the
generated simulator files in `out/`. History links work only once the case JSON is committed to
`history-taking-simulator/cases/` and listed in `cases/index.json`.

## PTF01 Occluded bone

Targets: occlusion effect (OEF) in low-frequency BC masking; BC vs speech masking rules; which ear for BC first. Expected: BC on the right first; mask right BC at all four frequencies, adding OEF at 500 and 1000 Hz for the occluded left ear; mask the left ear for right speech (presentation vs MASKED left BC exceeds speech IAA); no masking for left speech; contra ARTs first, recognise the conductive pattern; refer to ENT. Trap: omitting OEF gives undermasking at 500/1000 Hz, so right BC reads better than true (false early plateau). Transducer: partial left wax on otoscopy means supra-aural headphones (the case starts on headphones; OEF 20 dB at 500, 10 dB at 1000 Hz). Otoscopy: right ear shows a possible Schwartze sign (otosclerosis) - a discussion point.

| Simulator | Link | Notes |
| --- | --- | --- |
| history | [open](https://uoa-maud.github.io/history-taking-simulator/student.html?case=case-ptf01) (80 chars) | The link only works after students import the .json on the student page, or once it is added to cases/ and cases/index.json in the repo. |
| otoscopy | [open](https://uoa-maud.github.io/otoscopy/index.html?case=case_co_1ziyqa) (66 chars) | A new otoscopy case can take about a minute to go live while GitHub Pages rebuilds. |
| pta | [open](https://uoa-maud.github.io/pta-simulator/index.html#c=QAAALxCFKdBikIUpKDFKYxoZDgxjGQhClMGMQhCEIQoZDlUQZFEQYpBCEIQhCDEIQhCEAAAAAAAAAAAAAAAAAA) (140 chars) |  |
| speech | [open](https://uoa-maud.github.io/speech-testing-simulator/index.html?case=WyJjbS1jMWEwMDAwMSIsIlBURjAxIE9jY2x1ZGVkIGJvbmUiLFsxMCwzNSw0MCwxMDAsMTAwLDUwLDI1LDYwLDY1LDc1LDEwMF0sWzUsNSw1LDEwMCwxMDAsMTUsMjUsMjUsNjUsNDAsMTAwXV0) (215 chars) |  |
| immittance | [open](https://uoa-maud.github.io/immittance-simulator/index.html#case=IhR-zwMj_______-AQRn7PBQK0qqv__tIBBQVEYwMSBPY2NsdWRlZCBib25l) (124 chars) |  |
