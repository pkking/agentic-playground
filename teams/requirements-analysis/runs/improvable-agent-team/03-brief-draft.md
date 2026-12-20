from: framer | to: reviewer | round: 4 | topic: improvable-agent-team | anchors: U1–U13 (U8 anchored for the first time; see preamble)

# Requirement Brief — improvable-agent-team

Status: draft
Run: `teams/requirements-analysis/runs/improvable-agent-team/`

> 术语说明：本稿只使用 Ontologist 标记为 `defined` 的术语（Agent Team，以及按 `GLOSSARY.md` 本义引用的 Team Run、Run Record、Evaluation Suite），以及 Ontologist 拟议、标记为 *(pending confirmation)* 的术语。拟议术语在每节首次出现时标注；在用户确认之前，不得视为已定。状态为 `ambiguous` 的词（方法、用户问题、实现、目标、如何用、功能）只出现在用户的引文里，或带 *(pending confirmation, ambiguous)* 标注。
>
> 关于"用户"：Ontologist 把 用户 标为 `ambiguous`。本稿把它当作讨论中的普通词使用，每节首次出现时标注 *(pending confirmation, ambiguous)*。Ontologist 的拟议含义是「需求被分析的那一方」（U3、U12、U13）；U12 已排除"是什么样的人"这一含义。仍未定的只有：与团队交谈的人是否总是这一方。
>
> 话语说明：第 3 轮的来源缺陷已修复——U8–U13 现在位于 `01-interview-notes.md` 的"## Utterances"栏下，Corrections 栏说明 U9 是对 Interviewer 提问的回答，没有话语被替换。因此本稿首次把 U8 用作锚点。Ontologist 提请注意：U8 读起来像对 U7 的复述，请 Interviewer 向用户确认一次它是用户原话（见 Open questions 最后一条）。Ontologist 不把 U11 的"原来"读作「原则」，本稿也不以此为准。
>
> 用户原话一律用直引号照录（含原有空格与错别字）；「」内是本稿或 Ontologist 的转述，不是原话。

## Who the user is

本节回答的是：需求分析团队 (pending confirmation) 的用户是谁。用户 (pending confirmation, ambiguous) 在这个需求里是一个角色，不是某一种人。

- 需求分析团队分析和服务的对象是用户：这个团队"专门分析用户需求"，"与用户持续交流"，并且要回答"用户是谁" [U3]
- 团队的任务是把需求 (pending confirmation) 问清楚，不需要知道用户"是什么样的人"，也"不用看人下菜" [U12]
- 用户是收到分析结果的一方：需求分析文档 (pending confirmation) 是"告诉用户"的 [U13]
- 用户和需求承接方 (pending confirmation) 是两方。按用户的说法，需求描述的是用户"我无法完成xx"；"怎么做是需求承接方要考虑到"，用户"不用立刻考虑怎么做" [U10]

Unverified:
- 说话者（U2、U3 里的"我"）本人是不是这个用户。U3 说"来实验"；Ontologist 据此提议 实验 (Trial, pending confirmation) 是在新团队上试运行本仓库的需求，若如此，说话者至少在试运行中就是与团队交流的用户——但没有一句话这样说。
- 与团队"持续交流"的人（U3）是否总是需求所描述的那一方（U3 "用户是谁"；U10 "我无法完成xx" 的主语）。U13 的「告诉用户……实现他的需求」里的"用户"与 U3 的"用户"是否同一个人，也没有说。
- U10 "团队应该意识到" 和 U11 "分析需求的人" (pending confirmation)：前者是否指要构建的 agent team，后者是否指说话者本人或其他同事。Ontologist 已就此提问。

## What problem is solved

### 关于本需求（用户自己的处境）

- 用户现在没有可用的 Agent Team："我现在还没有可以用于提供的agent team，因为我还没有构建agent team"（"提供"给谁，U2 没有说）[U2]
- 用户对需求分析 (pending confirmation) 得到的结果不满意："需求分析后 不是我想要的" [U5]

Unverified:
- 没有 agent team、或分析结果"不是我想要的"，给用户本人带来什么代价——现在做不了什么、什么出了错。没有任何一句话说到这一点。
- U5 指的是分析出来的需求本身，还是分析的过程或其他部分；以及这次需求分析是谁做的。

### 关于需求分析本身（团队要解决的问题）

- "需求分析经常出现xy问题"（XY 问题, pending confirmation）[U6]
- 用户列出的表现（原话）："先谈方案，不理解用户收益，不讲场景，不考虑如何用，体验怎么样，就陷入实现中" [U6]
- 例子：`opensourceways/backlog#3337` 这条需求"提出来就说需要loop盘和静态打页，也不说目标和场景" [U7]
- 例子里真正的需要和最初说的不一样："最后发现不是需要loop盘，而是需要一个可写入到区域（文件，块设备，fs都可以）做kv cache，另外不一定需要静态大页，需要的是能让每个pod都能分配到固定大小的连续内存" [U7]
- 用户对此的说明："解决用户的什么问题就包含了用户要连续内存和可写的大空间存储，只是用户误以为自己需要的是loop盘" [U9]
- 代价："问题偏离了用户的核心问题，导致花了很多时间在研究如何配置loop和静态大页，实际不需要做这个" [U8]
- 用户给出的、对方那样提需求的原因："用户这样要求是因为这是这个功能的一个example里写的"；而"结合infra本身的情况 要实现临时pod里的临时存储和内存连续保证 不一定需要这两个方案" [U8]
- 用户的结论："用户给出的是方案，而不是需求"；"方案是怎么做 而需求描述的是我无法完成xx"（方案, pending confirmation；需求, pending confirmation）[U10]
- 用户指出的失败原因："问题出在分析需求的人没有按照上面4个问题的原来，来分析用户需要什么，也没有识别出这个常见的xy问题"（四个问题, pending confirmation）[U11]

Unverified:
- U8 的"花了很多时间"是例子里的代价；说话者本人是否也花了自己的时间，没有说。
- U6 的"用户收益" (User Benefit, pending confirmation)、U7 的"目标"（ambiguous）和 U10 的"需求"是不是同一回事，还是"目标"介于两者之间。
- U6、U7 要求讲清楚的"场景" (Scenario, pending confirmation) 属于四个问题中的哪一个；U13 把"场景描述"放进了文档，但没有说它对应哪个问题。
- U13 的"功能"是否就是 U8、U10 所说的"方案"（见 How to make the experience best）。

## What method the user uses to solve it

- 现状：用户目前没有 Agent Team，因为"还没有构建agent team" [U2]；今天做需求分析的是"分析需求的人" (pending confirmation)，用户认为他们没有按四个问题来分析 [U11]
- 打算的做法：拿本仓库"实现可改进的agent team"（Improvable Agent Team, pending confirmation）这个需求来"实验"（Trial, pending confirmation——「不是改进循环里的实验」是 Ontologist 的读法，待用户确认）；为此"我需要先构建一个agent team，专门分析用户需求" [U3]
- 用户给这个团队（需求分析团队, pending confirmation）定的目标："与用户持续交流，按照本体论问清楚业务术语，用户问题，然后回答4个问题：用户是谁，解决什么问题，用户用什么方法解决，怎么做到体验最佳" [U3]
- 上一条里的术语：本体论 (pending confirmation)、业务术语 (pending confirmation) 的拟议定义见术语表增量；"用户问题"（ambiguous，Ontologist 建议以需求为准）和"用户用什么方法解决"里的"方法"（ambiguous）都是用户原话，含义见下方 Unverified [U3]
- 用户列的四个问题 (Four Questions, pending confirmation) 是：用户是谁、解决什么问题、用户用什么方法解决、怎么做到体验最佳 [U3]。用户把"没有按照"这四个问题作为分析失败的原因 [U11]
- 团队的任务："这个team的任务是把需求问清楚" [U12]
- 需求分析要做的事："帮助用户发现真实的需求" [U9]
- 用户对团队的要求："团队应该意识到 用户给出的是方案，而不是需求" [U10]
- 需求分析不让用户"立刻考虑怎么做"；用户"只需要考虑遇到了什么问题，以及这个问题解决后怎么样是最好的体验（也就是why和what）"；"怎么做是需求承接方要考虑到" [U10]
- 分析的产出是一份需求分析文档 (pending confirmation)，内容见下一节 [U13]

Unverified:
- "用户用什么方法解决"（U3）里的"方法"和用户批评的"先谈方案"（U6）、"不用立刻考虑怎么做"（U10）的关系。Ontologist 的提议是：方法指用户自己解决或使用结果的做法，不同于方案（需求承接方的"怎么做"）；也可能是第三个问题应当改写。U3、U6、U10 没有给出答案。
- U10「团队应该意识到」的"团队"指要构建的 agent team，还是 U11 的"分析需求的人"；"分析需求的人"是说话者本人还是其他人。
- "按照本体论问清楚"指术语表、四个类别，还是两者都要。
- 需求分析团队本身是不是 U3 说的"可改进的agent team"（Improvable Agent Team, pending confirmation），还是只是它被试运行的那个需求所要求的团队。
- U13 的"功能" (Function, pending confirmation, ambiguous)：是介于需求和方案之间的一个层次，还是就是方案；由分析还是由需求承接方决定。
- "与用户持续交流"是否指一次 Team Run 覆盖跨会话的多轮对话。
- 团队分析的需求是像 U7 那样写在 issue 里的，还是像 U3 那样通过对话得到的，或者两者都有；一个需求什么时候算分析完成。
- 用户在没有 Agent Team 的时候自己如何做需求分析。U2 只说明没有团队，没有说明现在的做法。

## How to make the experience best

在产出物层面已有回答；在过程层面（带着一个需求来找到团队，从头到尾应当发生什么）尚未回答。

- 分析结束时用户拿到一份需求分析文档 (pending confirmation)："应该给出一个需求分析的文档，告诉用户可以通过什么样的功能实现他的需求，有明确的场景描述，任务成功的标志，系统规格" [U13]
- 用户说到的文档内容有四项：可以通过什么"功能" (pending confirmation, ambiguous) 实现需求；"明确的场景描述"（Scenario, pending confirmation）；"任务成功的标志" (Task Success Criterion, pending confirmation)；"系统规格" (System Specification, pending confirmation, unverified) [U13]
- 用户要求需求分析考虑"如何用，体验怎么样"（用户体验, User Experience, pending confirmation；"如何用"为 ambiguous，Ontologist 建议并入用户体验）[U6]
- 用户说需求里要写明"这个问题解决后怎么样是最好的体验" [U10]
- 用户要求本次分析"先讨论 这个需求最终的用户体验是什么样子的" [U1]

Unverified:
- 体验的过程部分：与团队的交流本身（U3「持续交流」）算不算体验的一部分，还是体验只在于拿到文档。
- U13 的四项是完整清单，还是先想到的几项。
- "任务成功的标志"是谁的任务（用户在场景中的任务，Ontologist 拟为 User Task, pending confirmation），由谁检查。Ontologist 提醒：它不是 Evaluation Suite 的 acceptance criteria。
- "系统规格"包含什么，是否要由分析团队来写。U13 只提到了名字。
- 需求分析文档放在哪里（仓库文件、issue 或其他）、用什么格式。Ontologist 提醒：文档是交给用户的结果，不是 Team Run 的 Run Record；没有话说两者相同。
- U5 "不是我想要的"的对立面——除了文档的四项内容之外，用户还想要什么样的结果。
- U10 的"体验"是对任何需求而言的；它和 U1 的"这个需求最终的用户体验"是不是同一回事。

## Process (not part of the four questions)

- 用户问："当前这个blocker是否在issue里有记录 下次我要如何重新开始" [U4]

Unverified:
- U4 是提问，不是陈述：不能据此认为用户要求把 blocker (pending confirmation, unverified) 记录为 issue 并据此重新开始。
- "当前这个blocker"指哪一个 blocker；哪些事情算 blocker；blocker 和重新开始的起点记录在哪里（issue 还是团队的 Run Record）；"重新开始"是从停下的地方继续，还是从头再来。

## Glossary delta
See `docs/requirements/improvable-agent-team.glossary-delta.md` (round 4, proposed, unmerged; supersedes the round-3 delta).

## Open questions

按能解锁的内容多少排序。第 1–10 条来自 Ontologist 第 4 轮的问题；第 11–13 条是前几轮遗留、本轮话语没有触及的问题。

- **用户是谁**：U12 说团队"不需要知道是什么样的人"。那么 U3 的"用户是谁"问的是*哪一方*有这个问题（一个角色，而不是人的画像）吗？与团队交谈的人（"与用户持续交流"）总是这一方吗？如果不是，前一种人叫什么？(unblocks: Who the user is, 用户)
- **最终的用户体验**：U13 的文档是不是"体验最佳"的全部，还是与团队的交流本身也是体验的一部分？U5 说"不是我想要的"，您想要的结果是什么样的？带着一个需求来找到团队时，从头到尾应当发生什么？(unblocks: How to make the experience best, User Experience)
- **功能 / 方案 / 需求**：U13 说文档"告诉用户可以通过什么样的功能实现他的需求"。功能是独立的一个层次——一种能力，不如 loop 盘这样的方案具体——还是就是方案？由谁来决定：分析，还是需求承接方（U10）？(unblocks: How to make the experience best, What method the user uses to solve it, Function, Solution)
- **任务 / 任务成功的标志**：U13 的文档要说明谁的任务成功——用户在场景中的任务吗？它和 U12 里团队的任务是同一个"任务"吗？由谁检查标志是否达到？(unblocks: How to make the experience best, User Task, Task Success Criterion)
- **系统规格 / 需求分析文档**：系统规格包含什么，是否要由分析团队来写？需求分析文档放在哪里、用什么格式？(unblocks: How to make the experience best, System Specification, Requirements Analysis Document)
- **代价 / 可改进的 agent team**：没有 agent team（U2）、分析结果"不是我想要的"（U5），现在给您带来什么代价——您做不了什么？U3 的需求分析团队本身是不是那个"可改进的agent team"，还是只是它被试运行（"来实验"）的那个需求？(unblocks: What problem is solved, Improvable Agent Team, Trial)
- **方法 / 四个问题**：U3 的第三个问题是"用户用什么方法解决"，U10 说用户"不用立刻考虑怎么做"。方法是用户自己解决或使用结果的做法（不同于需求承接方的方案），还是第三个问题应当改写？(unblocks: What method the user uses to solve it, Four Questions, 方法)
- **团队 / 分析需求的人**：U10 "团队应该意识到"、U11 "分析需求的人"是同一批人吗？是您本人还是其他人？(unblocks: What method the user uses to solve it, Who the user is)
- **目标 / 用户收益 / 场景 / 如何用**：U7 要"目标和场景"，U6 要"用户收益""场景""如何用""体验"。目标和用户收益是一回事吗？"如何用"和"体验怎么样"是一个问题还是两个？U13 把场景放进了文档——它属于四个问题中的哪一个？(unblocks: What problem is solved, 目标, User Benefit, Scenario)
- **Blocker / 重新开始**（U4）："当前这个blocker"指哪一个？它和重新开始的起点记录在哪里？"重新开始"是从那里继续，还是从头再来？(unblocks: Process, Blocker)
- **实验 / 持续交流**：U3 的"来实验"是指拿本仓库的需求来试新团队吗？团队的一次运行是否覆盖与用户的整个多轮对话？(unblocks: What method the user uses to solve it, Trial, Team Run)
- **需求的来源与完成**：团队分析的需求是像 U7 那样写在 issue 里的，还是像 U3 那样通过对话获得的，或者两者都有？一个需求什么时候算分析完成？(unblocks: What method the user uses to solve it, Requirement)
- **用户问题**：可以不再把"用户问题"当术语、只保留"需求"吗？(unblocks: What problem is solved, Requirement)
- （给 Interviewer）请确认 U8 是用户原话（它读起来像对 U7 的复述），并确认 U13 列出的文档四项是完整清单还是先想到的几项。(unblocks: What problem is solved, How to make the experience best)
