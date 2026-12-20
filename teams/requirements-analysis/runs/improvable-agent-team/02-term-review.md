from: ontologist | to: framer, interviewer | round: 6 | pass: 1 | topic: improvable-agent-team

Input: `01-interview-notes.md` (U1–U15). Glossary checked: `GLOSSARY.md` (Agent Team Improvement).

Categories: `user` · `problem` · `method` · `experience` · `shared`.

## Term table

| term | anchors | status | category | proposed definition | question for user |
|---|---|---|---|---|---|
| agent team | U2, U3 | defined | method | Glossary **Agent Team** applies (fixed roster of role-distinct agents completing a task class). The task class here is 需求分析. | — |
| 需求分析 agent team (需求分析 team, 团队) | U3, U10, U11, U15 | missing | method | **Requirements Analysis Agent Team**: the agent team to be built in this repository, whose task class is requirements analysis: it keeps talking with the requester, clarifies business terms against the ontology, and answers the four questions. | — |
| 可改进的 agent team | U3 (topic) | missing | shared | **Improvable Agent Team**: an agent team whose team definition is revised through improvement cycles that diagnose its run records. Per U14 Q-B this is the requirements analysis agent team itself, experimenting on its own runs. | Q1 |
| 需求分析 | U3, U5, U9, U11, U13, U15 | missing | method | **Requirements Analysis**: the activity of drawing out the requester's real problem, goal, way of working and desired experience, and recording them as scenario, functions, success criteria and system rules — explicitly separating the requirement from any proposed solution. | — |
| 本体论 | U3 | missing | method | **Ontology**: the team's lightweight vocabulary for a requirement: the repository glossary plus the four top-level categories user / problem / method / experience. Mapping of the four categories onto the four questions is inferred, not stated. `unverified` | Q2 |
| 业务术语 | U3 | missing | method | **Business Term**: a noun or noun phrase a requester uses that carries domain meaning; each one is checked against the glossary and placed under one of the four categories. | — |
| 4个问题 (四个问题) | U3, U11 | missing | method | **Four Questions**: the questions the team must answer for every requirement — who the user is, what problem is solved, by what method the user solves it, and what makes the best experience. | — (but see Q3, Q4) |
| 用户 | U1, U3, U6, U7, U8, U9, U10, U12, U13, U15 | ambiguous | user | Used for (a) the person whose requirement is analysed and whose problem must be found, (b) the reader of the analysis document ("告诉用户…", U13), and (c) the user of this requirement, i.e. the developer in U1–U3. Proposed canonical: **Requester (需求提出人)** for (a)/(b) inside an analysis; **用户** reserved for the user of the analysis team. | Q5 |
| 需求提出人 | U15 | ambiguous | user | Same person as sense (a) of 用户; see row above. | Q5 |
| 用户是谁 | U3, U12 | ambiguous | user | One of the four questions. U12 rules out profiling the person ("不用看人下菜"). Proposed canonical: **User Role (用户是谁)** — which actor the requirement serves and who acts in the scenario, not a persona. | Q4 |
| 需求 | U5, U6, U7, U9, U10, U13, U15 | missing | problem | **Requirement**: a description from the user's point of view — a scenario of the user's actions and the result they achieve (user-story style, U15) — or, as first voiced, "I cannot accomplish X" (U10). It states the problem and the experience wanted; it never states how to implement. | Q6 |
| 用户问题 / 用户的核心问题 / 真实的需求 | U3, U8, U9, U10 | ambiguous | problem | Three phrases for one thing. Canonical: **User Problem (用户问题)** — the real problem X behind what the requester asks for; the team's job is to help the requester discover it. Avoid: 核心问题, 真实的需求. | — |
| xy问题 | U6, U8, U11 | missing | problem | **X-Y Problem**: the requester asks for a solution Y (e.g. loop device, static huge pages) that they believe solves their problem, while their actual problem X (e.g. a writable large area and guaranteed contiguous memory per pod) is different. The team must recognise it and return to X. | — |
| 方案 | U7, U8, U10, U14 | missing | method | **Solution (方案)**: the specific technical means ("怎么做") chosen by the solution owner; what requesters often submit instead of a requirement. It is not written in the analysis document. | — |
| 需求承接方 | U10, U14 | missing | method | **Solution Owner (需求承接方)**: the party that takes over a clarified requirement and decides how to implement it. | — |
| 用户用什么方法解决 / 用户的方法 | U3, U10, U15 | ambiguous | method | U3 lists it as one of the four questions, but U10 says the user should not consider "怎么做". Proposed canonical: **User Method (用户的方法)** — the user's own actions and way of working in the scenario (U15 "用户的一系列动作"), distinct from the technical 方案. Avoid: 解决方案 for this sense. | Q3 |
| 目标 / 用户收益 / 业务目的 / why | U6, U7, U10, U15 | ambiguous | problem | Four phrases for the outcome the user wants. Canonical: **User Goal (目标)** — the benefit the user obtains once the problem is solved. Avoid: 用户收益, 业务目的. The parenthetical "(也就是why和what)" in U10 is not mapped. | Q7 |
| 用户体验 / 体验最佳 / 最好的体验 | U1, U3, U10 | missing | experience | **User Experience (用户体验)**: what the user perceives once the problem is solved; "怎么做到体验最佳" is the fourth question. | — |
| 需求分析的文档 / 需求分析文档 | U13, U14 | missing | experience | **Requirements Analysis Document**: the team's deliverable, telling the user through which functions the requirement can be met, with explicit scenario descriptions, task success criteria and system specifications; it contains no 方案. | — |
| 场景描述 / 场景 | U6, U7, U13, U15 | ambiguous | experience | U15 defines a requirement *as* a scenario description; U13 lists 场景描述 as a part of the document. Proposed: **Scenario Description (场景描述)** is the written form of a requirement in the document. | Q6 |
| 任务成功的标志 | U13 | missing | experience | **Task Success Criterion (任务成功的标志)**: the observable condition under which the user's actions in the scenario count as having achieved the goal. "任务" here is the user's task, not the team's task. | Q8 |
| 功能 | U13, U14, U15 | missing | method | **Function (功能)**: a black-box description from the system's side — what the system provides, with what input, producing what output that lets the user reach their goal. Written by the analysis team at capability level. | — |
| 系统规则 | U15 | missing | experience | **System Rule (系统规则)**: the non-functional description of a function — performance, concurrency, security — stated from the user's side; not usually volunteered by the user, but must be aligned with the user. | — |
| 系统规格 | U13 | ambiguous | experience | U13 lists 系统规格 as a document part; U15 splits the system-side description into 功能 and 系统规则. Proposed: **System Specification (系统规格)** = the document section holding functions and their system rules. | Q9 |
| grill-me | U15 | missing | method | **Grill-me**: the interviewing style the team's exchange with the requester should follow — pressing the requester to answer rather than answering for them. | Q10 |
| user story | U15 | missing | method | **User Story**: the industry format the scenario description may follow. | — |
| blocker | U4 | missing | shared | **Blocker**: an obstacle that stops a requirements analysis before it completes, which must be recorded so the work can be restarted later. | Q11 |
| issue | U4 | missing | shared | **Issue**: the repository's tracked record where a blocker and the restart instructions may live. | Q11 |

Not extracted as terms of this requirement: loop 盘, 静态大页, kv cache, pod, 连续内存, 可写区域 (U7, U8) — they are example vocabulary from the quoted issue opensourceways/backlog#3337, used only to illustrate an X-Y problem.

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

**Blocker**:
An obstacle that stops a requirements analysis before it completes; it is recorded together with how to restart the work.
_Avoid_: impediment, 阻塞项

**Issue**:
The repository's tracked record where a blocker and its restart instructions may be kept.
_Avoid_: ticket

## Questions for the user

- Q1. 可改进的 agent team: does "可改进" mean the team definition is revised through the glossary's Improvement Cycle on the basis of its run records, with the requirements analysis team itself as the experimental subject (as the interviewer summarised in U14 Q-B)?
- Q2. 本体论: is it exactly "GLOSSARY.md plus the four categories user / problem / method / experience", and do the four questions map one-to-one onto those four categories?
- Q3. "用户用什么方法解决" (U3) vs. "不用立刻考虑怎么做" (U10): is the user's method the user's own actions in the scenario (U15), while the technical 方案 is left to the 需求承接方?
- Q4. 用户是谁 (U3) vs. "不需要知道是什么样的人" (U12): does the first question ask only which actor the requirement serves, not a persona?
- Q5. 用户 vs. 需求提出人: is the person the team questions the 需求提出人, and is the 用户 of this requirement you (the developer using the analysis team)? Or are they the same person?
- Q6. 需求: is "我无法完成xx" (U10) how a requirement is first voiced, and the 场景描述 (U15) how it is written in the document — one requirement at two stages?
- Q7. 目标 / 用户收益 / 业务目的: one concept? And in "(也就是why和what)" (U10), which is why and which is what?
- Q8. 任务成功的标志: the task is the user's actions in the scenario, not the analysis team's run — correct?
- Q9. 系统规格 (U13): is it the document section that contains the 功能 and 系统规则 (U15), or something separate?
- Q10. grill-me (U15): should the team use this repository's `grilling` skill, or only follow its questioning style?
- Q11. blocker / issue (U4): should a blocked analysis and its restart instructions be kept in an issue, in the team's run record, or both?
