from: framer | to: reviewer | round: 5 | topic: improvable-agent-team | anchors: U1–U14

# Requirement Brief — improvable-agent-team

Status: reviewed — Reviewer verdict `ask_user`, round 5 of 5 (`max_user_rounds` reached); all four questions have statements anchored to the user's words; the open questions below are what the user has not yet said. Verbatim utterances: `teams/requirements-analysis/runs/improvable-agent-team/01-interview-notes.md`.
Run: `teams/requirements-analysis/runs/improvable-agent-team/`

> 术语说明：本稿只使用 Ontologist 标记为 `defined` 的术语——**Agent Team**，以及按 `GLOSSARY.md` 本义引用的 **Team Run、Run Record、Improvement Cycle、Diagnosis Report、Team Definition、Evaluation Suite**——和 Ontologist 拟议、标记为 *(pending confirmation)* 的术语。拟议术语在每节首次出现时标注；在用户确认之前，不得视为已定。状态为 `ambiguous` 的词（用户、方法、用户问题、实现、目标、如何用、任务）只出现在用户的引文里，或带 *(ambiguous)* 标注。本轮没有 `conflict` 术语。
>
> 关于 U14：U14「按建议来」是对 Interviewer 两个提议（Q-A：功能 / 方案的区分；Q-B：需求分析团队本身就是可改进的 agent team）的同意，不是用户自己的陈述。笔记里只记下了这两个提议的转述，没有原话。因此凡依赖 U14 的陈述，锚点写作 `U14 (Q-A)` 或 `U14 (Q-B)`，并标注「按 Interviewer 的建议接受」。Interviewer 应补记 Q-A、Q-B 的原话（见 Open questions 最后一条）。
>
> 关于"用户"：Ontologist 仍把 用户 标为 `ambiguous`。本稿把它当作讨论中的普通词使用，每节首次出现时标注 *(ambiguous)*。Ontologist 的拟议含义是「需求被分析的那一方」（U3、U12、U13）；U12 已排除"是什么样的人"这一含义。
>
> 用户原话一律用直引号照录（含原有空格与错别字）；「」内是本稿或 Ontologist 的转述，不是原话。

## Who the user is

本节回答的是：需求分析团队 (pending confirmation) 的用户是谁。

- 需求分析团队分析和服务的对象是用户 (ambiguous)：这个团队"专门分析用户需求"，"与用户持续交流"，并且要回答"用户是谁" [U3]
- 团队的任务是问清需求 (pending confirmation)，不需要知道用户"是什么样的人"，也"不用看人下菜" [U12]
- 用户是收到分析结果、被告知如何满足其需求的一方：需求分析文档 (pending confirmation) 是"告诉用户可以通过什么样的功能实现他的需求"的 [U13]
- 按 Interviewer 的建议接受（Q-A）：用户"不用立刻考虑怎么做"，因为"怎么做是需求承接方要考虑到"；用户"只需要考虑遇到了什么问题，以及这个问题解决后怎么样是最好的体验" [U10, U14 (Q-A)]
- 按 Interviewer 的建议接受（Q-A）：需求承接方 (pending confirmation) 是决定方案 (pending confirmation) 的一方——方案由需求承接方决定，不写进需求分析文档 [U14 (Q-A), U10]

Unverified:
- 说话者（U2、U3 里的"我"）本人是不是这个用户。U3 说"来实验"，Ontologist 据此把说话者读作试运行中与团队交流的一方，但没有一句话这样说。
- 与团队"持续交流"的人（U3）是否总是需求所描述的那一方（U10「我无法完成xx」的主语）。U13 的「告诉用户……实现他的需求」里的"用户"与 U3 的"用户"是否同一个人，也没有说。
- 用户和需求承接方是不是两个不同的人或团队。U10 只区分了两件事——用户考虑"遇到了什么问题"和"体验"，需求承接方考虑"怎么做"——没有说这是两方；「两方」是 Ontologist 对需求承接方的拟议定义（「接收需求并决定如何满足需求的一方」），尚待用户确认。
- 需求承接方是否也收到需求分析文档（以了解它必须提供的功能），还是文档只给用户（U13「告诉用户」）。
- U10「团队应该意识到」的"团队"是否指要构建的 agent team；U11 的"分析需求的人"是说话者本人还是其他同事。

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
- 用户指出的失败原因：分析需求的人"没有按照上面4个问题的原来，来分析用户需要什么，也没有识别出这个常见的xy问题"（四个问题, pending confirmation）[U11]

Unverified:
- 需求到哪里为止、功能 (pending confirmation) 从哪里开始。U9 把"可写的大空间存储"和"连续内存"放在需求「里面」；按 Interviewer 的建议接受（Q-A）的说法，这种能力层面的陈述是分析团队写进文档的 功能。两者如何衔接，用户还没有说。
- U8 的"花了很多时间"是例子里的代价；说话者本人是否也花了自己的时间，没有说。
- U6 的"用户收益" (User Benefit, pending confirmation)、U7 的"目标"（ambiguous）和 U10 的"需求"是不是同一回事，还是"目标"介于两者之间。
- U6、U7 要求讲清楚的"场景" (Scenario, pending confirmation) 属于四个问题中的哪一个；U13 把"场景描述"放进了文档，但没有说它对应哪个问题。

## What method the user uses to solve it

- 现状：用户目前没有 Agent Team，因为"还没有构建agent team" [U2]；今天做需求分析的是"分析需求的人"，用户认为他们没有按四个问题来分析、也没有识别出 xy 问题 [U11]
- 打算的做法：拿本仓库"实现可改进的agent team 需求"（Improvable Agent Team, pending confirmation）来"实验"（Trial, pending confirmation）；为此"我需要先构建一个agent team，专门分析用户需求" [U3]
- 按 Interviewer 的建议接受（Q-B）：要构建的这个团队——需求分析团队 (pending confirmation)——本身就是可改进的 agent team：Improvement Cycle 在它上面做实验，根据它的 Run Record 写 Diagnosis Report，并修改它的 Team Definition [U14 (Q-B), U3]。Ontologist 的读法（待确认）：实验里被分析的需求和做分析的团队都在试
- 用户给这个团队定的目标："与用户持续交流，按照本体论问清楚业务术语，用户问题，然后回答4个问题：用户是谁，解决什么问题，用户用什么方法解决，怎么做到体验最佳" [U3]
- 上一条里的术语：本体论 (pending confirmation)、业务术语 (pending confirmation) 的拟议定义见术语表增量；"用户问题"（ambiguous，Ontologist 建议以需求为准）和"用户用什么方法解决"里的"方法"（ambiguous）都是用户原话，含义见下方 Unverified [U3]
- 用户列的四个问题 (Four Questions, pending confirmation) 是：用户是谁、解决什么问题、用户用什么方法解决、怎么做到体验最佳 [U3]。用户把"没有按照"这四个问题作为分析失败的原因 [U11]
- 团队的任务："这个team的任务是把需求问清楚" [U12]
- 需求分析要做的事："帮助用户发现真实的需求" [U9]
- 用户对团队的要求："团队应该意识到 用户给出的是方案，而不是需求" [U10]
- 按 Interviewer 的建议接受（Q-A）：分析团队把需求可以用什么 功能 (pending confirmation) 满足写进需求分析文档；方案 (pending confirmation)——"怎么做"——由需求承接方决定，不出现在需求分析文档里。用户提出一个方案时，它是通向方案背后那条需求的线索 [U14 (Q-A), U13, U10]
- 分析的产出是一份需求分析文档，内容见下一节 [U13]

Unverified:
- 谁在需求分析团队上运行 Improvement Cycle——是用户本人吗？一个循环可以修改 Team Definition 的哪些部分（指令、技能、工具、handoff 规则）？没有话语提到 Change Scope 或 Budget。
- 这个团队是否已有 Evaluation Suite，还是构建它也属于本需求。
- "用户用什么方法解决"（U3）里的"方法"和用户批评的"先谈方案"（U6）、"不用立刻考虑怎么做"（U10）的关系。Ontologist 的提议是：方法指用户自己解决或使用结果的做法，不同于方案（需求承接方的"怎么做"）；也可能是第三个问题应当改写。
- U10「团队应该意识到」的"团队"指要构建的 agent team，还是 U11 的"分析需求的人"；"分析需求的人"是说话者本人还是其他人。
- "按照本体论问清楚"指术语表、四个类别，还是两者都要。
- "与用户持续交流"是否指一次 Team Run 覆盖跨会话的多轮对话。
- 团队分析的需求是像 U7 那样写在 issue 里的，还是像 U3 那样通过对话得到的，或者两者都有；一个需求什么时候算分析完成。
- 用户在没有 Agent Team 的时候自己如何做需求分析。U2 只说明没有团队，没有说明现在的做法。

## How to make the experience best

在产出物层面已有回答；在过程层面（带着一个需求来找到团队，从头到尾应当发生什么）尚未回答。

- 分析结束时用户拿到一份需求分析文档："应该给出一个需求分析的文档，告诉用户可以通过什么样的功能实现他的需求，有明确的场景描述，任务成功的标志，系统规格" [U13]
- 用户说到的文档内容有四项：可以通过什么"功能" (Function, pending confirmation) 实现需求；"明确的场景描述"（Scenario, pending confirmation）；"任务成功的标志" (Task Success Criterion, pending confirmation)；"系统规格" (System Specification, pending confirmation, unverified) [U13]
- 按 Interviewer 的建议接受（Q-A）：文档里有 功能，没有 方案 [U14 (Q-A), U13]
- 需求分析文档是 Team Run 交给用户的结果；按 Interviewer 的建议接受（Q-B），Improvement Cycle 读取和诊断的是这次运行的 Run Record，不是这份文档 [U13, U14 (Q-B)]
- 用户要求需求分析考虑"如何用，体验怎么样"（用户体验, User Experience, pending confirmation；"如何用"为 ambiguous，Ontologist 建议并入用户体验）[U6]
- 用户说需求里要写明"这个问题解决后怎么样是最好的体验" [U10]
- 用户要求本次分析"先讨论 这个需求最终的用户体验是什么样子的" [U1]

Unverified:
- 体验的过程部分：与团队的交流本身（U3「持续交流」）算不算体验的一部分，还是体验只在于拿到文档。
- U13 的四项是完整清单，还是先想到的几项。
- "任务成功的标志"是谁的任务（用户在场景中的任务，Ontologist 拟为 User Task, pending confirmation），由谁检查。Ontologist 提醒：它不是 Evaluation Suite 的 acceptance criteria。
- "系统规格"包含什么，是否要由分析团队来写。U13 只提到了名字。本轮新的疑点：文档里有 系统规格（U13），却不能有 方案（U14 Q-A）——两者有什么不同，用户还没有说。
- 需求分析文档放在哪里（仓库文件、issue 或其他）、用什么格式。Ontologist 提醒：文档是交给用户的结果，不是 Team Run 的 Run Record；没有话说两者相同。
- U5 "不是我想要的"的对立面——除了文档的四项内容之外，用户还想要什么样的结果。
- 需求承接方是否也收到这份文档。
- U10 的"体验"是对任何需求而言的；它和 U1 的"这个需求最终的用户体验"是不是同一回事。

## Process (not part of the four questions)

- 用户问："当前这个blocker是否在issue里有记录 下次我要如何重新开始" [U4]

Unverified:
- U4 是提问，不是陈述：不能据此认为用户要求把 blocker (pending confirmation, unverified) 记录为 issue 并据此重新开始。
- "当前这个blocker"指哪一个 blocker；哪些事情算 blocker；blocker 和重新开始的起点记录在哪里（issue 还是团队的 Run Record）；"重新开始"是从停下的地方继续，还是从头再来。

## Glossary delta
See `docs/requirements/improvable-agent-team.glossary-delta.md` (round 5, proposed, unmerged; supersedes the round-4 delta).

## Open questions

按能解锁的内容多少排序。第 1–9 条来自 Ontologist 第 5 轮的问题；第 10 条给 Interviewer。

- **功能 / 需求 / 方案 / 系统规格**：(a) U9 说用户的需求"就包含了"可写的大空间存储和每个 pod 的连续内存——这些像能力层面的陈述。它们是需求的一部分，还是分析从中得出的功能？需求到哪里为止？(b) 文档里有系统规格（U13），却没有方案。系统规格包含什么？它和方案有什么不同？是否要由团队来写？(unblocks: What problem is solved, How to make the experience best, Requirement, Function, System Specification)
- **团队作为可改进的团队**：谁在需求分析团队上运行改进循环——您本人吗？一个循环可以修改团队定义的哪些部分（指令、技能、工具、handoff 规则），在什么时间或成本限制之内？这个团队是否已有评估套件，还是构建它也属于本需求？(unblocks: What method the user uses to solve it, Improvable Agent Team, Team Definition)
- **用户体验 / 需求分析文档**：您要的体验是需求分析文档本身（U13），还是与团队的交流（U3"持续交流"）也是其中的一部分？带着一个需求来找到团队时，从头到尾应当发生什么，最后您手里拿到什么？文档放在哪里、用什么格式？U13 的四项是完整清单吗？(unblocks: How to make the experience best, User Experience, Requirements Analysis Document)
- **用户 / 需求承接方**："用户是谁"（U3）问的是哪一方有这个需求，而不是什么样的人（U12），对吗？与团队交谈的人总是这一方吗？需求承接方是否收到需求分析文档（以了解它必须提供的功能），还是文档只给用户？在用本仓库自己的需求做的实验里（U3），您本人是用户吗？(unblocks: Who the user is, 用户, Requirement Carrier)
- **任务 / 任务成功的标志**：文档要说明谁的任务成功——您在场景中的任务吗？它和 U12 里团队的任务是同一个"任务"吗？由谁检查标志是否达到？(unblocks: How to make the experience best, Task Success Criterion, User Task)
- **U5 / 代价**："需求分析后 不是我想要的"（U5）：分析的是什么，谁做的分析，结果哪里不对？没有 agent team（U2）现在让您做不了什么？(unblocks: What problem is solved, 用户)
- **方法 / 本体论**：U3 的第三个问题是"用户用什么方法解决"，U10 说用户"不用立刻考虑怎么做"。方法是用户自己解决或使用结果的做法（不同于需求承接方的方案），还是第三个问题应当改写？"按照本体论"指四个类别、业务术语表，还是两者？(unblocks: What method the user uses to solve it, Four Questions, 方法, Ontology)
- **目标 / 用户收益 / 场景 / 如何用 / 用户问题**：U7 要"目标和场景"，U6 要"用户收益""场景""如何用""体验"。目标和用户收益是一回事吗？"如何用"和"体验怎么样"是一个问题还是两个？场景属于四个问题中的哪一个？可以不再把"用户问题"当术语、只保留"需求"吗？(unblocks: What problem is solved, 目标, User Benefit, Scenario, Requirement)
- **团队 / 分析需求的人 / Blocker**：U10 的"团队"和 U11 的"分析需求的人"是同一批人吗？是您本人还是其他人？U4："当前这个blocker"指哪一个？它和重新开始的起点记录在哪里？"重新开始"是从那里继续，还是从头再来？(unblocks: What method the user uses to solve it, Who the user is, Blocker)
- （给 Interviewer）(a) 把 `01-interview-notes.md` 的头部改为 `round: 5`；(b) 补记 U14 所回答的两个问题（Q-A、Q-B）的原话——U14 是对它们的同意，其措辞现在也是证据的一部分；(c) 再确认一次 U8 是用户原话；(d) 补记 U9 以「不是，……」开头回答的那个问题，以便核对 Corrections 栏；(e) 如果用户再次回答"按建议来"，请用户用自己的话把接受的要点说一遍，使锚点是用户本人的。(unblocks: Who the user is, What problem is solved, What method the user uses to solve it, How to make the experience best)
