from: framer | to: reviewer | round: 1 | topic: improvable-agent-team | anchors: U1, U2, U3, U4

# Requirement Brief — improvable-agent-team

Status: draft
Run: `teams/requirements-analysis/runs/improvable-agent-team/`

> 术语说明：本稿只使用 Ontologist 标记为 `defined` 的术语（Agent Team），以及 Ontologist 拟议、标记为 *(pending confirmation)* 的术语。拟议术语在每节首次出现时标注；在用户确认之前，不得视为已定。没有话语支撑的话写在各节的 `Unverified` 下，不作为回答。

## Who the user is

- 这个需求的用户是说话者本人：用户以"我"的身份说"我需要先构建一个 agent team" [U3]
- 用户 (pending confirmation) 要构建的这个团队专门分析用户需求 (pending confirmation) [U3]

Unverified:
- 用户是否也包括将来带着需求来与这个团队交流的人。U3 说团队要"与用户持续交流""专门分析用户需求"，但没有说这个"用户"是谁，也没有说两者是否是同一个人。

## What problem is solved

- 用户现在没有可以拿出来的 Agent Team，因为还没有构建过 [U2]
- 用户需要先构建一个专门分析用户需求 (pending confirmation) 的 Agent Team [U3]

Unverified:
- "可改进的 agent team"（Improvable Agent Team，pending confirmation）具体指什么。Ontologist 拟议的定义（通过改进循环、评估套件和基线来修订团队定义）来自术语表，没有话语支撑。
- 一个需求 (pending confirmation) 分析到什么程度算"完成"。U3 只说团队要回答四个问题，没有说回答之后是什么状态。

## What method the user uses to solve it

- 现状：用户目前没有可用的 Agent Team，因为还没有构建 [U2]
- 用户打算的做法：先构建一个专门分析用户需求的 Agent Team [U3]
- 这个团队的目标是与用户持续交流，按照本体论 (pending confirmation) 问清楚业务术语 (pending confirmation) 和用户问题 (pending confirmation)，然后回答四个问题：用户是谁、解决什么问题、用户用什么方法解决、怎么做到体验最佳 [U3]
- 用户选择用本仓库"实现可改进的 agent team"这个需求来"实验"（用户原话） [U3]

Unverified:
- 用户在团队之外是否已有手工分析需求的做法。U2 只说明没有 Agent Team，没有说明现在用什么方式分析需求。
- U3 里的"用户用什么方法解决"是指用户当前的做法，还是新方案应当提供的方法。

## How to make the experience best

- 用户希望先讨论这个需求最终的用户体验 (pending confirmation) 是什么样子的 [U1]
- 用户希望这个团队与用户持续交流 [U3]
- 用户询问：当前这个 blocker (pending confirmation) 是否已在 issue (pending confirmation) 里有记录？下次要如何重新开始（Resume，pending confirmation）？ [U4]

Not yet answered（部分）:
- 最终的用户体验具体是什么样子。U1 只提出要先讨论这个问题，U3 只把"怎么做到体验最佳"列为团队要回答的问题之一，两者都没有描述体验的内容。

Unverified:
- 用户想要的是 blocker 被记录为 issue，并在下次据此 Resume。U4 是提问，不是陈述。
- 哪些事情算 blocker，issue 要记录什么才能重新开始。

## Glossary delta
See `improvable-agent-team.glossary-delta.md` (`docs/requirements/improvable-agent-team.glossary-delta.md`).

## Open questions

- "可改进的 agent team"是指通过术语表里的改进循环（诊断 → 团队修订 → 验证）来改进，还是更轻的做法，例如直接手工修改团队定义？(unblocks: What problem is solved, Improvable Agent Team)
- 需求分析团队 (Requirements Analysis Team) 本身就是那个可改进的 Agent Team，还是只是用来做"实验"的对象？(unblocks: What method the user uses to solve it, Requirements Analysis Team)
- 这个需求的用户是谁：只有您本人，还是也包括将来带着需求来与团队交流的人？(unblocks: Who the user is, User)
- 分析的对象叫"需求"还是"用户需求"？一个需求什么时候算分析完成？(unblocks: What problem is solved, Requirement)
- "用户用什么方法解决"是指用户当前的做法，还是新方案应当提供的方法？(unblocks: What method the user uses to solve it, Method)
- "按照本体论问清楚"是指术语表加上四个类别，还是更完整的本体（术语之间的关系、层级）？(unblocks: What method the user uses to solve it, Ontology)
- 最终的用户体验是什么样子的？您现在分析需求时，哪些地方让您觉得体验不好？(unblocks: How to make the experience best, User Experience)
- 哪些事情算 blocker？issue 需要记录什么，才能让被阻塞的分析在下次恢复？使用哪个 issue 跟踪器？(unblocks: How to make the experience best, Blocker, Issue)
- "重新开始"是从停下的地方继续，还是从头重新分析？(unblocks: How to make the experience best, Resume)
