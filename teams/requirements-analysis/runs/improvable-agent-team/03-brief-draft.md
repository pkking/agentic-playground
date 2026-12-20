from: framer | to: reviewer | round: 3 | topic: improvable-agent-team | anchors: U1, U2, U3, U4, U5, U6, U7, U9, U10

# Requirement Brief — improvable-agent-team

Status: draft
Run: `teams/requirements-analysis/runs/improvable-agent-team/`

> 术语说明：本稿只使用 Ontologist 标记为 `defined` 的术语（Agent Team），以及 Ontologist 拟议、标记为 *(pending confirmation)* 的术语。拟议术语在每节首次出现时标注；在用户确认之前，不得视为已定。状态为 `ambiguous` 的词（用户、方法、用户问题、实现、目标、如何用）只出现在用户的引文里，或带 *(pending confirmation, ambiguous)* 标注。没有话语支撑的话写在各节的 `Unverified` 下，不作为回答。用户原话一律加引号照录。
>
> 话语说明：U8、U9、U10 在 `01-interview-notes.md` 中位于"Context gathered by the Interviewer"栏下。按 `02-term-review.md` 的处理，U8 记为 Interviewer 的上下文，本稿不把它当作用户话语引用；U9、U10 记为用户话语并用作锚点。请 Interviewer 下一轮向用户确认并改记为正式话语。

## Who the user is

- 需求分析团队 (pending confirmation) 要交流和分析的对象是"用户"：这个团队"专门分析用户需求"，"与用户持续交流"，并且要回答"用户是谁" [U3]
- 用户带来的是方案 (pending confirmation)，而不是需求 (pending confirmation)："用户给出的是方案，而不是需求" [U10]
- 用户会误以为自己需要的是某个方案：在用户举的例子里，"用户误以为自己需要的是loop盘" [U9]
- 用户和需求承接方 (pending confirmation) 是两方。需求描述的是用户"我无法完成xx"；方案是"怎么做"，"怎么做是需求承接方要考虑到" [U10]
- 用户只需要考虑两件事："遇到了什么问题"，以及"这个问题解决后怎么样是最好的体验（也就是why和what）"；"不用立刻考虑怎么做" [U10]

Unverified:
- 说话者（"我还没有构建agent team"，"我需要先构建一个agent team"）是不是这样的用户。U2、U3 用"我"，U3、U9、U10 用"用户"，没有任何一句话把两者等同起来。
- 用户是否就是与团队交谈的那个人。U3 说团队"与用户持续交流"，也说团队要回答"用户是谁"，没有说两者是同一人。
- U10 的"团队应该意识到"中的"团队"（Agent Team, pending confirmation）是指要构建的 agent team，还是现在做需求分析 (pending confirmation) 的人。

## What problem is solved

- 用户现在没有可用的 Agent Team："我现在还没有可以用于提供的agent team，因为我还没有构建agent team"（"提供"给谁，U2 没有说）[U2]
- 用户对需求分析 (pending confirmation) 得到的结果不满意："需求分析后 不是我想要的" [U5]
- 用户指出需求分析"经常出现xy问题"（XY 问题, pending confirmation）[U6]
- 用户列出的 xy 问题的表现（原话）："先谈方案，不理解用户收益，不讲场景，不考虑如何用，体验怎么样，就陷入实现中" [U6]
- 例子：`opensourceways/backlog#3337` 这条需求"提出来就说需要loop盘和静态打页，也不说目标和场景" [U7]
- 例子里真正的需要和最初说的不一样："不是需要loop盘，而是需要一个可写入到区域（文件，块设备，fs都可以）做kv cache，另外不一定需要静态大页，需要的是能让每个pod都能分配到固定大小的连续内存" [U7]
- 例子里出问题的不是"解决用户的什么问题"这个问题本身，而是用户以为自己需要的是方案 (pending confirmation)："解决用户的什么问题就包含了用户要连续内存和可写的大空间存储，只是用户误以为自己需要的是loop盘" [U9]
- 用户给出的根因：用户给出的是方案而不是需求 (pending confirmation)；方案是"怎么做"，需求是"我无法完成xx" [U10]

Unverified:
- 没有 agent team、或分析结果"不是我想要的"，给用户带来了什么代价（做不了什么、什么出了错）。"花了很多时间在研究如何配置loop和静态大页"出自 U8，而 U8 位于 Interviewer 的上下文栏，不计为用户话语。
- U5 的"需求分析后 不是我想要的"指的是分析出来的需求本身，还是分析的过程或其他部分；以及这次需求分析是谁做的。
- U6 的"用户收益"、U7 的"目标"（pending confirmation, ambiguous）和 U10 的"需求"是不是同一回事，还是"目标"介于两者之间。
- U6、U7 要求讲清楚的"场景" (pending confirmation) 属于四个问题中的哪一个，还是第五个问题。

## What method the user uses to solve it

- 现状：用户目前没有 Agent Team，因为"还没有构建agent team" [U2]
- 打算的做法：拿本仓库"实现可改进的agent team"（Improvable Agent Team, pending confirmation）这个需求来"实验"（Trial, pending confirmation）；为此"需要先构建一个agent team，专门分析用户需求" [U3]
- 用户给这个团队定的目标："与用户持续交流，按照本体论问清楚业务术语，用户问题，然后回答4个问题：用户是谁，解决什么问题，用户用什么方法解决，怎么做到体验最佳" [U3]
- 上一条里的术语：本体论 (pending confirmation)、业务术语 (pending confirmation) 的拟议定义见术语表增量；"用户问题"（ambiguous，Ontologist 建议以需求 (pending confirmation) 为准）和"用户用什么方法解决"中的"方法"（pending confirmation, ambiguous）都是用户原话，其含义见下方 Unverified [U3]
- 用户列的四个问题（Four Questions, pending confirmation）是：用户是谁、解决什么问题、用户用什么方法解决、怎么做到体验最佳 [U3]
- 需求分析 (pending confirmation) 要做的事是"帮助用户发现真实的需求" [U9]
- 用户对团队的要求："团队应该意识到 用户给出的是方案，而不是需求" [U10]
- 需求分析不应让用户"立刻考虑怎么做"；"怎么做"留给需求承接方 (pending confirmation) [U10]

Unverified:
- "用户用什么方法解决"（U3）里的"方法"和用户批评的"先谈方案"（U6）、"不用立刻考虑怎么做"（U10）的关系。Ontologist 的提议是：方法指用户自己解决或使用结果的做法，不同于方案（需求承接方的"怎么做"）；也可能是第三个问题应当改写。U3、U6、U10 没有给出答案。
- "团队"（U10）指要构建的 agent team，还是现在做需求分析的人。
- "按照本体论问清楚"指术语表加四个类别，还是更完整的本体。
- "实验"（U3）是否就是指拿本仓库的需求来试新团队，而不是改进循环里的实验。
- "与用户持续交流"是否指一次团队运行 (Team Run) 覆盖跨会话的多轮对话。
- 团队分析的需求是像 U7 那样写在 issue 里的，还是像 U3 那样通过对话得到的，或者两者都有。
- 用户在没有 Agent Team 的时候自己如何做需求分析。U2 只说明没有团队，没有说明现在的做法。

## How to make the experience best

Not yet answered.

关于这个问题用户说过的话（不构成回答）：
- 用户要求本次分析"先讨论 这个需求最终的用户体验是什么样子的" [U1]
- 用户批评现在的需求分析"不考虑如何用，体验怎么样" [U6]
- 用户认为需求的使用者要考虑的是"这个问题解决后怎么样是最好的体验" [U10]

Unverified:
- 最终的用户体验 (pending confirmation) 具体是什么样子。U1 只是提出要先讨论；U6 只说体验现在被忽略；U10 说的是任何需求的使用者要考虑的事，不是本需求的体验。三者都没有描述体验应当是什么。
- U5 "不是我想要的"的对立面——用户想要的结果是什么样的。

## Process (not part of the four questions)

- 用户问："当前这个blocker是否在issue里有记录 下次我要如何重新开始" [U4]

Unverified:
- U4 是提问，不是陈述：不能据此认为用户要求把 blocker (pending confirmation, unverified) 记录为 issue 并据此重新开始。
- "当前这个 blocker"指哪一个 blocker；哪些事情算 blocker；blocker 和重新开始的起点记录在哪里（issue 还是团队自己的运行记录）；"重新开始"是从停下的地方继续，还是从头再来。

## Glossary delta
See `docs/requirements/improvable-agent-team.glossary-delta.md` (round 3, proposed, unmerged; supersedes the round-2 delta).

## Open questions

按能解锁的内容多少排序。第 1–9 条来自 Ontologist 第 3 轮的问题，其余是本轮仍未解决的遗留问题。

- 最终的用户体验是什么样子的？带着一个需求来找到这个团队时，从头到尾应当发生什么，体验才算"最佳"？U5 说"不是我想要的"，那您想要的结果是什么样的？(unblocks: How to make the experience best, User Experience)
- 这个需求的用户是谁：只有您本人（构建团队的人），还是也包括将来带着需求来与团队交流的人？与团队交谈的人和需求所描述的用户总是同一个人吗？(unblocks: Who the user is, 用户)
- 现在没有 Agent Team、分析结果"不是我想要的"，给您带来什么代价——现在做不了什么，什么会出错？U8 说"花了很多时间在研究如何配置loop和静态大页"，这是您的原话吗？(unblocks: What problem is solved)
- "用户用什么方法解决"（U3）里的"方法"，是用户自己解决或使用结果的做法（不同于需求承接方的"怎么做"），还是第三个问题应当改写或去掉？(unblocks: What method the user uses to solve it, Four Questions, 方法)
- "方案"和"实现"对您是同一个概念（"怎么做"），还是"实现"只是执行一个方案？(unblocks: What problem is solved, What method the user uses to solve it, 方案)
- U7 的"目标"和 U6 的"用户收益"、"需求"是什么关系？"目标"是需求（用户无法完成的事）、用户收益（为什么值得解决），还是第三种东西？(unblocks: What problem is solved, 目标, User Benefit)
- U6 的"如何用"和"体验怎么样"是一个问题还是两个？(unblocks: How to make the experience best, User Experience)
- U4 的"当前这个 blocker"指哪一个？哪些事情算 blocker？blocker 和重新开始的起点记录在哪里——GitHub issue，还是团队自己的运行记录？"重新开始"是从那里继续，还是从头再来？(unblocks: Process, Blocker)
- U10 的"团队应该意识到"——"团队"是要构建的 agent team，还是现在做需求分析的人？(unblocks: What method the user uses to solve it, Who the user is)
- U3 的"来实验"——是指拿本仓库的需求来试新团队，而不是改进循环里的实验吗？(unblocks: What method the user uses to solve it, Trial)
- U3 的"持续交流"——团队的一次运行是否覆盖与用户的整个多轮对话，跨会话？(unblocks: What method the user uses to solve it, Team Run)
- "用户问题"可以不再作为术语、只保留"需求"吗？(unblocks: What problem is solved, Requirement)
- 团队分析的需求是像 U7 那样写在 issue 里的，还是像 U3 那样通过对话获得的，或者两者都有？一个需求什么时候算分析完成？(unblocks: What method the user uses to solve it, Requirement)
- （给 Interviewer）U8–U10 位于"Context gathered by the Interviewer"栏下；请向用户确认哪些是原话，并改记为正式话语。(unblocks: all sections)
