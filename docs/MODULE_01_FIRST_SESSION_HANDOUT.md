# Module 01 — First study session
Review candidate; paper/browser only. All examples are fictional. No jogging, editing, signal forcing, transferring or running jobs. Do not record real machine, program or employee details here.

Open the [revised training page](https://howmet-automation.github.io/yaskawa-inform-training/#/module/01/revised). Your goal today is to explain how a sequence progresses, not to finish the entire module or memorize INFORM commands.

## Before you start (about 5 minutes)
Write a short sequence for an everyday task. Underline an action and circle a condition that must be satisfied before an action. Keep this first attempt.

## Work independently (about 40–45 minutes)
Start with Block A, lessons 1–6, in order. Read each example, try its exercises on paper, then reveal the answer and compare your reasoning. Attempt the Block A retrieval before opening its answer. If you can explain the concepts without notes, begin Block B from lesson 7. Continue only as far as you can explain the material. Do not skip prerequisites to reach a particular lesson.

When you need help, write the lesson title and what is confusing. You may reveal a hint or worked answer, but keep a note of which problems required help.

## Finish with an unfamiliar example (about 10 minutes)
Do Part A after Block A. Do Part B only after completing Block B. Answer without notes or the website's solutions; leave any part not studied blank. These are not executable jobs or actual machine instructions.

### Part A — A fictional label-reading station
The PLC sends the robot a new order, a reader-ready report and a carton-present report. Both ready and presence must be true before the robot sends a read request. The PLC sends the finished report; the robot sends the normal job-completion report only after the required finished evidence. Assume the prerequisite checks are independent and stable for this example.

1. List the steps in order. Which two checks could exchange positions, and why?
2. Draw arrows between the robot and the PLC for the reader-ready, carton-present, read-request and job-completion messages. Label robot inputs and outputs.
3. Reader-ready is ON and carton-present is OFF. What prevents the normal path from progressing? Can the robot issue the read request in this example?
4. A request is ON, but no finished evidence has arrived. What do you know, and what can you not establish?
5. Why would a process-ready report alone be insufficient evidence that actual equipment is safe to move?

### Part B — Add acceptance and reset
Use a new paper attempt at the same station. For this extension only, START is the new-order input, READY and PART_PRESENT are the two entry reports, REQUEST is the robot request, ACK is acceptance from the PLC, DONE is the PLC's finished report, and REPORT is the robot's normal completion report. The normal classroom model starts with REQUEST, REPORT, ACK and DONE OFF and requires a new START after clearing the previous cycle. During the depicted normal cycle, ACK and DONE remain ON until reset.

1. Draw the normal sequence from eligible entry to a clean idle state. Include who changes REQUEST, ACK, DONE, REPORT and START.
2. In a separate case, START is ON but PART_PRESENT remains OFF and initial feedback is clear. Explain the next classroom state.
3. In a separate active-cycle case, REQUEST and ACK are ON but DONE remains OFF. What is established? What evidence is missing? Give two possible explanations and a way to distinguish them using approved read-only evidence.
4. In another separate entry case, DONE is already ON before REQUEST. Explain why this does not establish fresh completion and why the normal clean-start trace cannot be assumed.
5. Explain the difference between a condition that selects a path and a condition that blocks progress.

## Record your stopping point
- Last lesson actually reviewed:
- One idea you can explain without looking:
- One idea that is still unclear:
- Which exercises needed a hint or solution:
- Approximate time spent studying (excluding interruptions):

Keep the fictional paper work for discussion with the instructor. If you are out of time, stop at the last completed lesson, not at an arbitrary percentage. The website saves its local reading position; worksheet text is temporary. Resume from your stopping point next session.
