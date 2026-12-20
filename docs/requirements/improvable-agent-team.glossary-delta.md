# Glossary delta — improvable-agent-team

Status: proposed, pending user confirmation (round 4, Ontologist pass 1).
Source: `teams/requirements-analysis/runs/improvable-agent-team/02-term-review.md` (round 4).
Supersedes the round-3 delta for this topic. None of these entries has been merged into `GLOSSARY.md`. Only **Agent Team** (already in `GLOSSARY.md`) is used as defined; **Team Run**, **Run Record** and **Evaluation Suite** are cited in their glossary sense and are not changed. Entries marked _pending_ wait on a term separation the user has not made; entries marked _unverified_ have no supporting user utterance for part of their definition. Every entry waits for the user's confirmation.

## Changes since the round-3 delta

| round 3 | round 4 | reason |
|---|---|---|
| Requirements Analysis (category: problem) | **Requirements Analysis** (category: method) | It is the activity whose result the user is dissatisfied with (U5), not the pain itself. U12 adds "asking until the requirement is clear"; U13 names its result, the document. |
| — | **Requirements Analysis Document** added | U13: the document the analysis gives the user, with four named parts. |
| — | **Function** added (_pending_) | U13: "通过什么样的功能实现他的需求". Not yet separated from Solution (U8, U10) or from Requirement (U9). |
| — | **User Task** added (_pending_) | 任务 has two senses: the team's task (U12, glossary sense) and the task whose success the document states (U13). |
| Task Success Criterion | unchanged in wording; "whose task" and "who checks" marked _unverified_ | U13 names it only. It is not an acceptance criterion of the Evaluation Suite. |
| — | **System Specification** added (_unverified_) | U13 names it only; nothing is said about its content. |
| User Experience | end state named | U13: the first utterance that says what the user holds at the end — the document. Whether the conversation is part of the experience is open. |
| XY Problem | cost added; "recognising it is part of a requirements analysis" added | U8 now anchored: "花了很多时间在研究如何配置loop和静态大页". U11: the analysis "也没有识别出这个常见的xy问题". |
| Four Questions | "the principle against which an analysis is checked" added | U11: not following them is why the analysis fails. |
| Scenario | "the requirements analysis document describes it explicitly (场景描述)" added | U13. |
| Trial | "on a real requirement (this repository's …)" added | U3 "就用本仓库实现可改进的agent team 需求来实验". Still the Ontologist's reading, pending the user. |
| User | still no entry; narrowed | U12: the team need not know "是什么样的人" and must not "看人下菜". Only the conversation-party question remains. 看人下菜 is recorded under User, not as an entry. |
| Solution, Requirement Carrier, Requirement, User Benefit, Ontology, Business Term, Requirements Analysis Team, Improvable Agent Team, Blocker | unchanged | — |

Not entered, waiting for the user: **User** (用户 — narrowed by U12), **Method** (方法), 目标, 如何用 (to be folded into User Experience if the user agrees), 实现 (canonical: Solution), 用户问题 / 用户需要什么 / 核心问题 (canonical: Requirement), 任务 (canonical: the glossary's task; second sense proposed as User Task). Not added: the example-domain terms of U7–U9 (loop 盘, 静态大页/静态打页, kv cache, pod, 可写入区域, 连续内存, example) — they belong to the analysed requirement, not to this one. 分析需求的人 (U11) appears in the term table with a proposed definition ("the person who carries out requirements analysis today…") but is not proposed as a glossary entry; the brief quotes it as the user's words only.

Related terms in `GLOSSARY.md` that the utterances bear on but do not change: **Team Run** and **Run Record** (U3 "持续交流", U4 "重新开始", U13). The Requirements Analysis Document is the *outcome* handed to the user; the Run Record is the stored account of the run — no utterance says the two are the same.

## The requirement and its analysis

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
What it is like for the user once a requirement is met: how they go about using the result and how good that is. "体验最佳" is the fourth question asked about it, not a separate term. For this requirement, the end state the user has named so far is holding a requirements analysis document with four parts.
_Avoid_: 如何用 (as a separate term), 最佳体验

**XY Problem** (XY 问题):
A requirements-analysis failure in which the user states a solution they have already chosen instead of the problem behind it, so the analysis pursues the solution and misses the real requirement. Cost in the example: time spent studying the wrong solution. It is caught by asking what the user cannot accomplish and in which scenario; recognising it is part of a requirements analysis.
_Avoid_: 需求偏差, 偏题

**Requirements Analysis** (需求分析):
The activity of turning what a user says into a requirement: asking until the requirement is clear, clarifying business terms against the ontology, and answering the four questions, so that solutions are traced back to the problem they hide. Its result is a requirements analysis document.
_Avoid_: 需求调研, 需求收集, 分析需求 (as a noun)

**Requirements Analysis Document** (需求分析文档):
The document a requirements analysis gives the user, stating: the functionality that can meet the requirement, an explicit scenario description, the task success criteria, and the system specification. It is the outcome of a team run, not the run record.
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

## The teams

**Requirements Analysis Team** (需求分析团队):
The agent team to be built in this repository, whose task class is requirements analysis: it keeps a conversation with the user, clarifies business terms per the ontology, and answers the four questions.
_Avoid_: 需求 team, interviewer team

**Improvable Agent Team** (可改进的 Agent Team):
An agent team whose team definition is revised through improvement cycles as described in this glossary.
_Avoid_: 自改进团队, self-improving team

**Trial** (实验):
A run of the requirements analysis team on a real requirement (this repository's improvable-agent-team requirement), to see whether the result is what the user wants. Not an experiment inside an improvement cycle.
_Avoid_: experiment (reserve for improvement-cycle experiments)

## Resuming a blocked analysis

**Blocker** (blocker) — *unverified*:
An obstacle that stops a requirements analysis before it is finished, recorded together with the point from which the analysis can be taken up again.
_Avoid_: 障碍, obstacle
