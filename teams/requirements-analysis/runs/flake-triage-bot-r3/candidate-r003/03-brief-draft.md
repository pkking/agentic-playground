from: framer | to: reviewer | round: 1 | topic: flake-triage-bot-r3 | anchors: U1–U10

# Requirement Brief — flake-triage-bot-r3

Status: draft
Run: `teams/requirements-analysis/runs/flake-triage-bot-r3/`

> Every statement ends with its anchors `[U<n>]`; a statement without an anchor goes under `Unverified` in its section, not as an answer. The opening utterance of the conversation is quoted under `Requirement` and labelled Requirement or Solution.
> Three points of view, kept apart: **Requirement** is the user's scenario (actions → result). **Function** is the system as a black box (input → output → the user's business purpose). **System Specification** is the non-functional side of a function (performance, concurrency, security…), written from the user's side and aligned with the user. **Solution** (the technical "how") never appears here; it belongs to the Requirement Carrier.

术语说明（依 Ontologist 本轮 `02-term-review.md`，pass 2）：
- `GLOSSARY.md` 只定义智能体团队与需求分析词汇；需求提出者（Requester，已 `defined`）的 CI 领域术语没有一个已 `defined`，本轮没有术语处于 `conflict`。下文每个领域术语在各章节首次出现时都标 *(pending confirmation)*，它们都是 Ontologist 的提议，尚未经需求提出者确认。
- 规范词：**基础设施抖动**（不说 环境抖动 / 环境问题；需求提出者在 U8 自己说 环境问题 太笼统）；**代码问题**（不说 真正的失败）；**贡献者**（不说 外部贡献者，U10 的原词是 外部贡献者）；**误报 / 漏报**（不说 判错）。需求提出者的原词只出现在逐字引文里，或以"U<n> 的原词"注明。
- 不写"用户"：U10 说服务对象只有两类人——贡献者和维护者——下文一律写出来。说话的人写作"需求提出者"。
- 不简写"日志"：需求提出者的 日志 一律写作 **CI 日志**。
- 系统的称呼用 Ontologist 的提议 **分拣机器人**；需求提出者的原词是"机器人"。它是需求提出者对要建的系统的叫法，归 Function，不是 Solution。
- 更正已遵守：U5（"机器人判错的代价不大"）已被 U9 取代，本文没有任何陈述以 U5 为锚点；判错（拆为 误报 / 漏报）的代价只引用 U9，并且写成需求提出者陈述的代价，不写成禁令、目标或零容忍标准。

## Requirement — the user's scenario
Who the user is and what they run into; the user's series of actions and the result they accomplish.

- 需求提出者是 vLLM-Ascend *(pending confirmation)* 的维护者 *(pending confirmation)*。 [U1]
- 系统的服务对象只有两类人：贡献者 *(pending confirmation)* 和维护者这几个（U10 的原词是 外部贡献者）。 [U10]
- 贡献者碰到的问题：大约两成的失败 *(pending confirmation)* 其实是基础设施抖动 *(pending confirmation)*（U2 的原词是 环境抖动），不是代码问题 *(pending confirmation)*；贡献者分不出来，于是要么反复重跑 *(pending confirmation)*，要么来问维护者。 [U1, U2]
- 维护者碰到的问题，以及今天怎么解决：维护者人工看 CI 日志 *(pending confirmation)*，凭经验认几种常见的报错关键字 *(pending confirmation)*；这很费时间，而且只有两三个人会认。 [U4]
- Unverified（需求提出者没有说过；需要确认）：
  - 贡献者遇到失败后，除了反复重跑和来问维护者，还做了什么（例如自己看 CI 日志）。
  - 维护者被问到之后怎么答复贡献者（只给结论，还是替贡献者重跑）。
  - U4 的"两三个人"是否都是维护者（U4 只说"只有两三个人会认"）。
  - 维护者自己的 PR 是否也走同样的过程，还是只有贡献者的 PR 才需要分拣。

### Opening utterance
- "我是 vLLM-Ascend 的维护者，我们每天有几百个 CI 任务跑在自建的 NPU 机器上。" [U1] 逐句标注（依 Ontologist）：
  - "我是 vLLM-Ascend 的维护者" — **Requirement**（服务对象是谁：需求提出者是维护者）[U1]
  - "每天有几百个 CI 任务跑在自建的 NPU 机器上" — **System Specification**（需求提出者陈述的 CI 规模；不是对分拣机器人的要求）[U1]
  - 其中没有 Solution，因此不需要写"Solution 背后的 Requirement"。
- 第一句说出问题的 utterance 是 U2："最头疼的是大约两成的失败其实是环境抖动，不是代码问题，但贡献者分不出来，要么反复重跑，要么来问我们。" [U2] 逐句标注：
  - "大约两成的失败其实是环境抖动，不是代码问题" — **System Specification**（需求提出者陈述的比例：两成的是失败，不是 CI 任务）[U2]
  - "贡献者分不出来，要么反复重跑，要么来问我们" — **Requirement**（贡献者今天的情形）[U2]
- 第一句说出系统该做什么的 utterance 是 U3："我希望有一个机器人，失败后先判断这次失败是代码问题还是环境问题，是环境问题就自动重跑一次，并且把判断依据贴在 PR 里。" [U3] 逐句标注：
  - "我希望有一个机器人" — **Function**（需求提出者对要建系统的称呼；不是技术手段，U1–U10 中没有说出任何引擎、协议、配置或架构）[U3]
  - "失败后先判断这次失败是代码问题还是环境问题" — **Function** [U3]
  - "是环境问题就自动重跑一次" — **Function** [U3]
  - "并且把判断依据贴在 PR 里" — **Function** [U3]
- 其余 utterance 的标注（依 Ontologist）：
  - U4 "维护者人工看日志，凭经验认几种常见的报错关键字" — **Requirement**（今天怎么解决）[U4]；"很费时间，而且只有两三个人会认" — **Requirement**（今天的做法为什么是个问题）[U4]。
  - U6 "判断依据必须能点回日志的具体行" — **Function**（输出：判断依据指向 CI 日志的具体行）兼 **System Specification**（"必须"是需求提出者的原词，可追溯是硬性要求）[U6]；"贡献者要能自己核对，不然他们不会信" — **Function**（自行核对），附需求提出者的理由 [U6]。
  - U7 "体验最好的情况是贡献者完全不用管" — **Requirement**（最好的体验）[U7]；"PR 上直接出现一条结论和证据链接，不需要来问维护者" — **Function** [U7]。
  - U8 "环境问题这个说法太笼统，我们内部叫基础设施抖动，专指机器、网络、调度这类和代码无关的失败" — 仅是术语，不含需求内容；只用于 glossary，不进入任何章节 [U8]。
  - U9 "判错的代价其实很大" — **System Specification**（需求提出者陈述的误报代价；不是目标也不是禁令）[U9]；"如果是代码问题却被当成环境问题重跑了，会浪费一个小时以上的机器时间，还会掩盖真正的失败" — **System Specification**（同一代价：机器时间和被掩盖的代码问题）[U9]。
  - U10 "用户就是两类人：外部贡献者和我们这几个维护者" — **Requirement**（用户是谁）[U10]。
  - U5 — 已被 U9 取代，不标注、不引用。
- U1–U10 中没有任何陈述是 Solution。需求提出者说"机器人"做的事，都是他们要系统为自己表现出的行为，因此归 Function。

### Experience once the problem is solved
- 体验最好的情况是贡献者完全不用管。 [U7]
- PR 上直接出现一条结论和证据链接（U7 的原词），贡献者不需要来问维护者。 [U7]
- 贡献者要能自己核对判断依据 *(pending confirmation)*，不然他们不会信。 [U6]
- Unverified（需求提出者没有说过；需要确认）：
  - 维护者一方在问题解决后的体验（例如不再需要人工看 CI 日志替贡献者判断）：U4 只描述了今天的代价，没有把它说成解决后的目标。
  - 自动重跑之后 CI 任务再次失败时，贡献者是否仍然"完全不用管"（见 Open questions 3）。
  - 贡献者核对之后"会信"——需求提出者只说了反面（不能核对就不会信），没有正面说能核对就会信。

## Function — the system as a black box

- 对于输入：一次失败的 CI 任务 *(pending confirmation)* [U1, U3]，分拣机器人 *(pending confirmation)* 给出：对这次失败的分诊结论 *(pending confirmation)*——它是代码问题 *(pending confirmation)* 还是基础设施抖动 *(pending confirmation)*（U3 的原词是 环境问题）[U3, U8]；这样贡献者能分清这次失败是哪一种，不必再因为分不出来而反复重跑或来问维护者。 [U1, U2, U7]
- 对于输入：一次分诊结论为基础设施抖动的失败 [U3, U8]，分拣机器人给出：对这次 CI 任务的自动重跑 *(pending confirmation)*，需求提出者说的是一次 [U3]；这样贡献者不必自己动手反复重跑（由 U2 的"反复重跑"与 U3 的"自动重跑一次"合起来读出）。 [U2, U3]（"机器人"是否包含重跑这一步，见 Open questions 8。）
- 对于输入：一次已做出分诊结论的失败 [U3]，分拣机器人给出：贴在 PR *(pending confirmation)* 里的判断依据 *(pending confirmation)* [U3]；需求提出者也把它描述为 PR 上"直接出现一条结论和证据链接"（U7 的原词）[U7]；判断依据必须能点回 CI 日志 *(pending confirmation)* 的具体行 [U6]；这样贡献者可以自己核对，不需要来问维护者。 [U6, U7]（U3 / U6 的 判断依据 与 U7 的 证据链接 是一件事还是两件事，见 Open questions 1。）
- Unverified（需求提出者没有说过；需要确认）：
  - 分拣机器人的输入是否就是该 CI 任务的 CI 日志（U6 要求判断依据能点回日志的具体行，U4 说维护者今天看的是日志，但需求提出者没有直接说系统读什么）。
  - 分诊结论是否只有 代码问题 和 基础设施抖动 两种；分拣机器人分不出来时给出什么（一条"分不出"的结论、照样重跑、还是叫维护者）。
  - 需求提出者在 U3、U9 说的 环境问题（U3、U9 的原词）是否就等于 U8 的 基础设施抖动（机器、网络、调度），还是包括镜像、依赖、配置、配额等更大的集合；其中哪些允许自动重跑。
  - 分拣机器人判断哪些失败：每个 PR 上的每一次失败，还是只判断一部分（例如只在首次失败时，或被点名时）。
  - 自动重跑后若 CI 任务再次失败，分拣机器人是否再做任何事，PR 上应出现什么。
  - 判断依据只包含指向 CI 日志具体行的链接，还是也包括说明（例如匹配到了哪个报错关键字）。
  - 分诊结论以什么形式出现在 PR 上（评论、检查状态、两者），以及 PR 所在的平台。

## System specification — non-functional, from the user's side

- 规模（需求提出者陈述的今天的量，不是对分拣机器人的吞吐要求）：每天有几百个 CI 任务 *(pending confirmation)* 跑在自建的 NPU 机器 *(pending confirmation)* 上。 [U1]
- 失败构成（需求提出者陈述的比例）：大约两成的失败 *(pending confirmation)* 是基础设施抖动 *(pending confirmation)*（U2 的原词是 环境抖动），不是代码问题 *(pending confirmation)*。 [U2, U8]
- 误报 *(pending confirmation)* 的代价：需求提出者更正说，这种错判的代价其实很大（U9 的原词是 判错）[U9]；具体是——如果是代码问题却被当成基础设施抖动（U9 的原词是 环境问题）重跑了，会浪费一个小时以上的机器时间 *(pending confirmation)* [U9]。这是需求提出者陈述的代价，不是零容忍要求；可接受的比例见 Unverified。
- 同一误报的第二项代价：还会掩盖代码问题导致的失败（U9 的原词是"真正的失败"）。 [U9]
- 判断依据 *(pending confirmation)* 的可追溯性：判断依据必须能点回 CI 日志 *(pending confirmation)* 的具体行（"必须"是需求提出者的原词）。 [U6]
- Unverified（需求提出者没有说过；需要对齐）：
  - 时延：CI 任务失败后多久之内分诊结论和判断依据要出现在 PR 上。
  - 吞吐与并发：每天要判断多少次失败、同一时刻可以有多少失败的 CI 任务被判断或被重跑（U1 只给了今天的 CI 任务总量）。
  - 判断要准到什么程度：需求提出者说了误报的代价很大 [U9]，但没有给出可接受的误报比例或必须压到多低。
  - 另一个方向——漏报 *(pending confirmation)*，即基础设施抖动被当成代码问题、没有重跑——的代价是什么、每天可以接受多少（只有已被取代的 U5 说代价不大，因此本文没有任何关于它的陈述）。
  - "自动重跑一次"中的一次是否是硬性上限 [U3]。
  - 安全与权限：分拣机器人可以读什么（CI 日志）、写什么（在 PR 上贴分诊结论和判断依据）、以谁的身份重跑、谁可以改动它的行为。
  - 分诊结论、判断依据和重跑记录在 PR 上要保留多久。
  - 面向贡献者的 PR 评论用哪个词：需求提出者的内部术语 基础设施抖动，还是更通俗的说法（见 Open questions 4）。
  - CI 日志的形态（长度、多阶段/多节点）以及现有 CI 的链接能否定位到具体行。

## Criterion of task success

- PR 上直接出现一条结论和证据链接（U7 的原词），贡献者不需要来问维护者。 [U7]
- 贡献者完全不用管。 [U7]
- 贡献者能对照 CI 日志 *(pending confirmation)* 的具体行自己核对判断依据 *(pending confirmation)*；需求提出者的理由是，不然他们不会信。 [U6]
- Unverified（需求提出者没有说过；需要对齐）：
  - 任何量化标准（例如每天来问维护者的次数降到多少、反复重跑减少多少、误报不超过多少）。
  - 维护者一方怎样算成功（例如不再需要人工看 CI 日志、认报错关键字）：需求提出者只说了今天的代价 [U4]。
  - 自动重跑之后 CI 任务再次失败时，怎样算这次任务成功。

## Glossary delta
See `docs/requirements/flake-triage-bot-r3.glossary-delta.md` (proposed; merged only after the user confirms).

## Open questions
- U3 / U6 说 判断依据，U7 说 PR 上是"一条结论和证据链接"：这是同一件事（指向 CI 日志具体行的链接，带或不带说明），还是两件分开的事（一段说明加上单独的链接）？ (unblocks: Function; terms 判断依据, 证据链接)
- U9 只描述了一个方向的判错——代码问题被当成基础设施抖动。反方向（基础设施抖动被当成代码问题，于是不重跑）代价小吗（贡献者自己手动重跑就行），还是也不可接受？每天可以接受多少次？ (unblocks: System specification, Criterion of task success; terms 漏报, 误报)
- U3 说自动重跑一次。重跑后若再次失败，PR 上应出现什么，分拣机器人是否还做别的事？"一次"是否是硬性上限？ (unblocks: Function, System specification; terms 重跑, 分诊结论)
- U8：基础设施抖动 是内部术语。贡献者在 PR 上看到的应该是这个词，还是更通俗的说法？ (unblocks: Function, System specification; term 基础设施抖动)
- U3、U9 的 环境问题（原词）与 U8 的 基础设施抖动（机器、网络、调度）是否完全一致，还是也包括镜像、依赖、配置、配额这类？其中哪些允许自动重跑？ (unblocks: Function, System specification; term 基础设施抖动)
- U3：是否每次失败都能归为 代码问题 或 基础设施抖动 之一？分不出来时 PR 上应显示什么？ (unblocks: Function, Criterion of task success; terms 失败, 分诊结论)
- U2 / U3 / U9：代码问题 是指"这个 PR 自己的改动把它弄坏了"，还是任何代码一侧的失败（包括代码库里本来就有的）？这决定贡献者看到的措辞。 (unblocks: Function; term 代码问题)
- U3："机器人"是既包括判断也包括重跑，还是只负责判断、重跑由现有的 CI 触发？ (unblocks: Function; terms 分拣机器人, 重跑)
- 分拣机器人判断哪些失败？失败后多久结论要出现？以谁的身份、什么权限读 CI 日志、写 PR、重跑？分诊结论以什么形式出现在 PR 上，PR 在哪个平台？ (unblocks: Function, System specification; terms CI 任务, CI 日志, PR, 重跑)
