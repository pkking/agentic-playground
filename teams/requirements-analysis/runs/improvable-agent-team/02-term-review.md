from: ontologist | to: framer, interviewer | round: 3 | pass: 1

Input: `01-interview-notes.md` (U1–U10), `GLOSSARY.md` (Agent Team Improvement).

Note on the input: U8 sits under "Context gathered by the Interviewer (not user utterances)" but is numbered like an utterance, and U9 ("不是，…") reads as the user answering it. I treated U7's link summary and U8 as interviewer context, U9–U10 as user utterances. No definition below rests on U8 alone.

## Term table

| term | category | anchors | status | proposed definition | question for user |
|---|---|---|---|---|---|
| agent team (Agent Team) | method | U2, U3, U10 | defined | Glossary: a fixed roster of agents with distinct roles that complete a task class together. | U10 "团队应该意识到" — is 团队 the new agent team, or the people who analyse requirements today? |
| 可改进的 agent team (Improvable Agent Team) | method | U3 | missing | An agent team whose team definition is revised through improvement cycles (this glossary). Here it is the trial requirement on which the new team is tried out. | none |
| 需求分析 (Requirements Analysis) | problem | U3, U5, U9 | missing | Turning what a user says into a requirement: clarifying business terms against the ontology and answering the four questions, so that solutions are traced back to the problem they hide. | none |
| 需求分析团队 (Requirements Analysis Team) | method | U3 | missing | The agent team to be built in this repository, whose task class is requirements analysis: it keeps a conversation with the user, clarifies business terms per the ontology, and answers the four questions. | none |
| 本体论 (Ontology) | method | U3 | missing | The lightweight ontology used to question a requirement in order: the four top-level categories (user, problem, method, experience) plus the glossary of business terms. | none |
| 业务术语 (Business Term) | method | U3 | missing | A noun or noun phrase the user uses that carries domain meaning; checked against the glossary as defined, conflict, missing, or ambiguous. | none |
| 四个问题 (Four Questions) | method | U3 | missing | The four questions an analysis must answer: who the user is, what problem they cannot solve, what method they use to solve it, and what makes the experience best. One per ontology category. | see 方法 |
| 需求 (Requirement) | problem | U3, U5, U9, U10 | missing | A description of something the user cannot accomplish ("我无法完成 xx") together with the experience they want once it is solved, stated without prescribing how. How it is met belongs to the requirement carrier. | none |
| 用户问题 | problem | U3, U9, U10 | ambiguous | Used both for the requirement itself (U9, U10) and as a topic of the interview (U3). Canonical: 需求 (Requirement). Also reads as "a question the user asks". | OK to drop 用户问题 as a term and keep only 需求? |
| 方案 (Solution) | method | U6, U10 | missing | A specific way of meeting a requirement; the "how", owned by the requirement carrier. When the user offers one, it is a lead to the requirement behind it, not the requirement. | none |
| 实现 | method | U6, U10 | ambiguous | Same "how" side as 方案 (U6 "陷入实现", U10 "怎么做"). Canonical: 方案 (Solution). | Are 方案 and 实现 one term for you, or is 实现 only the carrying-out of a 方案? |
| 方法 | method | U3 | ambiguous | U3's third question says the user's method matters; U10 says the user need not think about how. Proposal: 方法 = the user's own way of solving or using the result (workaround, steps they take), distinct from 方案 = the carrier's how. | Is that the meaning of "用户用什么方法解决"? Or should the third question be dropped/rewritten given U10? |
| XY 问题 (XY Problem) | problem | U6, U9 | missing | A requirements-analysis failure in which the user states a solution already chosen (U9: loop 盘) instead of the problem behind it, so the analysis pursues the solution and misses the real requirement. | none |
| 场景 (Scenario) | problem | U6, U7 | missing | The concrete situation in which the user meets the problem and will use whatever meets it; a requirement is incomplete without one. | none |
| 目标 | problem | U7 | ambiguous | Sits between 需求 (what the user cannot accomplish) and 用户收益 (why it matters). | Is 目标 the same as 需求, the same as 用户收益, or a third thing? |
| 用户收益 (User Benefit) | experience | U6 | missing | What the user gains when the requirement is met; the reason the problem is worth solving. | see 目标 |
| 用户体验 / 体验最佳 (User Experience) | experience | U1, U3, U6, U10 | missing | What it is like for the user once the requirement is met: how they go about using the result and how good that is. The analysis starts from this end state (U1). | U5 "不是我想要的" — what does the wanted experience of an analysis look like for you? |
| 如何用 | experience | U6 | ambiguous | Listed next to 体验 in U6 as if separate. Canonical: fold into 用户体验. | Is "如何用" a separate question from "体验怎么样"? |
| 用户 | user | U1, U3, U6, U9, U10 | ambiguous | Two senses: the person the team keeps talking with (U3) and the person whose problem and experience the requirement describes (U3 "用户是谁", U10). Proposal: 用户 = the latter; a second term if the two can differ. | Is the person you interview always the user of the requirement? If not, what do you call the first? |
| 需求承接方 (Requirement Carrier) | user | U10 | missing | The party that receives a requirement and decides how to meet it. | none |
| 实验 (Trial) | shared | U3 | missing | A run of the new requirements analysis team on a real requirement (this repository's improvable-agent-team requirement) to see whether the result is what the user wants. Not an improvement-cycle experiment that confirms a hypothesis. | Confirm this reading of 实验. |
| blocker / issue / 重新开始 (Blocker) | shared | U4 | missing | An obstacle that stops a requirements analysis before it is finished, recorded so that the analysis can be taken up again. *unverified*: where it is recorded (issue vs run record) and whether "重新开始" means resume or start over. | Where should a blocker and the restart point be recorded, and does 重新开始 mean continue from there or begin again? |
| loop 盘, 静态大页, kv cache, pod, 可写入区域, 连续内存 | shared | U7, U9 | missing | Terms of the example requirement (vllm-ascend pooling), not of this requirement. Proposed: do not add to the glossary. | none |

Related glossary terms the user did not name but that the utterances bear on: **Team Run** and **Run Record** (U3 "持续交流", U4 "重新开始"). Their glossary meanings stand; whether one team run spans a multi-round conversation and whether a run record must allow resuming is a question below, not a conflict.

## Glossary delta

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

Not added: loop 盘, 静态大页, kv cache, pod, 可写入区域, 连续内存 (example-domain terms, U7/U9).

## Questions for the user

1. 用户 has two senses in U3 — the person the team talks with, and the person whose problem and experience the requirement describes. Are they always the same person? If not, what is the first one called?
2. U3's third question is "用户用什么方法解决", but U10 says the user should not think about how. Is 方法 the user's own way of solving or using the result (distinct from 方案, the carrier's how), or should the third question be changed?
3. Are 方案 and 实现 one concept (the "how") to you, or is 实现 only the carrying-out of a 方案?
4. U7 lists "目标和场景" — is 目标 the same as 需求 (what the user cannot accomplish), the same as 用户收益 (why it matters), or a third thing?
5. In U6, is "如何用" a separate question from "体验怎么样", or one thing?
6. U4: where should a blocker and the restart point be recorded — a GitHub issue, or the team's own record of the run — and does "重新开始" mean continue from there or start over?
7. U10 "团队应该意识到" — is 团队 the new agent team, or the people doing requirements analysis today?
8. U3 "来实验" — does 实验 mean trying the new team out on this repository's own requirement, not an improvement-cycle experiment?
9. U3 "持续交流" — does one run of the team cover the whole multi-round conversation with the user, across sessions?
10. U5 "需求分析后不是我想要的" — what would a result you do want look like? (for the interviewer)
