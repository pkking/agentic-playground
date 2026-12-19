# Glossary delta — improvable-agent-team

Status: proposed, pending user confirmation (round 2, Ontologist pass 2).
Source: `teams/requirements-analysis/runs/improvable-agent-team/02-term-review.md`.
None of these entries has been merged into `GLOSSARY.md`. Entries marked _unverified_ have no supporting user utterance; entries marked _ambiguous_ wait for the user to pick one meaning. Only `Agent Team` (already in `GLOSSARY.md`) is used as defined.

Entries marked *(round 1)* are repeated unchanged from the round-1 delta (still unmerged); new entries come from U5–U7.

## The requirement and its analysis

**Requirement** *(round 1)*:
What a user brings to the requirements analysis team: a want or need, clarified until the four questions are answered.
_Avoid_: user requirement, request, feature
_unverified_

**Requirements Analysis**:
The activity of clarifying a requirement with its user and answering the four questions: who the user is, what problem is solved, what method the user uses, and how the experience is at its best.
_Avoid_: requirement gathering, intake, elicitation

**XY Problem**:
A requirements analysis that starts from a solution proposal instead of the user's problem: it discusses the proposal first, does not understand the user benefit, states no scenario, ignores how the result is used and what the experience is, and sinks into implementation.
_Avoid_: solution-first discussion, premature design, 方案先行

**Solution Proposal**:
A concrete answer proposed for a requirement. In a requirements analysis it is discussed only after the user benefit, the scenario, how the result is used and the experience are understood.
_Avoid_: solution, design, implementation plan, 方法

**Implementation**:
The building of a solution proposal; where a requirements analysis ends up when it starts from the proposal.
_Avoid_: coding, build, development work

**Scenario**:
The concrete situation in which the user has the problem and would apply the method: who, when, doing what.
_Avoid_: use case, context, case
_unverified (placement: not among the four questions of U3)_

**User Benefit**:
What the user gains when the problem is solved; what a requirements analysis must understand before any solution proposal.
_Avoid_: goal, 目标, value, ROI
_ambiguous: "目标" (U7) may be a synonym or a different thing_

**Ontology** *(round 1)*:
The shared vocabulary used to clarify a requirement: the repository glossary plus the four top-level categories user, problem, method, experience.
_Avoid_: domain model, taxonomy
_unverified_

**Business Term** *(round 1)*:
A noun or noun phrase carrying domain meaning that the user uses; each is recorded in the glossary with a definition and an avoid list.
_Avoid_: keyword, concept, entity

**User** *(round 1)*:
The person or role on whose behalf a problem is solved; the answer to "who is the user".
_Avoid_: persona, stakeholder, customer

**User Problem** *(round 1)*:
The problem the user wants solved; the answer to "what problem is being solved".
_Avoid_: pain point, need, use case

**Method** *(round 1)*:
The way the user solves, or wants to solve, the user problem; the answer to "what method does the user use".
_Avoid_: solution, approach, workflow, how it is used _(the last pending the question on 如何用)_

_Note (not an entry):_ "如何用" (U6) is recorded in the term review as _ambiguous_ — possibly the same thing as **Method**, possibly part of the scenario. No separate entry is proposed until the user answers; the brief quotes the user's words and marks the term pending.

**User Experience** *(round 1)*:
What the user goes through when applying the method to the user problem; the target described by "how is the experience at its best".
_Avoid_: experience, UX, best experience, 体验最佳

## The teams

**Improvable Agent Team** *(round 1)*:
An agent team whose team definition can be revised through improvement cycles, each measured against an evaluation suite and a baseline.
_Avoid_: self-improving team, adaptive team
_unverified_

**Requirements Analysis Team** *(round 1)*:
The agent team that converses with a user to clarify a requirement: it resolves business terms through the ontology and answers the four questions user, problem, method, experience.
_Avoid_: intake team, interview agent

## Resuming a blocked analysis

**Blocker** *(round 1)*:
An obstacle that stops a requirements analysis run from proceeding, recorded as an issue so the work can be resumed later.
_Avoid_: obstacle, failure, stuck state
_unverified_

**Issue** *(round 1, now ambiguous)*:
A tracked record in the repository's issue tracker that captures a blocker or open question and how to resume the work. A second use appears in U7 — the place where a requirement is raised (the linked issue in `opensourceways/backlog`); it is kept separate as a *requirement issue* only if the user confirms the team reads requirements from issues.
_Avoid_: ticket, bug, note
_unverified; second meaning pending the user's answer_

**Resume** *(round 1)*:
Picking a requirements analysis run back up after a blocker, starting from the recorded issue.
_Avoid_: restart, rerun, reopen
_unverified_
