# Glossary delta — improvable-agent-team

Status: proposed, pending user confirmation (round 5, Ontologist pass 1).
Source: `teams/requirements-analysis/runs/improvable-agent-team/02-term-review.md` (round 5).
Supersedes the round-4 delta for this topic. None of these entries has been merged into `GLOSSARY.md`. Only **Agent Team** (already in `GLOSSARY.md`) is used as defined; **Team Run**, **Run Record**, **Improvement Cycle**, **Diagnosis Report**, **Team Definition** and **Evaluation Suite** are cited in their glossary sense and are not changed. Entries marked _pending_ wait on a term separation the user has not made; entries marked _unverified_ have no supporting user utterance for part of their definition. Every entry waits for the user's confirmation.

Provenance note: several entries rest on U14 ("按建议来"), which is the user's assent to two Interviewer proposals recorded in the notes only as paraphrase — Q-A (功能 / 方案) and Q-B (the requirements analysis team is itself the improvable agent team). Their anchors are written `U14 (Q-A)` or `U14 (Q-B)` and must be read with that paraphrase; the Interviewer is to record the exact wording of Q-A and Q-B.

## Changes since the round-4 delta

Entries marked ▲ changed since round 4.

| round 4 | round 5 | reason |
|---|---|---|
| Function — _pending: separation from Solution and Requirement_ | **Function** ▲ — _pending: the line between Function and Requirement_ | U14 (Q-A): 功能 is capability-level, written by the analysis team and stated in the document; 方案 is the carrier's and not stated. Status `ambiguous` → `missing`. What Q-A does not settle: U9 puts capability-like statements inside the requirement. |
| Solution | **Solution** ▲ | U14 (Q-A): decided by the requirement carrier and **not stated in the requirements analysis document**. |
| Requirement Carrier | **Requirement Carrier** ▲ | U14 (Q-A): the party that chooses the Solution. |
| Requirement | **Requirement** ▲ | U14 (Q-A): the analysis describes how it can be met at the level of a Function; the carrier decides the Solution. The boundary with Function is open. |
| Requirements Analysis Document | **Requirements Analysis Document** ▲ | U14 (Q-A): states Functions, not Solutions. U14 (Q-B): it is the outcome of a team run; the Run Record is a different thing and is what the improvement loop reads. |
| Requirements Analysis Team | **Requirements Analysis Team** ▲ | U14 (Q-B): gives the user a document; it is the improvable agent team of this requirement. |
| Improvable Agent Team | **Improvable Agent Team** ▲ | U14 (Q-B): the improvement loop runs its experiments on the requirements analysis team and diagnoses and revises it from its run records. |
| Trial | **Trial** ▲ | U14 (Q-B): the requirement analysed and the team analysing are both on trial. Still not an experiment inside an improvement cycle. |
| XY Problem | unchanged in substance; "the analysis records the Function and leaves the Solution to the carrier" replaces the looser wording | Q-A gives the analysis its way out of an XY problem. |
| User Experience | unchanged | U13's end state stands; the conversation question is still open. |
| System Specification | unchanged, still _unverified_ | New tension noted: the document contains a 系统规格 (U13) but no 方案 (U14 Q-A); the user must say how they differ. |
| Scenario, User Task, Task Success Criterion, User Benefit, Four Questions, Ontology, Business Term, Blocker | unchanged | — |
| — | Team Run, Run Record, Improvement Cycle, Diagnosis Report, Team Definition, Evaluation Suite **added to the list of glossary terms the requirement relies on** | U14 (Q-B). Glossary meanings apply; none is changed. No utterance names Change Scope or Budget. |

Not entered, waiting for the user: **User** (用户 — narrowed by U12, still two senses in U3), **Method** (方法), 目标, 如何用 (folded into User Experience if the user agrees), 实现 (canonical: Solution), 任务 (canonical: the glossary's task; second sense proposed as User Task), 分析需求的人 (to be folded under Requirements Analysis Team once U10/U11 are settled). 看人下菜 is recorded under User, not as an entry. Not added: the example-domain terms of U7–U9 (loop 盘, 静态大页/静态打页, kv cache, pod, 可写入区域, 连续内存, example) — they belong to the analysed requirement, not to this one.

Related terms in `GLOSSARY.md` that the utterances bear on but do not change: **Team Run** and **Run Record** (U3 "持续交流", U4 "重新开始", U13, U14 Q-B). The Requirements Analysis Document is the *outcome* handed to the user; the Run Record is the stored account of the run and the input of an Improvement Cycle — no utterance says the two are the same.

## The requirement and its analysis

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

## The teams

**Requirements Analysis Team** (需求分析团队) ▲:
The agent team to be built in this repository, whose task class is requirements analysis: it keeps a conversation with the user, clarifies business terms per the ontology, answers the four questions, and gives the user a requirements analysis document. It is the improvable agent team of this requirement.
_Avoid_: 需求 team, interviewer team

**Improvable Agent Team** (可改进的 Agent Team) ▲:
An agent team whose team definition is revised through improvement cycles as described in this glossary. In this requirement, the requirements analysis team itself: the improvement loop runs its experiments on that team and diagnoses and revises it from its run records.
_Avoid_: 自改进团队, self-improving team

**Trial** (实验) ▲:
Using this repository's own requirement (an improvable agent team) as the material the requirements analysis team analyses, to see whether the result is what the user wants; at the same time the team is the subject the improvement loop experiments on. Not an experiment inside an improvement cycle.
_Avoid_: experiment (reserve for improvement-cycle experiments), 试点

## Resuming a blocked analysis

**Blocker** (blocker) — *unverified*:
An obstacle that stops a requirements analysis before it is finished, recorded together with the point from which the analysis can be taken up again.
_Avoid_: 障碍, obstacle
