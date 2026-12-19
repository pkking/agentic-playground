from: framer | to: reviewer | round: 2 | topic: improvable-agent-team | anchors: U1, U2, U3, U4, U5, U6, U7

# Requirement Brief — improvable-agent-team

Status: draft
Run: `teams/requirements-analysis/runs/improvable-agent-team/`

> 术语说明：本稿只使用 Ontologist 标记为 `defined` 的术语（Agent Team），以及 Ontologist 拟议、标记为 *(pending confirmation)* 的术语。拟议术语在每节首次出现时标注；在用户确认之前，不得视为已定。没有话语支撑的话写在各节的 `Unverified` 下，不作为回答。用户的原话一律加引号照录（包括 U7 中的"静态打页"）。

## Who the user is

- 说话者是要构建这个 Agent Team 的人："我需要先构建一个agent team" [U3]
- 说话者也是评判需求分析 (pending confirmation) 结果的人："需求分析后 不是我想要的" [U5]
- 这个 Agent Team 要"与用户持续交流""专门分析用户需求"，并回答"用户是谁" [U3]

Unverified:
- "用户" (User, pending confirmation) 是否就是说话者本人，还是也包括将来带着需求 (pending confirmation) 来与团队交流的人。U3 只说团队要和"用户"交流、分析"用户需求"，没有说这个"用户"是谁。
- "需求分析后 不是我想要的"（U5）中"不是我想要的"指的是分析出来的需求本身，还是分析过程/结果的其他部分。

## What problem is solved

- 用户现在"还没有可以用于提供的agent team"，因为"还没有构建agent team"（原话；"提供"给谁，U2 没有说）[U2]
- 用户对需求分析 (pending confirmation) 之后得到的东西不满意："需求分析后 不是我想要的" [U5]
- 用户说需求分析"经常出现xy问题"（XY Problem, pending confirmation）[U6]
- 用户列出的 xy 问题的表现：先谈方案 (pending confirmation)，不理解用户收益 (pending confirmation)，不讲场景 (pending confirmation)，不考虑如何用、体验怎么样 (User Experience, pending confirmation)，就陷入实现 (pending confirmation) 中 [U6]
- 用户举的例子：`opensourceways/backlog#3337` 这条 issue (pending confirmation) 里，需求一提出来就说需要 loop 盘和静态大页，"也不说目标和场景" [U7]
- 在这个例子中，最后发现的真正需要不是最初提出的方案："不是需要loop盘，而是需要一个可写入到区域（文件，块设备，fs都可以）做kv cache，另外不一定需要静态大页，需要的是能让每个pod都能分配到固定大小的连续内存" [U7]

Unverified:
- 现在没有 Agent Team 这件事给用户带来了什么代价（做不了什么、什么出了错）。U2 只说明了一个缺口，没有说明代价。
- "用户收益"（U6）和 U7 里的"目标"是不是同一回事；用户收益是"解决什么问题"的一部分，还是一个单独要回答的问题。
- U7 中被忽略的"场景" (Scenario, pending confirmation) 应归入四个问题中的哪一个，还是第五个问题。
- 用户所说的"需求分析"（U5、U6）是用户自己做的分析，还是别人做了交给用户的分析。

## What method the user uses to solve it

- 现状：用户目前没有 Agent Team，因为"还没有构建agent team" [U2]
- 用户对需求分析 (pending confirmation) 现状的描述，用 U6 的话说是"经常出现xy问题，比如先谈方案，不理解用户收益，不讲场景，不考虑如何用，体验怎么样，就陷入实现中"；U7 是用户给出的一个具体例子 [U5, U6, U7]
- 用户打算的做法：用本仓库"实现可改进的agent team"这个需求来"实验"（用户原话）；为此需要"先构建一个agent team，专门分析用户需求" [U3]
- 用户给这个 Agent Team 定的目标："与用户持续交流，按照本体论 (pending confirmation) 问清楚业务术语 (pending confirmation)，用户问题 (pending confirmation)，然后回答4个问题：用户是谁，解决什么问题，用户用什么方法解决，怎么做到体验最佳" [U3]
- 从用户对 xy 问题的批评反过来读，用户认为一次需求分析里不能跳过的是：用户收益、场景、如何用、体验怎么样；不能先做的是：谈方案、陷入实现 [U6, U7]

Unverified:
- U3 中"用户用什么方法解决"里的"方法" (Method, pending confirmation)，是指用户当前的做法，还是新方案 (Solution Proposal, pending confirmation) 应当提供的方法；它与用户批评的"先谈方案"中的"方案"是不是同一类东西。
- U6 中的"如何用"与 U3 中的"用户用什么方法解决"是不是同一个问题，还是场景 (pending confirmation) 的一部分。
- 需求分析团队 (Requirements Analysis Team, pending confirmation) 本身就是那个"可改进的 agent team" (Improvable Agent Team, pending confirmation)，还是只是用来做"实验"的对象。
- "按照本体论问清楚"是指术语表加上四个类别，还是更完整的本体。
- 团队分析的需求是像 U7 那样写在 issue 里的，还是像 U3 那样通过对话获得的，或者两者都有。
- 用户在没有 Agent Team 的时候自己是如何做需求分析的。U2 只说明没有团队，没有说明现在的做法。

## How to make the experience best

Not yet answered.

- 用户希望先讨论"这个需求最终的用户体验 (pending confirmation) 是什么样子的" [U1]
- 用户批评现在的需求分析"不考虑……体验怎么样" [U6]

Not yet answered（说明）:
- 最终的用户体验具体是什么样子。U1 只是提出要先讨论这个问题；U6 只说体验现在被忽略；两者都没有描述体验应当是什么。

Unverified:
- 体验被忽略时，用户感受到的具体不好是什么。

## Process (not part of the four questions)

- 用户问："当前这个blocker (pending confirmation)是否在issue (pending confirmation)里有记录 下次我要如何重新开始"（Resume, pending confirmation）[U4]

Unverified:
- U4 是提问，不是陈述：不能据此认为用户要求把 blocker 记录为 issue 并据此重新开始。
- "当前这个 blocker"指哪一个 blocker；哪些事情算 blocker；issue 要记录什么才能重新开始；"重新开始"是从停下的地方继续，还是从头再来。

## Glossary delta
See `docs/requirements/improvable-agent-team.glossary-delta.md` (round 2, proposed, unmerged).

## Open questions

按能解锁的内容多少排序；前六个来自 Ontologist 第 2 轮的新问题，其余是第 1 轮遗留、U5–U7 尚未回答的问题。

- 最终的用户体验是什么样子的？带着一个需求来找到这个团队时，从头到尾应当发生什么，体验才算"最佳"？现在的需求分析里，哪些地方让您觉得不好？(unblocks: How to make the experience best, User Experience)
- 这个需求的用户是谁：只有您本人（构建团队的人），还是也包括将来带着需求来与团队交流的人？(unblocks: Who the user is, User)
- 现在没有 Agent Team，给您带来什么代价——现在做不了什么，或者什么会出错？(unblocks: What problem is solved, User Problem)
- "用户收益"（U6）和"目标"（U7）是同一回事吗？用户收益属于"解决什么问题"，还是一个单独的问题？(unblocks: What problem is solved, User Benefit)
- 您把"场景"列为需求分析不能跳过的内容（U6、U7），但四个问题（U3）里没有它。场景是"用户用什么方法解决"的一部分，还是第五个问题？(unblocks: What problem is solved, What method the user uses to solve it, Scenario)
- "不考虑如何用"（U6）和"用户用什么方法解决"（U3）是同一个问题吗，还是场景的一部分？(unblocks: What method the user uses to solve it, Method)
- 您批评"先谈方案"（U6）。"用户用什么方法解决"里的"方法"是在正确时机讨论的方案，还是另一种东西？在讨论方案之前必须先弄清楚什么？(unblocks: What method the user uses to solve it, Method, Solution Proposal)
- 您的例子里，需求是写在另一个仓库的 issue 里的（U7）；U3 中团队与用户对话。团队会分析写在 issue 里的需求，还是只通过对话分析？一个需求什么时候算"完成"——四个问题都有了答案、且在此之前没有谈过方案吗？(unblocks: What method the user uses to solve it, Requirement, Issue)
- "可改进的 agent team"是指通过术语表里的改进循环（诊断 → 团队修订 → 验证）来改进，还是更轻的做法，例如直接手工修改团队定义？(unblocks: What problem is solved, Improvable Agent Team)
- 需求分析团队 (pending confirmation) 本身就是那个可改进的 Agent Team，还是只是用来做"实验"的对象？(unblocks: What method the user uses to solve it, Requirements Analysis Team)
- "用户用什么方法解决"是指用户当前的做法，还是新方案应当提供的方法？(unblocks: What method the user uses to solve it, Method)
- "按照本体论问清楚"是指术语表加上四个类别，还是更完整的本体（术语之间的关系、层级）？(unblocks: What method the user uses to solve it, Ontology)
- U4 里的"当前这个 blocker"指哪一个？哪些事情算 blocker？issue 需要记录什么，才能让被阻塞的分析在下次重新开始？"重新开始"是从停下的地方继续，还是从头重新分析？(unblocks: Process, Blocker, Issue, Resume)
