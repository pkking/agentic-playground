from: ontologist | to: framer, interviewer | round: 1 | pass: 1
topic: improvable-agent-team

## Term review

| term | anchors | status | proposed definition | question for user |
|---|---|---|---|---|
| Agent Team (agent team) | U2, U3 | defined | (glossary) A fixed roster of agents with distinct roles that complete a task class together. | — |
| Improvable Agent Team (可改进的agent team) | U3 | missing | An agent team whose team definition can be revised through improvement cycles, each cycle measured against an evaluation suite and a baseline. *unverified: the mechanism (cycle, suite, baseline) comes from the glossary, not from an utterance.* | Does "可改进" mean improved through the glossary's improvement cycle (diagnosis → team revision → verification), or something lighter, e.g. just editing the team definition by hand? |
| Requirements Analysis Team (分析用户需求的agent team) | U3 | missing | The agent team to be built in this repository: it converses with the user about a requirement, clarifies business terms, and answers the four questions. | Is this team itself the improvable agent team (i.e. it improves itself / is improved by the repo), or only the subject on which improvement is experimented? |
| Requirement (需求 / 用户需求) | U1, U3 | ambiguous | canonical: **Requirement**. The thing a user brings to the requirements analysis team: a want or need that is clarified by answering the four questions. *unverified: the user never says what a finished requirement looks like.* | Should we say "需求" or "用户需求" for the thing being analyzed? And when is a requirement "done" — when all four questions have answers? |
| Ontology (本体论) | U3 | missing | The team's shared vocabulary for a requirement: the repository glossary (`GLOSSARY.md`) plus the four top-level categories user, problem, method, experience. *unverified: taken from `roles/ontologist.md`, the user only names it.* | When you say "按照本体论问清楚", do you mean the glossary plus the four categories, or a fuller ontology (relations between terms, hierarchy)? |
| Business Term (业务术语) | U3 | missing | A noun or noun phrase carrying domain meaning that the user uses when describing a requirement; each is recorded in the glossary with a definition and an avoid list. | — |
| User (用户) | U3 | missing | The person or role on whose behalf the problem is solved; the answer to "用户是谁". | — |
| User Problem (用户问题) | U3 | missing | The problem the user wants solved; the answer to "解决什么问题". | — |
| Method (方法) | U3 | missing | The way the user solves or wants to solve the problem; the answer to "用户用什么方法解决". | Does "用户用什么方法解决" mean the user's current workaround, or the method the new solution should offer? |
| User Experience (用户体验 / 体验) | U1, U3 | ambiguous | canonical: **User Experience**. What the user goes through when applying the method to the problem; the target the requirement must describe, captured by the question "怎么做到体验最佳". | — |
| Blocker | U4 | missing | An obstacle that stops a requirements analysis run from proceeding, recorded as an issue so the work can be resumed later. *unverified: only the question in U4 supports it.* | Which kinds of things count as a blocker (missing glossary entry, unanswered question, failed run)? |
| Issue | U4 | missing | A tracked record in the repository's issue tracker that captures a blocker or open question and how to resume the work. *unverified.* | Which issue tracker, and what must an issue contain so that work can be restarted from it? |
| Resume (重新开始) | U4 | missing | Picking a requirements analysis run back up after a blocker, starting from the recorded issue. *unverified.* | Should "重新开始" continue from where the run stopped, or start the analysis over from scratch? |

Notes:
- No `conflict` found. "Agent team" is used consistently with the glossary.
- "实验" (U3) is used as "try out / pilot"; the glossary uses *experiment* only inside *Verified Finding*. Not treated as a term, but the framer should avoid "experiment" for the pilot.
- Categories: User → user; User Problem → problem; Method → method; User Experience → experience; Requirement, Business Term, Ontology → shared; Agent Team, Improvable Agent Team, Requirements Analysis Team → method (the solution side); Blocker, Issue, Resume → shared (process).

## Glossary delta

**Improvable Agent Team**:
An agent team whose team definition can be revised through improvement cycles, each measured against an evaluation suite and a baseline.
_Avoid_: self-improving team, adaptive team
_unverified_

**Requirements Analysis Team**:
The agent team that converses with a user to clarify a requirement: it resolves business terms through the ontology and answers the four questions user, problem, method, experience.
_Avoid_: intake team, interview agent

**Requirement**:
What a user brings to the requirements analysis team: a want or need, clarified until the four questions are answered.
_Avoid_: user requirement, request, feature

**Ontology**:
The shared vocabulary used to clarify a requirement: the repository glossary plus the four top-level categories user, problem, method, experience.
_Avoid_: domain model, taxonomy
_unverified_

**Business Term**:
A noun or noun phrase carrying domain meaning that the user uses; each is recorded in the glossary with a definition and an avoid list.
_Avoid_: keyword, concept, entity

**User**:
The person or role on whose behalf a problem is solved; the answer to "who is the user".
_Avoid_: persona, stakeholder, customer

**User Problem**:
The problem the user wants solved; the answer to "what problem is being solved".
_Avoid_: pain point, need, use case

**Method**:
The way the user solves, or wants to solve, the user problem; the answer to "what method does the user use".
_Avoid_: solution, approach, workflow

**User Experience**:
What the user goes through when applying the method to the user problem; the target described by "how is the experience at its best".
_Avoid_: experience, UX, best experience, 体验最佳

**Blocker**:
An obstacle that stops a requirements analysis run from proceeding, recorded as an issue so the work can be resumed later.
_Avoid_: obstacle, failure, stuck state
_unverified_

**Issue**:
A tracked record in the repository's issue tracker that captures a blocker or open question and how to resume the work.
_Avoid_: ticket, bug, note
_unverified_

**Resume**:
Picking a requirements analysis run back up after a blocker, starting from the recorded issue.
_Avoid_: restart, rerun, reopen
_unverified_

## Questions for the user

1. Does "可改进的 agent team" mean improvement through the glossary's improvement cycle (diagnosis report → team revision → verification report → verdict), or a lighter mechanism?
2. Is the requirements analysis team itself the improvable agent team, or only the subject of the improvement experiment?
3. "用户用什么方法解决" — the user's current method, or the method the solution should provide?
4. "按照本体论" — is that the glossary plus the four categories, or a richer ontology?
5. "重新开始" — continue from where the run stopped, or start the analysis over?
6. What must an issue record so that a blocked run can be resumed, and which kinds of things count as a blocker?
