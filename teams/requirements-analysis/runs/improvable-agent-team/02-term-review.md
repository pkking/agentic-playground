from: ontologist | to: framer, interviewer | round: 4 | pass: 1

Input: `01-interview-notes.md` (U1–U13), `GLOSSARY.md` (Agent Team Improvement). Supersedes the round-3 term review.

Note on the input: the provenance defect of round 3 is fixed — U8–U13 now sit under "## Utterances", and the Corrections block says U9 answers an interviewer question about the four questions (nothing replaced). U8 is therefore anchored below for the first time; it still reads as a recap of U7 ("这是典型的xy问题"), so the interviewer should confirm once that it is the user's own words (question 10). U11's "按照上面4个问题的原来" is quoted as recorded; I read 原来 as a slip for 原则 and do not build on that reading.

What changed since round 3, in brief:

- U12 answers half of the standing 用户 question: the team does not need to know what kind of person the user is ("不需要知道是什么样的人", "不用看人下菜"). What stays open is only whether the person the team talks with is always the party whose requirement it is.
- U13 is the first utterance that says what the user holds at the end: a 需求分析文档 with four named parts. It answers the round-3 "what would a result you do want look like" question at the level of the artefact, not of the process.
- U13 introduces 功能, which sits between 需求 and 方案 and is not yet separated from either (new ambiguity, question 2).
- 任务 is used in two senses: the team's task (U12, glossary sense) and the task whose success the document must state (U13).
- U8 now supplies the cost of the XY case ("花了很多时间在研究如何配置loop和静态大页"), which the round-3 brief had to leave unverified.

## Term table

| term | category | anchors | status | proposed definition | question for user |
|---|---|---|---|---|---|
| agent team (Agent Team) | method | U2, U3, U10, U12 | defined | Glossary: a fixed roster of agents with distinct roles that complete a task class together. U12's "这个team" and its "任务" are this team and its task class. | U10 "团队应该意识到" — is 团队 this agent team, or today's 分析需求的人 (U11)? |
| 可改进的 agent team (Improvable Agent Team) | method | U3 | missing | An agent team whose team definition is revised through improvement cycles (this glossary). Here it is the trial requirement on which the new team is tried out. | Is the requirements analysis team itself the improvable team, or only the requirement it is tried on? |
| 需求分析 (Requirements Analysis) | method | U3, U5, U9, U11, U12, U13 | missing | Turning what a user says into a requirement: asking until the requirement is clear ("把需求问清楚", U12), clarifying business terms against the ontology, and answering the four questions, so that solutions are traced back to the problem they hide. Its result is a requirements analysis document (U13). | none |
| 需求分析团队 (Requirements Analysis Team) | method | U3, U12 | missing | The agent team to be built in this repository, whose task class is requirements analysis: it keeps a conversation with the user, clarifies business terms per the ontology, and answers the four questions. | none |
| 本体论 (Ontology) | method | U3 | missing | The lightweight ontology used to question a requirement in order: the four top-level categories (user, problem, method, experience) plus the glossary of business terms. | What does "按照本体论" cover for you — the four categories, the glossary, or both? |
| 业务术语 (Business Term) | method | U3 | missing | A noun or noun phrase the user uses that carries domain meaning; checked against the glossary as defined, conflict, missing, or ambiguous. | none |
| 四个问题 (Four Questions) | method | U3, U11 | missing | The four questions a requirements analysis must answer: who the user is, what problem they cannot solve, what method they use to solve it, and what makes the experience best. U11 makes them the principle the analysis is checked against: not following them is why the analysis fails. | see 方法; and see 用户 — does "用户是谁" ask which party has the problem, not what kind of person they are? |
| 需求 (Requirement) | problem | U3, U5, U9, U10, U12, U13 | missing | A description of something the user cannot accomplish ("我无法完成xx") together with the experience they want once it is solved, stated without prescribing how. How it is met belongs to the requirement carrier. U12: what the analysis has to make clear. | none |
| 用户问题 / 用户需要什么 / 核心问题 | problem | U3, U9, U10, U11 | ambiguous | All three name the requirement itself (U9, U10, U11 "分析用户需要什么", U8 "用户的核心问题"); 用户问题 also reads as "a question the user asks". Canonical: 需求 (Requirement). | OK to keep only 需求 and drop 用户问题 as a term? |
| 方案 (Solution) | method | U6, U8, U10 | missing | A specific way of meeting a requirement; the "how", owned by the requirement carrier. When the user offers one (U9: loop 盘; U8: "这两个方案"), it is a lead to the requirement behind it, not the requirement. | Is 功能 (U13) a separate level from 方案, or the same thing? (question 2) |
| 实现 | method | U6, U10, U13 | ambiguous | Noun for the how in U6 ("陷入实现中"); plain verb "realise" in U13 ("通过什么样的功能实现他的需求"). Canonical: 方案 (Solution) for the noun; no term for the verb. | none — unless 实现 as a noun means something other than 方案 to you |
| 功能 (Function) | method | U13 | ambiguous | U13: the analysis document tells the user "通过什么样的功能实现他的需求". Proposal: 功能 is the capability that meets a requirement — a "what" answer, less specific than a 方案 (a mechanism such as loop 盘) and more specific than the 需求. Pending: U9 puts "可写的大空间存储" inside the requirement, U13 puts 功能 outside it. | Is 功能 distinct from 方案 (U8, U10) and from 需求 (U9)? Who decides the 功能 — the analysis, or the requirement carrier? |
| 方法 | method | U3 | ambiguous | U3's third question says the user's method matters; U10 says the user need not think about how. Proposal unchanged: 方法 = the user's own way of solving or using the result, distinct from 方案 = the carrier's how. | Is that the meaning of "用户用什么方法解决"? Or should the third question be reworded? |
| XY 问题 (XY Problem) | problem | U6, U8, U9, U11 | missing | A requirements-analysis failure in which the user states a solution already chosen instead of the problem behind it, so the analysis pursues the solution and misses the real requirement. Cost in the example: time spent studying the wrong solution (U8). The analysis must recognise it (U11). | none |
| 场景 / 场景描述 (Scenario) | problem | U6, U7, U13 | missing | The concrete situation in which the user meets the problem and will use whatever meets it. A requirement is incomplete without one (U6, U7); the analysis document must describe it explicitly (U13 "明确的场景描述"). | none |
| 目标 | problem | U7 | ambiguous | Sits between 需求 (what the user cannot accomplish) and 用户收益 (why it matters). Not used again in U8–U13. | Is 目标 the same as 需求, the same as 用户收益, or a third thing? |
| 用户收益 (User Benefit) | experience | U6 | missing | What the user gains when a requirement is met; the reason the problem is worth solving. | see 目标 |
| 用户体验 / 体验最佳 (User Experience) | experience | U1, U3, U6, U10, U13 | missing | What it is like for the user once the requirement is met: how they go about using the result and how good that is. For this requirement, the end state the user has named so far is holding a requirements analysis document with four parts (U13). | Is the experience only the document, or is the conversation with the team (U3) part of it? |
| 如何用 | experience | U6 | ambiguous | Listed next to 体验 in U6 as if separate. Canonical: fold into 用户体验. | Is "如何用" a separate question from "体验怎么样"? |
| 用户 | user | U3, U6, U9, U10, U12, U13 | ambiguous | Narrowed by U12. Proposal: 用户 = the party whose requirement is analysed. The analysis establishes which party that is (U3 "用户是谁") but not what kind of person they are (U12 "不需要知道是什么样的人"). Still two senses in U3: that party, and the person the team "与用户持续交流" with. | Is the person the team talks with always the party whose requirement it is? If not, what is the first one called? |
| 看人下菜 | user | U12 | missing | Adjusting the analysis to what kind of person the user is. U12 rules it out. Proposed: no glossary entry of its own; recorded as a note under 用户. | none |
| 需求承接方 (Requirement Carrier) | user | U10 | missing | The party that receives a requirement and decides how to meet it. | Does the requirement carrier receive the 需求分析文档 (U13), or is the document for the user only ("告诉用户")? |
| 分析需求的人 | method | U11 | missing | The person who carries out requirements analysis today and, in the user's account, fails to follow the four questions and to recognise an XY problem. The requirements analysis team is to do this work instead. | Is this the 团队 of U10? Is it you, or other people? |
| 需求分析文档 (Requirements Analysis Document) | method | U13 | missing | The document a requirements analysis gives the user, stating: the functionality that can meet the requirement, an explicit scenario description, the task success criteria, and the system specification. It is the outcome of a team run; it is not the run record. | Where does it live (repository file, issue, other) and in what format? |
| 任务成功的标志 (Task Success Criterion) | problem | U13 | missing | A condition, stated in the requirements analysis document, by which the user recognises that their task in the scenario has succeeded. *unverified*: whose task, and who checks it. | Whose task — the user's task in the scenario? Who checks the criteria are met? |
| 系统规格 (System Specification) | method | U13 | missing, *unverified* | The part of the requirements analysis document that specifies the system needed to deliver the functionality. *unverified*: U13 names it only; nothing is said about its content, and it is not the team definition of the agent team. | What does 系统规格 contain, and is the team expected to write it? |
| 任务 | shared | U12, U13 | ambiguous | Two senses: the team's task (U12 "这个team的任务", the glossary's task class) and the task whose success the document states (U13). Canonical: task = the team's task (glossary); for the second, 用户任务 (User Task) under the scenario. | see 任务成功的标志 |
| 实验 (Trial) | shared | U3 | missing | A run of the requirements analysis team on a real requirement (this repository's improvable-agent-team requirement) to see whether the result is what the user wants. Not an improvement-cycle experiment. | Confirm this reading of 实验. |
| blocker / issue / 重新开始 (Blocker) | shared | U4 | missing, *unverified* | An obstacle that stops a requirements analysis before it is finished, recorded so that the analysis can be taken up again. *unverified*: where it is recorded and whether "重新开始" means resume or start over. | Where should a blocker and the restart point be recorded, and does 重新开始 mean continue or begin again? |
| loop 盘, 静态大页/静态打页, kv cache, pod, 可写入区域, 连续内存, example | shared | U7, U8, U9 | missing | Terms of the example requirement (vllm-ascend pooling), not of this requirement. Proposed: do not add to the glossary. | none |

Category change since round 3: 需求分析 moves from problem to method — it is the activity whose result the user is dissatisfied with (U5), not the pain itself.

Related glossary terms the user did not name but that the utterances bear on:

- **Team Run / Run Record** (U3 "持续交流", U4 "重新开始", U13). Their glossary meanings stand. New distinction for the framer: the Requirements Analysis Document is the *outcome* handed to the user; the Run Record is the stored account of the run. Neither utterance says the two are the same.
- **Evaluation Suite** ("acceptance criteria") — U13's 任务成功的标志 must not be confused with the acceptance criteria of the evaluation suite: the first is about the user's task in the scenario, the second about the agent team's outcome.
- **Agent Team** ("task class") — see 任务 above; no conflict, but the brief should not use bare "task" for both.

## Glossary delta

Supersedes the round-3 delta. None of these entries is in `GLOSSARY.md`; every entry waits for the user's confirmation.

**Requirement** (需求):
A description of something the user cannot accomplish ("我无法完成xx") together with the experience they want once it is solved, stated without prescribing how. How it is met belongs to the requirement carrier. Clarifying it is the purpose of a requirements analysis.
_Avoid_: 用户问题, 用户需要什么, 核心问题, 方案 (when it describes a how)

**Function** (功能) — *pending: separation from Solution and Requirement*:
The capability that meets a requirement, as told to the user in the requirements analysis document. Less specific than a solution.
_Avoid_: 特性, feature

**Solution** (方案):
A specific way of meeting a requirement; the "how", owned by the requirement carrier. A solution offered by the user is a lead to the requirement behind it, not the requirement itself.
_Avoid_: 实现 (as a noun), 需求 (when it describes a how)

**Requirement Carrier** (需求承接方):
The party that receives a requirement and decides how to meet it.
_Avoid_: 实现方, 开发方

**Scenario** (场景):
The concrete situation in which the user meets the problem and will use whatever meets it. A requirement is incomplete without one; the requirements analysis document describes it explicitly (场景描述).
_Avoid_: 用例, use case

**User Task** (用户任务) — *pending: whose task U13 means*:
What the user is trying to do in the scenario. Its success criteria are stated in the requirements analysis document.
_Avoid_: task (unqualified — reserved for the agent team's task)

**Task Success Criterion** (任务成功的标志):
A condition, stated in the requirements analysis document, by which the user recognises that their task in the scenario has succeeded. Not an acceptance criterion of the evaluation suite.
_Avoid_: 验收标准, acceptance criteria

**User Benefit** (用户收益):
What the user gains when a requirement is met; the reason the problem is worth solving.
_Avoid_: 用户价值

**User Experience** (用户体验):
What it is like for the user once a requirement is met: how they go about using the result and how good that is. "体验最佳" is the fourth question asked about it, not a separate term.
_Avoid_: 如何用 (as a separate term), 最佳体验

**XY Problem** (XY 问题):
A requirements-analysis failure in which the user states a solution they have already chosen instead of the problem behind it, so the analysis pursues the solution and misses the real requirement. It is caught by asking what the user cannot accomplish and in which scenario; recognising it is part of a requirements analysis.
_Avoid_: 需求偏差, 偏题

**Requirements Analysis** (需求分析):
The activity of turning what a user says into a requirement: asking until the requirement is clear, clarifying business terms against the ontology, and answering the four questions, so that solutions are traced back to the problem they hide. Its result is a requirements analysis document.
_Avoid_: 需求调研, 需求收集, 分析需求 (as a noun)

**Requirements Analysis Document** (需求分析文档):
The document a requirements analysis gives the user, stating the functionality that can meet the requirement, an explicit scenario description, the task success criteria, and the system specification.
_Avoid_: 需求文档, requirements document, PRD

**System Specification** (系统规格) — *unverified*:
The part of the requirements analysis document that specifies the system needed to deliver the functionality. Its content is not yet stated by the user.
_Avoid_: 系统设计, design doc

**Four Questions** (四个问题):
The four questions a requirements analysis must answer: who the user is, what problem they cannot solve, what method they use to solve it, and what makes the experience best. They are the principle against which an analysis is checked.
_Avoid_: 四要素, 4W

**Ontology** (本体论):
The lightweight ontology used to question a requirement in order: the four top-level categories (user, problem, method, experience) plus the glossary of business terms.
_Avoid_: 本体模型, taxonomy

**Business Term** (业务术语):
A noun or noun phrase the user uses that carries domain meaning, checked against the glossary as defined, conflict, missing, or ambiguous.
_Avoid_: 关键词, 实体

**Requirements Analysis Team** (需求分析团队):
The agent team to be built in this repository, whose task class is requirements analysis: it keeps a conversation with the user, clarifies business terms per the ontology, and answers the four questions.
_Avoid_: 需求 team, interviewer team

**Improvable Agent Team** (可改进的 Agent Team):
An agent team whose team definition is revised through improvement cycles as described in this glossary.
_Avoid_: 自改进团队, self-improving team

**Trial** (实验):
A run of the requirements analysis team on a real requirement, to see whether the result is what the user wants. Not an experiment inside an improvement cycle.
_Avoid_: experiment (reserve for improvement-cycle experiments)

**Blocker** (blocker) — *unverified*:
An obstacle that stops a requirements analysis before it is finished, recorded together with the point from which the analysis can be taken up again.
_Avoid_: 障碍, obstacle

Not entered, waiting for the user: **User** (用户 — narrowed by U12, see question 1), **Method** (方法), 目标, 如何用 (folded into User Experience if the user agrees), 实现 (canonical: Solution), 任务 (canonical: the glossary's task; second sense proposed as User Task). 看人下菜 is recorded under User, not as an entry. Not added: the example-domain terms of U7–U9.

## Questions for the user

Ordered by what they unblock. Questions 1–4 settle the new terms of U12–U13; 5–7 are the round-3 questions that U8–U13 touched but did not close; 8–10 remain untouched.

1. **用户** — U12 says the team need not know "是什么样的人". So does "用户是谁" (U3) ask *which party* has the problem — a role, not a person's profile? And is the person the team talks with ("与用户持续交流") always that party, or can they differ?
2. **功能 vs 方案 vs 需求** — U13: the document tells the user "通过什么样的功能实现他的需求". Is 功能 a level of its own — a capability, less specific than a 方案 such as loop 盘 — or the same thing as 方案? And who decides it: the analysis, or the 需求承接方 (U10)?
3. **任务 / 任务成功的标志** — U13: whose task must the document state success criteria for — the user's task in the scenario? Is it the same "任务" as the team's task in U12? Who checks that the criteria are met?
4. **系统规格 / 需求分析文档** — What does 系统规格 contain, and is the analysis team expected to write it? Where should the 需求分析文档 live and in what format? Is the document the whole of "体验最佳" (U1), or is the conversation itself part of the experience?
5. **方法 / 四个问题** — U3's third question is "用户用什么方法解决", U10 says the user "不用立刻考虑怎么做". Is 方法 the user's own way of solving or using the result, distinct from 方案 — or should the third question be reworded?
6. **目标 / 用户收益 / 场景 / 如何用** — U7 asks for "目标和场景", U6 for "用户收益", "场景", "如何用", "体验". Are 目标 and 用户收益 the same thing? Are "如何用" and "体验怎么样" one question or two? U13 now gives 场景 a home in the document — is that where it belongs among the four questions?
7. **团队 / 分析需求的人** — U10 "团队应该意识到", U11 "分析需求的人": are these the same people, and are they you or others? Is the requirements analysis team itself the "可改进的 agent team" (U3), or only the requirement it is tried on ("来实验")?
8. **Blocker / 重新开始** (U4) — Which blocker do you mean? Where should it and the restart point be recorded, and does "重新开始" mean continue from there or start over?
9. **Who the user of this requirement is, and the cost** — U8 gives the cost of the XY case ("花了很多时间"). What does having no agent team (U2) and getting an analysis that is "不是我想要的" (U5) cost *you* — what can you not do now? And is 实验 (U3) a trial of the new team on this repository's own requirement?
10. **For the interviewer** — Please confirm U8 is the user's own words (it reads as a recap of U7), and whether U13's four parts of the document are a complete list or the first ones that came to mind.
