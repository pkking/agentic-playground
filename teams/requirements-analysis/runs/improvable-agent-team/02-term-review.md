from: ontologist | to: framer, interviewer | round: 2 | pass: 1
topic: improvable-agent-team

Inputs: `01-interview-notes.md` U1–U7 (no corrections). Glossary: `GLOSSARY.md` (unchanged since round 1). The round-1 delta (`docs/requirements/improvable-agent-team.glossary-delta.md`) is still proposed and unmerged, so every term proposed in round 1 keeps its round-1 status here; only anchors and notes are updated.

## Term review

| term | anchors | status | proposed definition | question for user |
|---|---|---|---|---|
| Agent Team (agent team) | U2, U3 | defined | (glossary) A fixed roster of agents with distinct roles that complete a task class together. | — |
| Improvable Agent Team (可改进的agent team) | U3 | missing (proposed round 1) | An agent team whose team definition can be revised through improvement cycles, each cycle measured against an evaluation suite and a baseline. *unverified: the mechanism comes from the glossary, not from an utterance.* | (carried) Does "可改进" mean the glossary's improvement cycle (diagnosis → team revision → verification), or something lighter, e.g. editing the team definition by hand? |
| Requirements Analysis Team (分析用户需求的agent team) | U3 | missing (proposed round 1) | The agent team to be built in this repository: it converses with the user about a requirement, clarifies business terms, and answers the four questions. | (carried) Is this team itself the improvable agent team, or only the subject on which improvement is experimented? |
| Requirements Analysis (需求分析) | U5, U6 | missing | The activity of clarifying a requirement with its user and answering the four questions. The user judges it by its outcome: it is not wanted when it turns into an XY problem (U5, U6). | — |
| XY Problem (xy问题) | U6, U7 | missing | A requirements analysis that starts from a solution proposal instead of the user's problem: it discusses the proposal first, does not understand the user benefit, states no scenario, ignores how the result is used and what the experience is, and sinks into implementation (U6). U7 is the user's example. | — |
| Solution Proposal (方案) | U6, U7 | missing | A concrete answer proposed for a requirement, e.g. "create loop-device resources and assign them to runners" (U7). In a good requirements analysis it is discussed only after user benefit, scenario, use and experience are understood. | Is the "方法" of "用户用什么方法解决" (U3) a 方案 discussed at the right time, or a different kind of thing? |
| Implementation (实现) | U6 | missing | The building of a solution proposal. A requirements analysis that starts from the proposal "陷入实现中" (U6). | — |
| User Benefit (用户收益 / 目标) | U6, U7 | ambiguous | canonical: **User Benefit**. What the user gains when the problem is solved; what a requirements analysis must understand before any proposal (U6). In U7 the same thing seems to be called "目标" ("也不说目标"). | Are "用户收益" (U6) and "目标" (U7) the same thing? Is the benefit part of "解决什么问题", or a separate question? |
| Scenario (场景) | U6, U7 | missing | The concrete situation in which the user has the problem and would apply the method: who, when, doing what. A requirements analysis must state it before any proposal (U6, U7). | The four questions (U3) do not name 场景. Is the scenario part of "用户用什么方法解决", or a fifth thing the analysis must answer? |
| How It Is Used (如何用) | U6 | ambiguous | Possibly the same as **Method** (U3 "用户用什么方法解决"): how the user applies the method in the scenario. *unverified: U6 only says it is neglected today.* | Is "如何用" the same question as "用户用什么方法解决", or a part of the scenario? |
| Requirement (需求 / 用户需求) | U1, U3, U5, U6, U7 | ambiguous | canonical: **Requirement**. The thing a user brings to a requirements analysis: a want or need, clarified until the four questions are answered. *unverified: the user never says what a finished requirement looks like.* | In U7 the requirement is a written issue in another repository; in U3 the team talks with the user. Does the team analyse written requirements (issues) as well as conversation? And when is a requirement "done" — when all four questions have answers and no proposal has been discussed before them? |
| Ontology (本体论) | U3 | missing (proposed round 1) | The team's shared vocabulary for a requirement: the repository glossary (`GLOSSARY.md`) plus the four top-level categories user, problem, method, experience. *unverified: taken from `roles/ontologist.md`.* | (carried) Does "按照本体论" mean the glossary plus the four categories, or a fuller ontology (relations, hierarchy)? |
| Business Term (业务术语) | U3 | missing (proposed round 1) | A noun or noun phrase carrying domain meaning that the user uses when describing a requirement; each is recorded in the glossary with a definition and an avoid list. | — |
| User (用户) | U3 | missing (proposed round 1) | The person or role on whose behalf the problem is solved; the answer to "用户是谁". | (carried, reviewer Q2) Is the user only you, or also the people who will later bring requirements? |
| User Problem (用户问题) | U3 | missing (proposed round 1) | The problem the user wants solved; the answer to "解决什么问题". | (carried, reviewer Q3) What does the absence of a requirements analysis team cost you now? |
| Method (方法) | U3 | missing (proposed round 1) | The way the user solves or wants to solve the user problem; the answer to "用户用什么方法解决". | (carried) Current workaround, or the method the new solution should offer? See also Solution Proposal. |
| User Experience (用户体验 / 体验 / 体验最佳) | U1, U3, U6 | ambiguous (proposed round 1) | canonical: **User Experience**. What the user goes through when applying the method to the problem; the target captured by "怎么做到体验最佳" (U3). U6 adds only that it is ignored today. | (carried, reviewer Q1) U1 asked to discuss the final experience; no description is recorded yet. What should happen, start to finish, for the experience to be best? |
| Blocker | U4 | missing (proposed round 1) | An obstacle that stops a requirements analysis run from proceeding, recorded as an issue so the work can be resumed later. *unverified.* | (carried) Which things count as a blocker, and which blocker is "当前这个 blocker" (U4)? |
| Issue | U4, U7 | ambiguous | canonical: **Issue**. Two uses appear: (a) a tracked record that captures a blocker and how to resume the work (U4); (b) the place where a requirement is raised, as in the linked issue (U7). Proposed: keep (a) as the glossary meaning and call (b) a *requirement issue* only if the user confirms the team reads requirements from issues. *unverified for both.* | Is an issue for you a record for resuming blocked work (U4), the place where requirements are raised (U7), or both? |
| Resume (重新开始) | U4 | missing (proposed round 1) | Picking a requirements analysis run back up after a blocker, starting from the recorded issue. *unverified.* | (carried) Continue from where the run stopped, or start the analysis over? |

Conflict check against `GLOSSARY.md`: no `conflict`. **Agent Team** is the only glossary term the user uses and is used consistently. Two near-misses, recorded so the framer does not trip over them:
- "需求分析" (U5, U6) is not the glossary's *Diagnosis Report* (whose _Avoid_ list contains "analysis"): the user means clarifying a requirement, not diagnosing a team run. No conflict.
- "实验" (U3) means "try out / pilot"; the glossary uses *experiment* only inside *Verified Finding*. The framer should keep the user's word in quotes and not write "experiment" for the pilot.

### Vocabulary inside the U7 example (quoted, not glossary candidates)

These are the subject-matter words of the linked requirement, not terms of this topic. The framer should quote them as the user's words and not promote them to the glossary. They are listed because they show the XY structure the user means.

| role in the XY problem | the user's words (U7) |
|---|---|
| Proposal discussed too early (Y) | loop盘 (loop devices), 静态大页 (static huge pages) |
| The underlying need (X) | 一个可写入的区域（文件、块设备、fs 都可以）做 kv cache; 能让每个 pod 都分配到固定大小的连续内存 |
| Neglected context | 目标, 场景 |
| Surrounding vocabulary | pod, 块设备, fs, runner, 池化用例 (in the issue title; "用例" there means a test case, not a business term) |

### Notes for the framer

- U5 and U6 are the first problem-shaped statements in this topic. They describe the user's *current* requirements analysis (the method in use today), not the agent team: its outcome "不是我想要的" (U5) and the four things it neglects — 用户收益, 场景, 如何用, 体验 — plus the two places it goes wrong — 先谈方案 and 陷入实现 (U6). U7 is the worked example.
- U6 maps onto the four questions of U3: 用户收益 → problem; 如何用 → method; 体验 → experience. 场景 has no counterpart among the four questions (see the question on Scenario).
- U7's requirement is a written issue in another repository (`opensourceways/backlog#3337`). U3's team converses with the user. Do not assume the team reads issues; the question is posed above.
- "目标" appears in two senses: the team's goal (U3, "这个team的目标") and the requirement's goal (U7). Only the second is related to User Benefit.
- Categories: User → user; User Problem, XY Problem, User Benefit → problem; Method, How It Is Used, Requirements Analysis, Agent Team, Improvable Agent Team, Requirements Analysis Team → method; User Experience → experience; Requirement, Ontology, Business Term, Solution Proposal, Implementation, Scenario, Blocker, Issue, Resume → shared.

## Glossary delta

Entries from round 1 are repeated unchanged (still unmerged) and marked *(round 1)*. New entries come from U5–U7.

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
_ambiguous: "目标" (U7) may be a synonym or a different thing; see questions_

**Requirement** *(round 1)*:
What a user brings to the requirements analysis team: a want or need, clarified until the four questions are answered.
_Avoid_: user requirement, request, feature
_unverified_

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

**User Experience** *(round 1)*:
What the user goes through when applying the method to the user problem; the target described by "how is the experience at its best".
_Avoid_: experience, UX, best experience, 体验最佳

**Improvable Agent Team** *(round 1)*:
An agent team whose team definition can be revised through improvement cycles, each measured against an evaluation suite and a baseline.
_Avoid_: self-improving team, adaptive team
_unverified_

**Requirements Analysis Team** *(round 1)*:
The agent team that converses with a user to clarify a requirement: it resolves business terms through the ontology and answers the four questions user, problem, method, experience.
_Avoid_: intake team, interview agent

**Blocker** *(round 1)*:
An obstacle that stops a requirements analysis run from proceeding, recorded as an issue so the work can be resumed later.
_Avoid_: obstacle, failure, stuck state
_unverified_

**Issue** *(round 1, now ambiguous)*:
A tracked record in the repository's issue tracker that captures a blocker or open question and how to resume the work.
_Avoid_: ticket, bug, note
_unverified; a second use — the place where a requirement is raised (U7) — is pending the user's answer_

**Resume** *(round 1)*:
Picking a requirements analysis run back up after a blocker, starting from the recorded issue.
_Avoid_: restart, rerun, reopen
_unverified_

## Questions for the user

New in round 2 (from U5–U7):

1. **方案 vs. 方法** — You criticise analyses that "先谈方案" (U6). Is the "方法" in "用户用什么方法解决" (U3) a 方案 discussed at the right time, or a different kind of thing? And what must be understood before a 方案 may be discussed?
2. **用户收益 vs. 目标** — Are "用户收益" (U6) and "目标" (U7) the same thing? Is the user benefit part of "解决什么问题", or a separate question the analysis must answer?
3. **场景** — You list 场景 among the things a requirements analysis must not skip (U6, U7), but the four questions (U3) do not name it. Is the scenario part of "用户用什么方法解决", or a fifth question?
4. **如何用** — Is "不考虑如何用" (U6) the same question as "用户用什么方法解决" (U3), or a part of the scenario?
5. **Requirement** — In your example the requirement is a written issue in another repository (U7); in U3 the team talks with the user. Will the team analyse written requirements (issues) as well as conversation? And is a requirement "done" when the four questions are answered and no 方案 was discussed before them?
6. **Issue** — Is an issue for you a record for resuming blocked work (U4), the place where requirements are raised (U7), or both?

Carried from round 1 (the reviewer's round-1 questions, none answered by U5–U7):

7. **User Experience** — You opened with "先讨论这个需求最终的用户体验是什么样子的" (U1). U6 says only that the experience is ignored today. What should happen, from start to finish, for the experience to be best?
8. **User** — Is the user only you (the person building the team), or also the people who will later bring requirements to the team?
9. **What problem is solved / Improvable Agent Team** — What does having no agent team cost you now? And does "可改进" mean the glossary's improvement cycle (diagnosis → team revision → verification), or simply editing the team definition by hand?
10. **Requirements Analysis Team** — Is the team itself the improvable agent team, or only the subject on which improvement is tried?
11. **Method** — "用户用什么方法解决": the user's current workaround, or the method the new solution should offer?
12. **Ontology** — "按照本体论问清楚": the glossary plus the four categories, or a richer ontology?
13. **Blocker, Issue, Resume** — Which blocker is "当前这个 blocker" (U4)? What must an issue record so the work can be resumed, and should "重新开始" continue from where the run stopped or start over?
