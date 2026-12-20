# Glossary delta — improvable-agent-team

Status: proposed, pending user confirmation (round 6, Ontologist pass 1).
Source: `teams/requirements-analysis/runs/improvable-agent-team/02-term-review.md` (round 6).
Supersedes the round-5 delta for this topic. None of these entries has been merged into `GLOSSARY.md`. Only **Agent Team** (already in `GLOSSARY.md`) is used as defined; **Team Run**, **Run Record**, **Improvement Cycle**, **Diagnosis Report**, **Team Definition**, **Evaluation Suite**, **Change Scope** and **Budget** are cited in their glossary sense and are not changed. Entries marked `unverified` have no supporting user utterance for part of their definition. Every entry waits for the user's confirmation.

Provenance notes:
- Several entries rest on U14 ("按建议来"), the user's assent to two Interviewer proposals recorded in the notes only as paraphrase — Q-A (功能 is capability-level and written by the analysis team; 方案 is the 需求承接方's and is not in the document) and Q-B (the requirements analysis team is itself the improvable agent team). Their anchors are written `U14 (Q-A)` or `U14 (Q-B)`. Q-A now also has the user's own words in U15; Q-B still rests on the paraphrase.
- The Ontologist's term table marks 用户, 需求提出人, 用户是谁, 用户用什么方法解决, 目标, 场景描述 and 系统规格 as `ambiguous`. For each, a canonical term is proposed below (Requester / User, User Role, User Method, User Goal, Scenario Description, System Specification); the canonical term is what the brief uses, marked *(pending confirmation)*.

## Changes since the round-5 delta

Entries marked ▲ changed since round 5; ✚ is new in round 6; ▼ was in round 5 and is dropped.

| round 5 | round 6 | reason |
|---|---|---|
| Requirements Analysis Team | **Requirements Analysis Agent Team** ▲ (canonical; 需求分析 team, 团队, 分析团队 to be avoided) | U15: the exchange style with the requester is part of what the team does. |
| Requirement Carrier | **Solution Owner** ▲ (需求承接方, the user's own word) | Same concept, user's term preferred over the round-5 coinage. |
| User Benefit | **User Goal** ▲ (目标) | U6 用户收益, U7 目标, U15 业务目的 read as one concept; 用户收益 and 业务目的 to be avoided. Q7 to the user. |
| Scenario | **Scenario Description** ▲ (场景描述) | U15 defines the requirement *as* a scenario description; U13 lists 场景描述 as a document part. Q6 to the user. |
| — | **System Rule** ✚ (系统规则) | U15: the non-functional, user-side description of a function. |
| — | **Requester** ✚ (需求提出人), **User** ✚ (用户) | U15 uses 需求提出人 for the person questioned; 用户 kept for the analysis team's user. Q5 to the user. |
| — | **User Role** ✚ (用户是谁) | Reconciliation of U3 (first question) and U12 (no profiling). Q4 to the user. `unverified` |
| — | **User Method** ✚ (用户的方法) | Reconciliation of U3 (third question), U10 (no "怎么做" yet) and U15 (用户的一系列动作). Q3 to the user. `unverified` |
| — | **User Problem** ✚ (用户问题) | Canonical for 用户问题 / 用户的核心问题 / 真实的需求 (U3, U8, U9, U10). |
| — | **Grill-me** ✚, **User Story** ✚ | U15. |
| — | **Blocker** ✚, **Issue** ✚ | U4 (asked, not stated). Q11 to the user. |
| Trial | ▼ | U3's 实验 is not extracted as a term this round; the brief keeps it under Unverified in *What method*. |
| User Task | ▼ | U15 supplies the user's actions in the scenario; 任务成功的标志 stays, but no separate User Task entry is proposed. Q8 to the user. |
| Four Questions, Ontology, Business Term, Requirement, X-Y Problem, Solution, Function, Requirements Analysis, Requirements Analysis Document, Task Success Criterion, User Experience, Improvable Agent Team | unchanged in substance; definitions re-worded to the user's U15 vocabulary | — |
| System Specification | unchanged, still `unverified` | Re-defined as "the document section holding functions and their system rules" (U13 + U15). Q9 to the user. |

## Glossary delta

**Requirements Analysis Agent Team** (需求分析 agent team):
The agent team built in this repository whose task class is requirements analysis: it keeps an exchange with the requester, clarifies business terms against the ontology, and answers the four questions before writing the requirements analysis document.
_Avoid_: 需求分析 team, 分析团队

**Improvable Agent Team** (可改进的 agent team):
An agent team whose team definition is revised through improvement cycles that diagnose its run records and verify candidates. In this requirement the requirements analysis agent team is itself the improvable agent team. `unverified` (second sentence rests on the interviewer's Q-B paraphrase in U14, answered "按建议来")
_Avoid_: self-improving team, auto-optimised team

**Requirements Analysis** (需求分析):
The activity of drawing out a requester's real problem, goal, way of working and desired experience, separating them from any proposed solution, and recording them as scenario descriptions, functions, task success criteria and system rules.
_Avoid_: 需求调研, requirement elicitation (use for the interview step only)

**Ontology** (本体论):
The lightweight vocabulary the team checks a requirement against: the repository glossary plus the four top-level categories user, problem, method and experience. `unverified` (U3 names it; the mapping to the four categories is inferred)
_Avoid_: 知识图谱, taxonomy

**Business Term** (业务术语):
A noun or noun phrase a requester uses that carries domain meaning. Each business term is looked up in the glossary and placed under one of the four categories.
_Avoid_: keyword, entity

**Four Questions** (4个问题):
The questions the team answers for every requirement: who the user is, what problem is solved, by what method the user solves it, and what makes the experience best.
_Avoid_: 4 questions checklist

**Requester** (需求提出人):
The person who raises a requirement and whom the team questions; the one whose user problem, user goal, user method and user experience are described.
_Avoid_: 客户, user (when meaning the person questioned)

**User Role** (用户是谁):
The first of the four questions: which actor the requirement serves and who performs the actions in the scenario. It is not a profile of the person. `unverified` (reconciliation of U3 and U12)
_Avoid_: persona, 用户画像

**User** (用户):
The user of the requirements analysis agent team and reader of its document. Inside an analysis, the person questioned is the Requester.
_Avoid_: requester (for this sense)

**Requirement** (需求):
A description from the user's point of view: a scenario of the user's actions and the result they achieve, first voiced as "I cannot accomplish X". It states the problem and the wanted experience, never the implementation.
_Avoid_: 方案 (when used for the requirement), feature request

**User Problem** (用户问题):
The real problem behind what the requester asks for; the team helps the requester discover it.
_Avoid_: 用户的核心问题, 真实的需求

**User Goal** (目标):
The benefit the user obtains once the user problem is solved.
_Avoid_: 用户收益, 业务目的

**X-Y Problem** (xy问题):
A requester asks for a solution Y that they believe solves their problem while the actual problem X is different; the analysis must recognise this and return to X.
_Avoid_: 需求偏移, misunderstanding

**Solution** (方案):
The specific technical means ("怎么做") of implementing a requirement, chosen by the solution owner. It is what requesters often submit in place of a requirement and is not written in the analysis document.
_Avoid_: 技术方案 (when meaning the requirement), approach

**Solution Owner** (需求承接方):
The party that takes over a clarified requirement and decides how to implement it.
_Avoid_: 开发方, implementer

**User Method** (用户的方法):
The user's own actions and way of working inside the scenario. It is the third of the four questions and is not a solution. `unverified` (reconciliation of U3, U10, U15)
_Avoid_: 解决方案, how (when meaning the user's actions)

**User Experience** (用户体验):
What the user perceives once the problem is solved; "怎么做到体验最佳" is the fourth of the four questions.
_Avoid_: 感受, UX (in the document)

**Requirements Analysis Document** (需求分析文档):
The team's deliverable: scenario descriptions, the functions that meet the requirement, task success criteria and system specifications, with no solution in it.
_Avoid_: 需求文档, PRD

**Scenario Description** (场景描述):
The written form of a requirement in the document: the user's series of actions and the result achieved, from the user's point of view.
_Avoid_: use case (unless the user-story form is meant), case

**Task Success Criterion** (任务成功的标志):
The observable condition under which the user's actions in a scenario count as having achieved the user goal.
_Avoid_: acceptance criterion (reserved for the evaluation suite), 验收标准

**Function** (功能):
A black-box description from the system's side: what the system provides, with which input, producing which output that lets the user reach the user goal. Written at capability level by the analysis team.
_Avoid_: feature, 功能点

**System Rule** (系统规则):
The non-functional description of a function — performance, concurrency, security and the like — stated from the user's side and aligned with the user.
_Avoid_: non-functional requirement, 约束

**System Specification** (系统规格):
The document section that holds the functions and their system rules. `unverified` (reconciliation of U13 and U15)
_Avoid_: spec, 技术规格

**Grill-me** (grill-me):
The exchange style between team and requester: press the requester to answer the questions rather than answering for them.
_Avoid_: interview (use for the meeting, not the style)

**User Story** (user story):
The industry format a scenario description may follow.
_Avoid_: story

**Blocker** (blocker):
An obstacle that stops a requirements analysis before it completes; it is recorded together with how to restart the work.
_Avoid_: impediment, 阻塞项

**Issue** (issue):
The repository's tracked record where a blocker and its restart instructions may be kept.
_Avoid_: ticket

## Not entered

The example vocabulary of the quoted issue opensourceways/backlog#3337 (loop 盘, 静态大页 / 静态打页, kv cache, pod, 连续内存, 可写区域, example) belongs to the analysed requirement, not to this one, and is not entered. 用户收益, 业务目的, 用户的核心问题, 真实的需求 are recorded only as _Avoid_ forms of User Goal and User Problem. 看人下菜 (U12) is recorded under User Role, not as an entry.
