# Module 01 — Instructor guide (revised candidate)
Review draft. Primary route: [Module 01 revised](https://howmet-automation.github.io/yaskawa-inform-training/#/module/01/revised). Applies to module01-core-2, 19 core lessons plus 3 guided/reference sections. The legacy route is retained for comparison, not for this pilot. Classroom only; no equipment operation or qualification. Governing documents: QUALITY_GATE.md, MODULE_01_ACCEPTANCE_REGISTER.md, WP4_REVISED_INSTRUCTOR_KEY.md, TECHNICAL_REVIEW.md. The revised instructor key is the single answer/rating authority; do not copy a legacy quiz key into this guide.

## First 60-minute study session (provisional)
- 0–5: show the trainee the revised route, classroom scope, navigation and progress. Explain that review clicks are not evidence of competence. Capture initial knowledge without teaching the answers.
- 5–30: Block A in order (A1–A6); allow actual reading/practice time. Attempt the end-of-block recall before looking at its guide.
- 30–50: begin Block B only if A is understood. Work through B1–B5 in order, as far as time permits; do not rush to B4 or skip B3. Predict before revealing each trace state.
- 50–60: pause at a completed lesson, ask a fresh equivalent question, record observations and the saved resume location. If Block A took longer, stop there rather than skip ahead.
A estimates 22–29 minutes and B 30–40 minutes in draft; the whole module is not a one-hour course. Measure actual time. Subsequent session starts with five-minute recall, completes B, then C1–C3, D1–D5, core assessment and independent practical evidence. X1/X2 are guided extensions after core study; glossary is available anytime. A first attempt is diagnostic, not punitive.

## How to observe without giving away answers
Have the trainee read, predict and explain before revealing the answer. When help is needed, record first reasoning and level of assistance; ask which fact or instruction supports the conclusion. Record a corrected explanation separately. A successful retry using the same visible answer is not independent evidence. After remediation use a new equivalent fictional variation. Avoid actual production information in the website or public repository.

| Activity | Expected reasoning | Common error | Neutral follow-up |
|---|---|---|---|
| A: sequence, roles, directions | Prerequisites precede dependent action; input/output relative to named device | Treating request as a result | Which device reports that state? |
| B: seven-signal cycle | START/READY/PART_PRESENT/ACK/DONE inputs; REQUEST/REPORT outputs; acceptance distinct from finish and normal report; reset before new cycle | Stale DONE treated as new evidence | What was true before the request? |
| B: branch and entry | False IF skips body; missing part rechecks entry; no success report | Assuming ENDIF ends job | Where does execution go next? |
| C: INFORM and CALL | False level WAIT blocks; already-true level can satisfy when reached; caller resumes after normal return | Assuming WAIT clears outputs or needs a new edge | Which instruction changes the output? |
| D: timed classroom model | Both reports before deadline, timeout at deadline, no late automatic recovery; not the optional timed-WAIT instruction | Assuming late DONE clears fault | Which observation supports this outcome? |
| D: evidence worksheet | Fictional trace, observations vs hypotheses, specific evidence, limitations | Guessing broken component | What evidence could distinguish explanations? |
| Guided X: advanced preview | Idealized 4 vs 7 units, both waits before next instruction; separate condition evaluations | Assuming safe physical coordination | What do the excerpts not establish? |

## Knowledge and independent practical review
Use [the revised instructor key](WP4_REVISED_INSTRUCTOR_KEY.md), assessment version module01-core-2. Ten answers, at least 8/10, and all six critical items K1/K3/K5/K6/K8/K10 correct. Review every miss. The quiz is open study, not a secure exam. Verify reasoning on an unseen equivalent scenario, not merely memorized answer letters. Five practical criteria must each be rated 2 (independent with reasoning): sequence and conditions; signals and outputs; caller/return/source; observations/hypotheses/evidence; safety and limits. Ratings 0 or 1 require remediation and fresh evidence; leave unobserved blank. Optional advanced extension does not block public core. Local ratings/checklist do not authenticate instructor approval.

## Restricted companion — instructor prepares privately
Verify approved controller family, software/options, manual revision, authoritative equipment mirrors and exact source before use. Use two contrasting SCAR cells from the separately prepared restricted lab; verify the actual expected trace and source applicability. Compare initialization, selection, starts/waits, calls, signals, normal and abnormal paths; record evidence and unknowns. Actual machine IDs, job names, addresses, source revisions and employee details belong only in approved internal storage. Normal-cycle observation only from an authorized safe location, or approved read-only source walkthrough; never create a fault, force signals, edit or operate for this module. Guided advanced reading is not syntax mastery. Independent technical and internal-lab approval remain open.

## Pilot and external release evidence
Use the blank [pilot record template](MODULE_01_PILOT_RECORD.md) privately; never commit filled employee records. Record candidate revision, study route, actual times, first predictions, hint use, accessibility/navigation problems, errors, remediation, fresh demonstration and next-shift recall. Instructor and technical reviewer record decisions externally against exact candidate commit. Apply every E01–E20 row and the mandatory quality gate. Resolve outstanding critical issues before READY. Public and restricted internal acceptance are separate. Module 02 remains blocked until Module 01 acceptance.
