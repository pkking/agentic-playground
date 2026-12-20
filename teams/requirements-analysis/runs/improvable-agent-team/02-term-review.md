from: ontologist | to: framer, interviewer | round: 5 | pass: 1

Input: `01-interview-notes.md` (U1–U14), `GLOSSARY.md` (Agent Team Improvement). Supersedes the round-4 term review.

Notes on the input:

- The header of `01-interview-notes.md` reads `round: 1`. It should read `round: 5`; nothing else in the file suggests a restart (U1–U13 and the Corrections entry are those of round 4). Treated here as round 5; the interviewer should correct the header.
- U14 ("按建议来") is an assent, not a statement of the user's own. Its content is the interviewer's two proposals (Q-A on 功能 / 方案, Q-B on the team being the improvable team), which the notes record only as paraphrase. Every definition below that rests on U14 is anchored `U14 (Q-A)` or `U14 (Q-B)` and must be read with that paraphrase. The framer should mark such statements as "accepted on the interviewer's suggestion", and the interviewer should record the exact wording of Q-A and Q-B (question 10).
- U9's answering question is still not recorded; U8's provenance is still unconfirmed (carried over, question 10).

What changed since round 4, in brief:

- **功能 is separated from 方案** (Q-A, U14): 功能 is a capability-level description written by the analysis team and it does appear in the 需求分析文档; 方案 is the specific technical means, decided by the 需求承接方, and does not appear in the document. 功能 moves from `ambiguous` to `missing` with a supported definition. What Q-A does not settle is the boundary between 功能 and 需求, because U9 puts capability-like statements ("可写的大空间存储", "连续内存") *inside* the requirement (question 1).
- **The requirements analysis team is itself the improvable agent team** (Q-B, U14): the improvement loop experiments on it, and its run records are what the loop diagnoses and revises. This settles the round-4 question 2 (second half) and round-3's "trial of what" question. It also brings **Improvement Cycle**, **Team Run**, **Run Record**, **Diagnosis Report** and **Team Definition** into the requirement as glossary terms the user now relies on (all `defined`, none in conflict). Trial is redefined accordingly: the requirement being analysed (this repository's own) and the team doing the analysing are both under trial.
- **Nothing new on**: the party the team talks with vs the party whose requirement it is (用户), 方法 vs 方案, 目标 vs 用户收益, 如何用 vs 体验, whose task 任务成功的标志 means, the content of 系统规格, the process side of 用户体验, the referent of U5, the blocker of U4. These stay open with unchanged wording.
- A new tension to put to the user: the document contains a **系统规格** (U13) but must not contain a **方案** (U14 Q-A). The user needs to say how the two differ (question 1).

## Term table

| term | category | anchors | status | proposed definition | question for user |
|---|---|---|---|---|---|
| agent team (Agent Team) | method | U2, U3, U10, U12, U14 | defined | Glossary: a fixed roster of agents with distinct roles that complete a task class together. The team to be built here (U3) is one; by U14 (Q-B) it is the one the improvement loop works on. | U10 "团队应该意识到" — with Q-B, is 团队 the requirements analysis team, or today's 分析需求的人 (U11)? |
| 可改进的 agent team (Improvable Agent Team) | method | U3, U14 | missing | An agent team whose team definition is revised through improvement cycles as described in this glossary. In this requirement it is the requirements analysis team itself: the improvement loop runs its experiments on that team, and the team's run records are what a cycle diagnoses and revises (U14 Q-B). | Who uses the improvement loop on the team — you? And which parts of the team definition may a cycle revise (instructions, skills, tools, handoff rules)? |
| 需求分析 (Requirements Analysis) | method | U3, U5, U9, U11, U12, U13 | missing | Turning what a user says into a requirement: asking until the requirement is clear, clarifying business terms against the ontology, and answering the four questions, so that solutions are traced back to the problem they hide. Its result is a requirements analysis document. | none |
| 需求分析团队 (Requirements Analysis Team) | method | U3, U12, U14 | missing | The agent team to be built in this repository, whose task class is requirements analysis: it keeps a conversation with the user, clarifies business terms per the ontology, answers the four questions, and gives the user a requirements analysis document. It is the improvable agent team of this requirement (U14 Q-B). | none |
| 本体论 (Ontology) | method | U3 | missing | The lightweight ontology used to question a requirement in order: the four top-level categories (user, problem, method, experience) plus the glossary of business terms. | What does "按照本体论" cover — the four categories, the glossary, or both? |
| 业务术语 (Business Term) | method | U3 | missing | A noun or noun phrase the user uses that carries domain meaning; checked against the glossary as defined, conflict, missing, or ambiguous. | none |
| 四个问题 (Four Questions) | method | U3, U11 | missing | The four questions a requirements analysis must answer: who the user is, what problem they cannot solve, what method they use to solve it, and what makes the experience best. U11 makes them the principle the analysis is checked against. | see 方法 |
| 需求 (Requirement) | problem | U3, U5, U9, U10, U12, U13, U14 | missing | A description of something the user cannot accomplish ("我无法完成xx") together with the experience they want once it is solved, stated without prescribing how. How it is met belongs to the requirement carrier (U10): the analysis describes it at the level of 功能, the carrier decides the 方案 (U14 Q-A). | Where does the requirement end and the 功能 begin? U9 puts "可写的大空间存储" and "连续内存" inside the requirement; Q-A calls such capability-level statements 功能. (question 1) |
| 用户问题 / 用户需要什么 / 核心问题 | problem | U3, U9, U10, U11 | ambiguous | All three name the requirement itself; 用户问题 also reads as "a question the user asks". Canonical: 需求 (Requirement). | OK to keep only 需求 and drop 用户问题 as a term? |
| 方案 (Solution) | method | U6, U8, U10, U14 | missing | The specific technical means by which a requirement is met (for example loop 盘 or 静态大页); the "how", decided by the requirement carrier, and **not part of the requirements analysis document** (U14 Q-A). When the user offers one, it is a lead to the requirement behind it, not the requirement. | none |
| 实现 | method | U6, U10, U13 | ambiguous | Noun for the how in U6 ("陷入实现中"); plain verb in U13 ("通过什么样的功能实现他的需求"). Canonical: 方案 (Solution) for the noun; no term for the verb. | none |
| 功能 (Function) | method | U13, U14 | missing | The capability-level description of how a requirement can be met, written by the analysis team and stated in the requirements analysis document ("告诉用户可以通过什么样的功能实现他的需求"). Less specific than a 方案: it says what the system must be able to do, not by what means. *Pending*: the line between 功能 and 需求 (see 需求). | Is 功能 distinct from 需求 as well as from 方案 — i.e. may something the user calls part of their requirement (U9) be recorded as a 功能 instead? (question 1) |
| 方法 | method | U3 | ambiguous | U3's third question says the user's method matters; U10 says the user need not think about how. Proposal unchanged: 方法 = the user's own way of solving or using the result, distinct from 方案 = the carrier's how. | Is that the meaning of "用户用什么方法解决"? Or should the third question be reworded? |
| XY 问题 (XY Problem) | problem | U6, U8, U9, U11 | missing | A requirements-analysis failure in which the user states a solution already chosen instead of the problem behind it, so the analysis pursues the solution and misses the real requirement. Cost in the example: time spent studying the wrong solution (U8). The analysis must recognise it (U11). Q-A gives the analysis its way out: record the 功能, leave the 方案 to the carrier. | none |
| 场景 / 场景描述 (Scenario) | problem | U6, U7, U13 | missing | The concrete situation in which the user meets the problem and will use whatever meets it. A requirement is incomplete without one (U6, U7); the analysis document must describe it explicitly (U13). | Which of the four questions does 场景 belong to? |
| 目标 | problem | U7 | ambiguous | Sits between 需求 and 用户收益. Not used again in U8–U14. | Is 目标 the same as 需求, the same as 用户收益, or a third thing? |
| 用户收益 (User Benefit) | experience | U6 | missing | What the user gains when a requirement is met; the reason the problem is worth solving. | see 目标 |
| 用户体验 / 体验最佳 (User Experience) | experience | U1, U3, U6, U10, U13 | missing | What it is like for the user once the requirement is met: how they go about using the result and how good that is. The end state the user has named is holding a requirements analysis document with four parts (U13). | Is the experience the document alone, or is the conversation with the team (U3) part of it? What happens from bringing a requirement to holding the document? |
| 如何用 | experience | U6 | ambiguous | Listed next to 体验 in U6 as if separate. Canonical: fold into 用户体验. | Is "如何用" a separate question from "体验怎么样"? |
| 用户 | user | U3, U6, U9, U10, U12, U13, U14 | ambiguous | Proposal: 用户 = the party whose requirement is analysed. The analysis establishes which party that is (U3) but not what kind of person they are (U12). Two senses remain in U3: that party, and the person the team "与用户持续交流" with. Q-A leaves the user as the one who is told the 功能. | Is the person the team talks with always the party whose requirement it is? If not, what is the first one called? And are *you* that user in the trial on this repository's requirement (U3)? |
| 看人下菜 | user | U12 | missing | Adjusting the analysis to what kind of person the user is; ruled out by U12. No glossary entry of its own; recorded as a note under 用户. | none |
| 需求承接方 (Requirement Carrier) | user | U10, U14 | missing | The party that receives a requirement and decides how to meet it — i.e. chooses the 方案 (U14 Q-A). | Does the requirement carrier also receive the 需求分析文档 (to learn the 功能 it must provide), or is the document for the user only ("告诉用户")? |
| 分析需求的人 | method | U11 | missing | The person who carries out requirements analysis today and, in the user's account, fails to follow the four questions and to recognise an XY problem. The requirements analysis team is to do this work instead. | Is this the 团队 of U10? Is it you, or other people? |
| 需求分析文档 (Requirements Analysis Document) | method | U13, U14 | missing | The document a requirements analysis gives the user, stating: the 功能 that can meet the requirement (U13, U14 Q-A), an explicit scenario description, the task success criteria, and the system specification. It does not state the 方案 (U14 Q-A). It is the outcome of a team run handed to the user; the run record is a different thing and is what the improvement loop reads (U14 Q-B). | Where does it live and in what format? Are U13's four parts the complete list? |
| 任务成功的标志 (Task Success Criterion) | problem | U13 | missing, *unverified* | A condition, stated in the requirements analysis document, by which the user recognises that their task in the scenario has succeeded. *unverified*: whose task, and who checks it. | Whose task — the user's task in the scenario? Who checks the criteria are met? |
| 系统规格 (System Specification) | method | U13 | missing, *unverified* | The part of the requirements analysis document that specifies the system needed to deliver the 功能. *unverified*: U13 names it only; nothing is said about its content. | What does 系统规格 contain, and how does it differ from a 方案, which the document must not contain (U14 Q-A)? Is the team expected to write it? |
| 任务 | shared | U12, U13 | ambiguous | Two senses: the team's task (U12 "这个team的任务", the glossary's task class) and the task whose success the document states (U13). Canonical: task = the team's task (glossary); for the second, 用户任务 (User Task) under the scenario. | see 任务成功的标志 |
| 实验 (Trial) | shared | U3, U14 | missing | Using this repository's own requirement (an improvable agent team) as the material the new requirements analysis team analyses, in order to see whether its result is what the user wants (U3). By U14 (Q-B) the team is at the same time the subject of the improvement loop, so both the requirement analysed and the team analysing are on trial. Not an experiment inside an improvement cycle. | Confirm that both readings of 实验 are intended: the requirement is the trial material, the team is what the loop improves. |
| blocker / issue / 重新开始 (Blocker) | shared | U4 | missing, *unverified* | An obstacle that stops a requirements analysis before it is finished, recorded so that the analysis can be taken up again. *unverified*: where it is recorded and whether "重新开始" means resume or start over. | Where should a blocker and the restart point be recorded, and does 重新开始 mean continue or begin again? |
| Team Run / Run Record | shared | U3, U13, U14 | defined | Glossary meanings stand. U14 (Q-B) makes the run record the input of the improvement loop. The Requirements Analysis Document is the *outcome* of a team run; the Run Record is the stored account of it; no utterance equates them. | none |
| Improvement Cycle / Diagnosis Report / Team Definition | shared | U3, U14 | defined | Glossary meanings stand. U14 (Q-B): the loop experiments on the requirements analysis team, diagnoses its run records and revises its team definition. No utterance names the cycle's Change Scope or Budget. | Which parts of the team definition may a cycle revise, and within what limits? |
| Evaluation Suite | shared | U13 | defined | Glossary meaning stands. U13's 任务成功的标志 is about the user's task in the scenario, not an acceptance criterion of the evaluation suite. *unverified*: whether an evaluation suite for this team exists or is to be built. | Is there an evaluation suite for the requirements analysis team yet, or is building it part of this requirement? |
| loop 盘, 静态大页/静态打页, kv cache, pod, 可写入区域, 连续内存, example | shared | U7, U8, U9 | missing | Terms of the example requirement (vllm-ascend pooling), not of this requirement. Proposed: do not add to the glossary. | none |

Status changes since round 4: 功能 `ambiguous` → `missing` (definition now supported by U13 + U14 Q-A); Improvable Agent Team, Trial, Requirements Analysis Document, Solution, Requirement Carrier gain U14 as an anchor and are no longer *unverified* in the parts U14 covers; Team Run, Run Record, Improvement Cycle, Diagnosis Report, Team Definition are added as `defined` terms the requirement now relies on (U14 Q-B). No term is in `conflict` with the glossary.

## Glossary delta

Supersedes the round-4 delta (`docs/requirements/improvable-agent-team.glossary-delta.md` still carries round 4 and must be re-derived from this review). None of these entries is in `GLOSSARY.md`; every entry waits for the user's confirmation. Entries changed since round 4 are marked ▲.

**Requirement** (需求) ▲:
A description of something the user cannot accomplish ("我无法完成xx") together with the experience they want once it is solved, stated without prescribing how. The analysis describes how it can be met at the level of a Function; the requirement carrier decides the Solution.
_Avoid_: 用户问题, 用户需要什么, 核心问题, 方案 (when it describes a how)

**Function** (功能) ▲ — *pending: the line between Function and Requirement*:
The capability-level description of how a requirement can be met, written by the analysis team and stated in the requirements analysis document. It says what the system must be able to do, not by what technical means.
_Avoid_: 特性, feature, 方案 (a Solution is not stated in the document)

**Solution** (方案) ▲:
The specific technical means by which a requirement is met; the "how", decided by the requirement carrier and not stated in the requirements analysis document. A solution offered by the user is a lead to the requirement behind it, not the requirement itself.
_Avoid_: 实现 (as a noun), 需求 (when it describes a how), 功能 (a Function is capability-level and is stated in the document)

**Requirement Carrier** (需求承接方) ▲:
The party that receives a requirement and decides how to meet it — the party that chooses the Solution.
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
A requirements-analysis failure in which the user states a solution they have already chosen instead of the problem behind it, so the analysis pursues the solution and misses the real requirement. It is caught by asking what the user cannot accomplish and in which scenario; the analysis records the Function and leaves the Solution to the requirement carrier. Recognising it is part of a requirements analysis.
_Avoid_: 需求偏差, 偏题

**Requirements Analysis** (需求分析):
The activity of turning what a user says into a requirement: asking until the requirement is clear, clarifying business terms against the ontology, and answering the four questions, so that solutions are traced back to the problem they hide. Its result is a requirements analysis document.
_Avoid_: 需求调研, 需求收集, 分析需求 (as a noun)

**Requirements Analysis Document** (需求分析文档) ▲:
The document a requirements analysis gives the user, stating the Functions that can meet the requirement, an explicit scenario description, the task success criteria, and the system specification. It does not state the Solution. It is the outcome of a team run, not its run record.
_Avoid_: 需求文档, requirements document, PRD, run record

**System Specification** (系统规格) — *unverified, pending: difference from Solution*:
The part of the requirements analysis document that specifies the system needed to deliver the Functions. Its content is not yet stated by the user; it must be distinguishable from a Solution, which the document does not contain.
_Avoid_: 系统设计, design doc, 方案

**Four Questions** (四个问题):
The four questions a requirements analysis must answer: who the user is, what problem they cannot solve, what method they use to solve it, and what makes the experience best. They are the principle against which an analysis is checked.
_Avoid_: 四要素, 4W

**Ontology** (本体论):
The lightweight ontology used to question a requirement in order: the four top-level categories (user, problem, method, experience) plus the glossary of business terms.
_Avoid_: 本体模型, taxonomy

**Business Term** (业务术语):
A noun or noun phrase the user uses that carries domain meaning, checked against the glossary as defined, conflict, missing, or ambiguous.
_Avoid_: 关键词, 实体

**Requirements Analysis Team** (需求分析团队) ▲:
The agent team to be built in this repository, whose task class is requirements analysis: it keeps a conversation with the user, clarifies business terms per the ontology, answers the four questions, and gives the user a requirements analysis document. It is the improvable agent team of this requirement.
_Avoid_: 需求 team, interviewer team

**Improvable Agent Team** (可改进的 Agent Team) ▲:
An agent team whose team definition is revised through improvement cycles as described in this glossary. In this requirement, the requirements analysis team itself: the improvement loop runs its experiments on that team and diagnoses and revises it from its run records.
_Avoid_: 自改进团队, self-improving team

**Trial** (实验) ▲:
Using this repository's own requirement (an improvable agent team) as the material the requirements analysis team analyses, to see whether the result is what the user wants; at the same time the team is the subject the improvement loop experiments on. Not an experiment inside an improvement cycle.
_Avoid_: experiment (reserve for improvement-cycle experiments), 试点

**Blocker** (blocker) — *unverified*:
An obstacle that stops a requirements analysis before it is finished, recorded together with the point from which the analysis can be taken up again.
_Avoid_: 障碍, obstacle

Not entered, waiting for the user: **User** (用户 — narrowed by U12, still two senses in U3), **Method** (方法), 目标, 如何用 (folded into User Experience if the user agrees), 实现 (canonical: Solution), 任务 (canonical: the glossary's task; second sense proposed as User Task), 分析需求的人 (to be folded under Requirements Analysis Team once U10/U11 are settled). 看人下菜 is recorded under User, not as an entry. Not added: the example-domain terms of U7–U9. Not changed: Agent Team, Team Run, Run Record, Improvement Cycle, Diagnosis Report, Team Definition, Evaluation Suite (glossary meanings apply; U14 Q-B relies on them).

## Questions for the user

Ordered by what they unblock. Questions 1–2 follow from U14 and are new or reshaped; 3–7 are carried from round 4 with their wording unchanged where U14 did not touch them; 8–9 are carried unchanged; 10 is for the interviewer.

1. **功能 vs 需求 vs 方案 vs 系统规格** — Q-A is accepted (U14): 功能 is capability-level and in the document, 方案 is the carrier's and not in the document. Two lines are still open. (a) 需求 vs 功能: U9 says the user's requirement "就包含了" writable large storage and contiguous memory per pod — statements that read like capabilities. Are they part of the 需求, or the 功能 the analysis derives from it? Where does the requirement end? (b) 系统规格 vs 方案: the document contains a 系统规格 (U13) but no 方案. What does 系统规格 contain, and what makes it different from a 方案? Is the team expected to write it?
2. **The team as the improvable team** — Q-B is accepted (U14). Who runs improvement cycles on the requirements analysis team — you? Which parts of the team definition may a cycle revise (instructions, skills, tools, handoff rules), and within what time or cost limits? Is there an evaluation suite for this team yet, or is building one part of this requirement?
3. **用户体验 / 需求分析文档** — Is the experience you want the 需求分析文档 alone (U13), or is the conversation with the team (U3 "持续交流") part of it? When you bring a requirement to the team, what should happen from start to finish, and what do you hold at the end? Where should the document live and in what format? Are U13's four parts the complete list?
4. **用户 / 需求承接方** — Does "用户是谁" (U3) ask *which party* has the requirement, not what kind of person they are (U12)? Is the person the team talks with always that party? Does the 需求承接方 receive the 需求分析文档 (to learn the 功能 it must provide), or is the document for the user only? And are *you* the user in the trial on this repository's own requirement (U3)?
5. **任务 / 任务成功的标志** — Whose task must the document state success criteria for — your task in the scenario? Is it the same "任务" as the team's task in U12? Who checks that the criteria are met?
6. **U5 / the cost** — "需求分析后 不是我想要的" (U5): what was analysed, who did the analysis, and what about the result was wrong? What does having no agent team (U2) stop you from doing today?
7. **方法 / 本体论** — U3's third question is "用户用什么方法解决"; U10 says the user "不用立刻考虑怎么做". Is 方法 the user's own way of solving or using the result, distinct from the carrier's 方案 — or should the third question be reworded? Does "按照本体论" mean the four categories, the glossary of business terms, or both?
8. **目标 / 用户收益 / 场景 / 如何用 / 用户问题** — U7 asks for "目标和场景", U6 for "用户收益", "场景", "如何用", "体验". Are 目标 and 用户收益 the same thing? Are "如何用" and "体验怎么样" one question or two? Which of the four questions does 场景 belong to? May 用户问题 be dropped as a term in favour of 需求?
9. **团队 / 分析需求的人 / Blocker** — Are U10's "团队" and U11's "分析需求的人" the same people, and are they you or others? U4: which blocker do you mean, where should it and the restart point be recorded, and does "重新开始" mean continue or start over?
10. **For the interviewer** — (a) Correct the header of `01-interview-notes.md` to `round: 5`. (b) Record the exact wording of the two questions U14 answers (Q-A, Q-B); U14 is an assent to them, so their wording is now part of the evidence. (c) Confirm once that U8 is the user's own words. (d) Record the question U9 answered with "不是，……", so that the Corrections entry can be checked. (e) If the user answers "按建议来" again, ask them to say the accepted point in their own words, so that the anchor is theirs.
