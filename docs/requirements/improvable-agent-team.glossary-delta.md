# Glossary delta — improvable-agent-team

Status: proposed, pending user confirmation (round 3, Ontologist pass 1).
Source: `teams/requirements-analysis/runs/improvable-agent-team/02-term-review.md` (round 3).
Supersedes the round-2 delta for this topic. None of these entries has been merged into `GLOSSARY.md`. Only **Agent Team** (already in `GLOSSARY.md`) is used as defined. Entries marked _unverified_ have no supporting user utterance for part of their definition; every entry waits for the user's confirmation.

## Changes since the round-2 delta

| round 2 | round 3 | reason |
|---|---|---|
| Requirement ("what a user brings to the team…") | **Requirement** (redefined from U10) | U10 gives the user's own definition: "我无法完成 xx" plus the wanted experience, without prescribing how. |
| User Problem | dropped; canonical term is **Requirement** | 用户问题 is `ambiguous` (the requirement itself in U9/U10; a topic of the interview in U3; also reads as "a question the user asks"). |
| Solution Proposal, Implementation | merged into **Solution**; 实现 listed under _Avoid_ | U6 and U10 use 方案 and 实现 for the same "how" side. Pending the user's answer on whether they are one concept. |
| User | no entry | `ambiguous`: the person the team talks with (U3) vs the person whose problem and experience the requirement describes (U3, U10). |
| Method | no entry | `ambiguous`: U3's third question vs U10 "不用立刻考虑怎么做". Pending the user's answer. |
| Issue, Resume | no entry | U4 is a question, not a statement; where a blocker is recorded and what 重新开始 means is unknown. **Blocker** keeps the _unverified_ marker. |
| — | **Requirement Carrier**, **Four Questions**, **Trial** added | New in U10, U3. |
| — | loop 盘, 静态大页, kv cache, pod, 可写入区域, 连续内存 not added | Terms of the example requirement (vllm-ascend pooling, U7/U9), not of this one. |

Not entered (ambiguous, waiting for the user): 用户 (User), 方法 (Method), 目标, 如何用 (folded into User Experience if the user agrees), 用户问题 (canonical: Requirement), 实现 (canonical: Solution).

Related terms in `GLOSSARY.md` that the utterances bear on but do not change: **Team Run** and **Run Record** (U3 "持续交流", U4 "重新开始"). Whether one team run spans a multi-round conversation, and whether a run record must allow resuming, are open questions, not conflicts.

## The requirement and its analysis

**Requirement** (需求):
A description of something the user cannot accomplish ("我无法完成 xx") together with the experience they want once it is solved, stated without prescribing how. How it is met belongs to the requirement carrier.
_Avoid_: 用户问题, 方案 (when it describes a how)

**Solution** (方案):
A specific way of meeting a requirement; the "how", owned by the requirement carrier. A solution offered by the user is a lead to the requirement behind it, not the requirement itself.
_Avoid_: 实现, 需求 (when it describes a how)

**Requirement Carrier** (需求承接方):
The party that receives a requirement and decides how to meet it.
_Avoid_: 实现方, 开发方

**Scenario** (场景):
The concrete situation in which the user meets the problem and will use whatever meets it. A requirement is incomplete without one.
_Avoid_: —

**User Benefit** (用户收益):
What the user gains when a requirement is met; the reason the problem is worth solving.
_Avoid_: 用户价值

**User Experience** (用户体验):
What it is like for the user once a requirement is met: how they go about using the result and how good that is. "体验最佳" is the fourth question asked about it, not a separate term.
_Avoid_: 如何用 (as a separate term), 最佳体验

**XY Problem** (XY 问题):
A requirements-analysis failure in which the user states a solution they have already chosen instead of the problem behind it, so the analysis pursues the solution and misses the real requirement. It is caught by asking what the user cannot accomplish and in which scenario.
_Avoid_: 需求偏差, 偏题

**Requirements Analysis** (需求分析):
The activity of turning what a user says into a requirement: clarifying business terms against the ontology and answering the four questions, so that solutions are traced back to the problem they hide.
_Avoid_: 需求调研, 需求收集

**Four Questions** (四个问题):
The four questions a requirements analysis must answer: who the user is, what problem they cannot solve, what method they use to solve it, and what makes the experience best. One per ontology category.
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
A run of the requirements analysis team on a real requirement, to see whether the result is what the user wants. Not an experiment inside an improvement cycle.
_Avoid_: experiment (reserve for improvement-cycle experiments)

## Resuming a blocked analysis

**Blocker** (blocker) — _unverified_:
An obstacle that stops a requirements analysis before it is finished, recorded together with the point from which the analysis can be taken up again.
_Avoid_: 障碍, obstacle
