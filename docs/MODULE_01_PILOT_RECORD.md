# Module 01 — Pilot record (blank template)
Copy this blank template into approved internal storage before filling it out. Never submit actual employee details, machine identifiers, production program content or filled records to this public repository. No equipment authorization. Candidate review only.

## Session details
- Candidate commit / assessment version:
- Date / session number / observer (internal record only):
- Prior programming and INFORM experience:
- Study route and planned stopping point:
- Actual elapsed study time / interruptions:
- Saved resume lesson:

## Observed learning
Record facts rather than inferred competence. Assistance scale: 0 = none, 1 = prompt or hint, 2 = explanation required. Not observed is not a pass.

| Lesson/activity | Minutes | First prediction/explanation | Assistance 0/1/2 | Misconception / obstacle | Corrected reasoning | Fresh variation independently solved? |
|---|---|---|---|---|---|---|
| A1 diagnostic | | | | | | |
| A2 steps | | | | | | |
| A3 order | | | | | | |
| A4 roles | | | | | | |
| A5 signals | | | | | | |
| A6 prerequisite | | | | | | |
| A retrieval | | | | | | |
| B1 handshake | | | | | | |
| B2 branch | | | | | | |
| B3 pseudocode | | | | | | |
| B4 trace | | | | | | |
| B5 abnormal path | | | | | | |
| B retrieval | | | | | | |
| C1–C3 (separate rows as needed) | | | | | | |
| C retrieval | | | | | | |
| D1–D5 (separate rows as needed) | | | | | | |
| D retrieval | | | | | | |

## Unprompted follow-up and next-shift recall
Ask a fresh equivalent fictional scenario before displaying the key. Use the instructor key for criteria, not as a script to read aloud.
- Can learner distinguish action, prerequisite, acceptance, completion and job report?
- Can learner redraw directions and identify reset before another request?
- Can learner distinguish false IF, false WAIT and already-true WAIT?
- Can learner trace caller and called job and state what remains unknown?
- Can learner explain process-ready vs safety permission?
- Date/time of delayed recall; actual explanation, assistance and errors:
- Remediation and distinct follow-up case; independent result:

## Usability observations
- Device, screen size, input method, browser:
- Navigation / resume / focus:
- Code/table reading, diagrams, revealed answers, print:
- Confusing words, excessive reading time or missing prerequisites:
- Suggested changes; severity; objective/finding ID:
- Trainee feedback (avoid personal identifiers in public notes):

## Assessment and practical evidence (later session)
- All ten scenarios answered? Score / critical items missed / corrections:
- Fresh practical case identifier (fictional; approved internal record):
- Sequence and conditions (0/1/2/unobserved) / evidence:
- Signals and output / evidence:
- Calls and source / evidence:
- Observation, hypotheses and evidence / evidence:
- Safety and limits / evidence:
- Remediation, fresh variation, result:
Require 8/10 and all six critical items correct; all five practical ratings independently 2. See current revised instructor key. No website self-record substitutes for observed evidence.

## Separate approval decisions
- Technical reviewer/date, applicable controller/software/options/manual revision; limitations:
- Independent instructional key reviewer/date; outcome:
- Instructor/date; observed practical criteria and unresolved issues:
- Restricted SCAR lab approval/date and exact approved internal source record:
- Candidate commit and CI / visual / print evidence:
- E01–E20 evidence and outstanding items:
- Public disposition (READY / REVISE / HOLD):
- Restricted internal disposition (READY / REVISE / HOLD):
- Actions and owner before re-review:
No formal READY decision until the mandatory quality gate and all independent evidence are satisfied.

## Fresh fictional variations for observed reasoning (instructor copy)
Use only after the corresponding material is studied. Present the prompts without the expected reasoning below. Select or vary the scenario at the session; these public examples are not secure examination material. Keep the actual observation and ratings in approved internal storage. No live equipment actions.

### First-hour follow-up — label printer
A fictional controller receives a new order, station-ready and carton-present reports. It sends a print request; the other controller sends accepted and finished reports. Accepted and finished are both initially OFF. All prerequisite reports are stable for the example. If carton presence is missing, stay at entry; if finished never arrives after acceptance, the normal report must not be sent. Ask the trainee to:
1. Arrange the prerequisite checks, request, acceptance, finished evidence and normal report; explain any permissible swap of independent checks.
2. Draw each signal direction from both controller viewpoints and explain what accepted establishes.
3. Trace missing carton, accepted without finished, and finished already ON before the request as three separate cases. Say what is unknown rather than inventing recovery.
Expected reasoning: both prerequisites before request; acceptance distinct from completion; no normal report without required evidence; missing carton rechecks entry; old finished level is not fresh completion. Unexpected prior feedback falls outside a normal clean-start trace. The fictional statements do not establish actual physical safety or device failure. Record whether the learner needed prompting. Do not assess CALL/WAIT syntax before Block C.

### Later core transfer — two-job report trace
Fictional incomplete excerpt for paper reading only. Assume ordinary synchronous CALL and normal END return, no other writers or timeout, initial output OFF. Input 110 reports prerequisite, output 111 requests work, input 112 reports finished. These addresses are invented.

```text
DEMO_REQUEST (example label)
NOP
WAIT IN#(110)=ON
DOUT OT#(111) ON
CALL JOB:DEMO_FEEDBACK
DOUT OT#(111) OFF
END

DEMO_FEEDBACK (example label)
NOP
WAIT IN#(112)=ON
END
```

Ask for separate traces when (a) 110 stays OFF, (b) 110 ON and 112 stays OFF, (c) 112 is already ON at CALL, (d) 112 becomes ON during the called wait. Require active job, current instruction, output level, return path, evidence and unknowns. Then ask for two plausible reasons for missing finished evidence, specific read-only evidence sources and a separate plain-language station model with explicit missing-prerequisite and missing-completion paths. Ask why process-ready does not authorize motion.
Expected reasoning: (a) caller waits, 111 OFF; (b) called job waits, 111 ON, caller OFF not reached; (c) level check satisfied, normal return and OFF, no fresh event established; (d) called wait satisfied later, normal return and OFF; received report is not independently verified physical completion. No timeout, ACK or recovery shown. Evidence sources distinguish unfinished work and reporting-path problems. Assess against all five published practical criteria; require independent explanation after remediation, not memorized letters.

### Next-shift variation
Without notes, have the learner draw the request/acceptance/finished/report relationship from the previous session and explain one abnormal trace. Change the fictional device or which prerequisite is missing; do not display the previous solution. Record first explanation and actual assistance level, then revisit the affected lesson if necessary. This is a delayed recall observation, not automatically a pass.
