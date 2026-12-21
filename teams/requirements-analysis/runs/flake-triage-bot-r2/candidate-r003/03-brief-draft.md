from: framer | to: reviewer | round: 1 | topic: flake-triage-bot-r2 | anchors: U1–U10

# Requirement Brief — flake-triage-bot-r2

Status: draft
Run: `teams/requirements-analysis/runs/flake-triage-bot-r2/`

> Every statement ends with its anchors `[U<n>]`; a statement without an anchor goes under `Unverified` in its section, not as an answer. The opening utterance of the conversation is quoted under `Requirement` and labelled Requirement or Solution.
> Three points of view, kept apart: **Requirement** is the user's scenario (actions → result). **Function** is the system as a black box (input → output → the user's business purpose). **System Specification** is the non-functional side of a function (performance, concurrency, security…), written from the user's side and aligned with the user. **Solution** (the technical "how") never appears here; it belongs to the Requirement Carrier.

术语说明（依 Ontologist 本轮术语审查）：
- `GLOSSARY.md` 只定义智能体团队与需求分析词汇，用户所说的 CI 领域术语没有一个已 `defined`；本轮没有术语处于 `conflict`。下文每个领域术语在各自章节首次出现时都标 *(待确认)*，它们都是 Ontologist 的提议，尚未经用户确认。
- 采用的规范词：贡献者（不说 外部贡献者）；基础设施抖动（不说 环境问题 / 环境抖动）；"代码问题导致的失败"（不说 真正的失败）。用户原词 环境问题 / 环境抖动 只出现在逐字引文里，或用于指称"用户说过的那个词"，不作为已定术语。
- 保留字不混用：CI 日志 不简写为 日志（glossary 把 log 留给 Run Record）；机器人给出的输出叫 结论，不叫 Verdict（glossary 把 Verdict 留给候选的裁决）。
- 更正已遵守：U5（"机器人判错的代价不大"）已被 U9 取代，本文没有任何陈述以 U5 为锚点；判错的代价只引用 U9。

## Requirement — the user's scenario
Who the user is and what they run into; the user's series of actions and the result they accomplish.

- 用户是谁：需求提出者（Requester）是 vLLM-Ascend 项目的维护者 *(待确认)* [U1]；用户只有两类人——贡献者 *(待确认)* 和维护者 *(待确认)* 这几个人 [U10]。
- 用户所处的规模（用户陈述的背景事实，不是对系统提出的要求）：每天有几百个 CI 任务 *(待确认)* 跑在自建的 NPU 机器 *(待确认)* 上 [U1]。
- 贡献者碰到的问题：大约两成的失败 *(待确认)* 其实是基础设施抖动 *(待确认)*，不是代码问题 *(待确认)* [U2]；但贡献者分不出这次失败是哪一种，于是要么反复重跑 *(待确认)*，要么来问维护者 [U2]。
- 维护者碰到的问题：现在的做法是维护者人工看 CI 日志 *(待确认)*，凭经验认几种常见的报错关键字 *(待确认)*；这很费时间，而且只有两三个维护者会认 [U4]。
- 贡献者今天自己核对结论的方式：贡献者要能自己核对，不然他们不会信 [U6]。
- Unverified（用户没有说过；需要确认）：
  - 贡献者遇到失败后，除了反复重跑和来问维护者，还做了什么（例如自己看 CI 日志）。
  - 维护者被问到之后怎么答复贡献者（只给结论，还是替贡献者重跑）。
  - 贡献者与维护者在使用上的差别：维护者自己的 PR 是否也走同样的过程。

### Opening utterance
- "我是 vLLM-Ascend 的维护者，我们每天有几百个 CI 任务跑在自建的 NPU 机器上。" [U1] — read as: 既不是 Requirement 也不是 Solution。按 Ontologist 的逐句分类，两句都是 context：第一句说明需求提出者是维护者 *(待确认)*，第二句是规模事实（上文按背景事实引用）。其中没有 Solution，因此不需要写"Solution 背后的 Requirement"。
- 第一句说出问题的 utterance 是 U2："最头疼的是大约两成的失败其实是环境抖动，不是代码问题，但贡献者分不出来，要么反复重跑，要么来问我们。" [U2] 逐句标注：
  - "大约两成的失败其实是环境抖动，不是代码问题" — context（问题事实：失败中基础设施抖动所占的比例）[U2]
  - "贡献者分不出来，要么反复重跑，要么来问我们" — **Requirement** [U2]
- 第一句说出系统该做什么的 utterance 是 U3："我希望有一个机器人，失败后先判断这次失败是代码问题还是环境问题，是环境问题就自动重跑一次，并且把判断依据贴在 PR 里。" [U3] 逐句标注：
  - "我希望有一个机器人" — 对要建系统的称呼，不是 Solution（用户没有说出任何引擎、协议、配置或架构）[U3]
  - "失败后先判断这次失败是代码问题还是环境问题" — **Function** [U3]
  - "是环境问题就自动重跑一次" — **Function** [U3]
  - "并且把判断依据贴在 PR 里" — **Function** [U3]
- U1–U10 中没有任何陈述是 Solution。"机器人"是用户对系统的叫法，用户说它做的事都是要系统为他们表现出的行为，因此归 Function。
- 其余 utterance 的标注（依 Ontologist）：U9 三句均为 **System Specification**（判错的代价大；代码问题被当成环境问题重跑会浪费一个小时以上的机器时间；还会掩盖代码问题导致的失败；用户原词是"真正的失败"）[U9]；U6 "判断依据必须能点回日志的具体行" 为 **System Specification**，"贡献者要能自己核对，不然他们不会信" 为 Requirement（理由）[U6]；U7 "体验最好的情况是贡献者完全不用管……不需要来问维护者" 为 **Requirement**，"PR 上直接出现一条结论和证据链接" 为 **Function** [U7]；U4 两句为当前做法及其代价（context，不是新系统的 Solution）[U4]；U8 两句为术语定义（规范词为基础设施抖动，专指机器、网络、调度这类和代码无关的失败）[U8]；U10 为 context（用户是谁）[U10]。

### Experience once the problem is solved
- 体验最好的情况是贡献者完全不用管，不需要来问维护者 [U7]。
- 贡献者能自己核对机器人给出的结论，因此会信它 [U6]。
- Unverified：维护者一方在问题解决后的体验（例如不再需要人工看 CI 日志替贡献者判断）用户没有作为"体验"说出来；U4 只描述了今天的代价 [U4]。

## Function — the system as a black box
- 对于用户的输入：一次失败的 CI 任务 *(待确认)* [U3]，系统给出：对这次失败的判断 *(待确认)*——它是代码问题 *(待确认)* 还是基础设施抖动 *(待确认)* [U3, U8]；这样贡献者能分清这次失败是哪一种，不必再因为分不出来而反复重跑或来问维护者 [U2, U7]。
- 对于用户的输入：一次被判断为基础设施抖动的失败 [U3, U8]，系统给出：对这次 CI 任务的一次自动重跑 *(待确认)* [U3]；这样贡献者不必自己动手重跑（由 U2 的"反复重跑"与 U3 的"自动重跑"合起来读出）[U2, U3]。
- 对于用户的输入：一次已做出判断的失败 [U3]，系统给出：贴在 PR *(待确认)* 里的判断依据 *(待确认)* [U3]，在 PR 上表现为一条结论 *(待确认)* 和证据链接 *(待确认)* [U7]；这样贡献者可以自己核对，不需要来问维护者 [U6, U7]。（判断依据与证据链接是否为同一事物，见 Unverified。）
- 系统必须识别的类别范围：基础设施抖动 *(待确认)* 专指机器、网络、调度这类和代码无关的失败 [U8]。
- Unverified（用户没有说过；需要确认）：
  - 系统的输入是否就是该 CI 任务的 CI 日志（U6 要求判断依据能点回日志的具体行，U4 说维护者今天看的是日志，但用户没有直接说系统读什么）。
  - 每一次失败是否只有代码问题和基础设施抖动两种结论；系统分不出来时输出什么（一条"分不出"的结论、照样重跑、还是叫维护者）。
  - 用户在 U3、U9 说的 环境问题 是否就等于 U8 的基础设施抖动（机器、网络、调度），还是包括镜像、依赖、配置、配额等更大的集合；其中哪些允许自动重跑。
  - 系统判断哪些失败：每个 PR 上的每一次失败，还是只判断一部分（例如只在首次失败时，或被打标签时）。
  - 自动重跑后若再次以基础设施抖动失败，系统是再重跑一次，还是停下来在 PR 上贴出结论。
  - 判断依据只包含指向 CI 日志具体行的证据链接，还是也包括说明（例如匹配到了哪个报错关键字）；U3 的 判断依据 与 U7 的 证据链接 是同一事物还是整体与部分。
  - 结论以什么形式出现在 PR 上（评论、检查状态、两者），以及 PR 所在的平台。

## System specification — non-functional, from the user's side
- 判错的代价：用户说判错 *(待确认)* 的代价其实很大 [U9]。（这是用户陈述的代价，不是零容忍要求；可接受的判错比例见 Unverified。）
- 判错代价的具体内容：如果是代码问题却被当成环境问题（即基础设施抖动）重跑了，会浪费一个小时以上的机器时间 *(待确认)* [U9]。
- 同一判错的第二项代价：还会掩盖代码问题导致的失败 [U9]。
- 判断依据的质量：判断依据 *(待确认)* 必须能点回 CI 日志 *(待确认)* 的具体行 [U6]。
- 自动重跑的次数：用户说的是自动重跑**一次** [U3]；这是否是硬性上限见 Unverified。
- Unverified（用户没有说过；需要确认）：
  - 系统要应对的量：用户只陈述了今天的规模（每天几百个 CI 任务 [U1]），没有提出吞吐、时延或"失败后多久内结论要出现在 PR 上"的要求。
  - 判断要准到什么程度：用户说判错的代价很大 [U9]，但没有给出可接受的判错比例或必须压到多低。
  - 另一个方向的判错——基础设施抖动被当成代码问题、没有重跑——今天是否发生、对贡献者的代价是什么、是否可以接受。
  - "一次"是否是自动重跑的硬性上限 [U3]。
  - 并发：同一时刻可以有多少失败的 CI 任务被判断或重跑。
  - 安全与权限：系统可以读什么（CI 日志）、写什么（PR 上贴结论），以谁的身份重跑，谁可以改动它的行为。
  - 结论、判断依据和重跑记录在 PR 上要保留多久。

## Criterion of task success
- 贡献者不需要来问维护者 [U7]。
- 贡献者完全不用管 [U7]。
- 贡献者能自己核对结论，并且信它 [U6]。
- Unverified（用户没有说过；需要确认）：
  - 可度量的成功标准（判断正确的比例、从失败到结论出现在 PR 上的时间、人工重跑和维护者提问的减少量）。
  - "维护者不再花时间人工看 CI 日志替贡献者认报错关键字"是否也算成功标准——U4 只说了今天很费时间，用户没有把它说成对系统的要求 [U4]。

## Glossary delta
See `flake-triage-bot-r2.glossary-delta.md` (proposed; merged only after the user confirms).

## Open questions
- 每一次失败是否只能归为代码问题或基础设施抖动两种？系统分不出来时应该怎么办：贴一条"分不出"的结论、照样重跑、还是叫维护者？(unblocks: Function, Criterion of task success; terms 失败, 判断, 结论)
- 你在 U3 和 U9 说 环境问题，在 U8 说这个词太笼统、精确的说法是基础设施抖动（机器、网络、调度）。系统应该只把这三类当作可自动重跑的，还是也包括其他环境原因（镜像、依赖、配置、配额）？其中哪些允许自动重跑？(unblocks: Function, System specification; term 基础设施抖动)
- U9 描述的是代码问题被误判并重跑。反过来，基础设施抖动被误判为代码问题：今天会发生吗？对贡献者的代价是什么？可以接受吗？(unblocks: System specification; term 判错)
- 你说自动重跑一次。一次是硬性上限吗？如果重跑后再次以基础设施抖动失败，系统应该再重跑，还是停下来在 PR 上贴出结论？(unblocks: Function, System specification; term 重跑)
- 你要求判断依据能点回 CI 日志的具体行（U6）。它还应该包含别的内容吗，例如匹配到了哪个报错关键字或一段说明？U7 的 证据链接 和 U3 的 判断依据 是同一件事，还是其中一部分？(unblocks: Function, System specification; terms 判断依据, 证据链接)
- 你们的 PR 在哪个平台？结论以什么形式出现，才能让贡献者"完全不用管"（U7）：PR 评论、检查状态，还是两者都要？(unblocks: Function, Criterion of task success; term PR)
- 系统应该判断每个 PR 上的每一次失败，还是只判断一部分（例如只在首次失败时，或打了标签时）？(unblocks: Function; term 判断)
- 每天有几百个 CI 任务（U1）。失败后多久结论必须出现在 PR 上？同时可以有多少失败等着判断？考虑到判错的代价（U9），可接受的判错比例是多少？(unblocks: System specification, Criterion of task success; terms CI 任务, 判错)
- 系统以谁的身份、什么权限读取 CI 日志、在 PR 上贴结论、触发重跑？谁可以改动它的判断方式？(unblocks: System specification; terms CI 日志, PR, 重跑)
- 主题名叫 flake-triage-bot，但你从没说过"flake"。flake 和基础设施抖动是一回事吗？团队该用哪个词？(unblocks: Glossary delta; term 基础设施抖动)
