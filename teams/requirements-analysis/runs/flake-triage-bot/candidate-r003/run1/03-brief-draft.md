from: framer | to: reviewer | round: 1 | topic: flake-triage-bot | anchors: U1–U10

# Requirement Brief — flake-triage-bot

Status: draft (round 1, awaiting Reviewer)
Run: `teams/requirements-analysis/runs/flake-triage-bot/`

> Every statement ends with its anchors `[U<n>]`; a statement without an anchor goes under `Unverified` in its section, not as an answer. The opening utterance of the conversation is quoted under `Requirement` and labelled Requirement or Solution.
> Three points of view, kept apart: **Requirement** is the user's scenario (actions → result). **Function** is the system as a black box (input → output → the user's business purpose). **System Specification** is the non-functional side of a function (performance, concurrency, security…), written from the user's side and aligned with the user. **Solution** (the technical "how") never appears here; it belongs to the Requirement Carrier.

> 更正说明：U5（"机器人判错的代价不大"）已被 U9 取代（Corrections: U9 replaces U5）。本文没有任何陈述以 U5 为锚点；判错的代价只引用 U9。
>
> 术语说明：`GLOSSARY.md` 里没有任何 CI 领域的术语，Ontologist 本轮没有把任何领域术语标为 `defined`，也没有 `conflict`。下文的领域术语都是 Ontologist 的提议名，每节首次出现处标 *(pending confirmation)*。唯一的例外是 **基础设施抖动**：用户在 U8 里自己说"环境问题"这个说法太笼统，内部叫"基础设施抖动"，所以这个词的身份不需要再确认 *(term fixed by user, U8)*；它的范围（除了机器、网络、调度之外还包括什么）还没有对齐，见 Open questions 第 1 条。
>
> 规范写法：贡献者（不写"外部贡献者"，U10 的"外部贡献者"和 U2 的"贡献者"是同一类人，因为用户说用户只有两类）；基础设施抖动（不写"环境问题 / 环境抖动"——用户的这几个原词只出现在引号里）；代码问题导致的失败（不写"真正的失败"）；CI 日志（不写"日志"，以免和词汇表里 Run Record 的避用词混淆）；结论（不是词汇表里的 Verdict）。"flake"、"triage" 用户从未说过，本文不作为术语使用。
>
> U9 的判错代价、U4 的"很费时间"、U6 的"不然他们不会信"，都是用户说出的代价和顾虑。本稿照此写成代价和顾虑，不改写成禁止、指标或零容忍的标准。
>
> 用户原话一律用直引号照录；其余是转述。

## Requirement — the user's scenario

- 用户是谁：Requester 是 vLLM-Ascend 的维护者 *(pending confirmation)* [U1]；用户只有两类——贡献者 *(pending confirmation)* 和"我们这几个"维护者 *(pending confirmation)* [U10]。
- 工作规模（今天的事实，不是对系统的要求）：每天有几百个 CI 任务 *(pending confirmation)* 跑在自建的 NPU 机器 *(pending confirmation)* 上 [U1]。
- 贡献者遇到的事：大约两成的失败 *(pending confirmation)* 其实是基础设施抖动 *(term fixed by user, U8)*，不是代码问题 *(pending confirmation)*；贡献者分不出来，于是要么反复重跑 *(pending confirmation)*，要么来问维护者 [U2]。
- 维护者遇到的事：现在的做法是维护者人工看 CI 日志 *(pending confirmation)*，凭经验认几种常见的报错关键字 *(pending confirmation)*；这很费时间，而且只有两三个人会认 [U4]。（这是用户对今天做法及其代价的描述，不是为新系统选的技术手段。）
- 目标场景（贡献者一侧）：一个 CI 任务失败 → 贡献者完全不用管 → PR *(pending confirmation)* 上直接出现一条结论 *(pending confirmation)* 和证据链接 *(pending confirmation)* → 贡献者不需要来问维护者 [U7]。
- 贡献者要能自己核对结论：这是一种判断依据 *(pending confirmation)* 必须提供的能力，不是要贡献者去做的步骤——用户在 U7 里要的是贡献者"完全不用管" [U6, U7]。用户说，如果不能自己核对，贡献者不会信 [U6]。

### Opening utterance

- "我是 vLLM-Ascend 的维护者，我们每天有几百个 CI 任务跑在自建的 NPU 机器上。" [U1] — read as: 既不是 Requirement 也不是 Solution（两条都是 context）。逐句标注：
  - "我是 vLLM-Ascend 的维护者" — context（说明 Requester 的身份是维护者）[U1]。
  - "每天有几百个 CI 任务跑在自建的 NPU 机器上" — context（规模事实）[U1]。
  - 结论：U1 里没有 Requirement、Function、System Specification 或 Solution；两条 context 只作为背景写在上面，不写成对系统的要求。
- 第一条说出问题的话语是 U2："最头疼的是大约两成的失败其实是环境抖动，不是代码问题，但贡献者分不出来，要么反复重跑，要么来问我们。" 逐句标注：
  - "大约两成的失败其实是环境抖动，不是代码问题" — context（问题事实；"环境抖动"即基础设施抖动 [U8]）[U2]。
  - "贡献者分不出来，要么反复重跑，要么来问我们" — **Requirement** [U2]。
- 第一条说出系统应该做什么的话语是 U3："我希望有一个机器人，失败后先判断这次失败是代码问题还是环境问题，是环境问题就自动重跑一次，并且把判断依据贴在 PR 里。" read as: **Function**，不是 Solution。逐句标注：
  - "失败后先判断这次失败是代码问题还是环境问题" — **Function**（"环境问题"在这里指基础设施抖动 [U8]）[U3]。
  - "是环境问题就自动重跑一次" — **Function** [U3]。
  - "把判断依据贴在 PR 里" — **Function** [U3]。
  - 结论："机器人"是用户对要建的系统的叫法，不是技术手段；U3 的每一句都是用户要系统为他们表现出的行为。U1–U10 里没有任何一句是 Solution（用户没有说出引擎、协议、配置或架构），因此没有"Solution 背后的 Requirement"需要补写；三句 Function 写入下文 Function 节。
- U8（"环境问题这个说法太笼统，我们内部叫'基础设施抖动'，专指机器、网络、调度这类和代码无关的失败。"）是术语定义，不是 Requirement / Function / System Specification / Solution：它确定了规范术语，其内容写在术语说明和 glossary delta 里，不写入 Function 节 [U8]。

### Experience once the problem is solved

- 体验最好的情况是贡献者完全不用管：PR 上直接出现一条结论和证据链接，贡献者不需要来问维护者 [U7]。
- 贡献者能自己核对结论（用户说，不然他们不会信）[U6]。

## Function — the system as a black box

- 对于用户的输入：一次失败（一个 CI 任务没有通过）[U3]，系统给出：对这次失败的判断 *(pending confirmation)*——它是代码问题还是基础设施抖动 [U3, U8]；这样贡献者可以分清两者，不必再反复重跑，也不用来问维护者 [U2, U7]。
- 对于用户的输入：判断为基础设施抖动的失败 [U3, U8]，系统给出：自动重跑一次 [U3]；这样贡献者不必自己反复重跑 [U2, U3]。
- 对于用户的输入：一次失败的判断 [U3]，系统给出：贴在 PR 里的判断依据 *(pending confirmation)* [U3]；PR 上直接出现一条结论和证据链接 *(pending confirmation)* [U7]；这样贡献者不需要来问维护者 [U7]。
  - 这里是三件分别说出的事，本文不断言它们如何组合：判断依据贴在 PR 里 [U3]；PR 上出现一条结论和证据链接 [U7]；判断依据必须能点回 CI 日志的具体行（这是对判断依据的质量要求，写在 System Specification 节）[U6]。证据链接是否就是判断依据的全部，还是其中一部分，用户没有说（见 Unverified）。
- Unverified (the user has not said it; to align):
  - 是否每个失败要么是代码问题、要么是基础设施抖动；系统分不出来的时候给出什么（一条"分不清"的结论、照样重跑，还是叫维护者）。
  - 基础设施抖动之外的环境原因（例如镜像损坏、依赖缺失、配置错误）要不要由系统判断，哪些可以自动重跑。
  - 系统是对每个 PR 上的每个失败都自动判断，还是只判断其中一些（例如只在第一次失败时，或只在打了标签时）。
  - 重跑的对象是什么：只重跑失败的那个 CI 任务，还是这个 PR 的全部 CI 任务。
  - 重跑之后再次以基础设施抖动失败时，系统是再重跑，还是停下来在 PR 上贴出结论。
  - 判断依据除了指向 CI 日志的具体行之外，是否还包含别的内容（例如匹配到的报错关键字、一段说明）；证据链接是否就是判断依据的全部。
  - 结论在 PR 上以什么形式出现（评论、检查状态、两者都有，还是别的），以及 PR 所在的平台。

## System specification — non-functional, from the user's side

- 判错的代价：用户说，机器人判错 *(pending confirmation)* 的代价其实很大 [U9]。
- 其中一个方向的代价：如果是代码问题却被当成基础设施抖动重跑了，会浪费一个小时以上的机器时间 *(pending confirmation)* [U9]。
- 同一方向的第二个代价：还会掩盖代码问题导致的失败 [U9]。
- 判断依据的质量：判断依据必须能点回 CI 日志 *(pending confirmation)* 的具体行 [U6]。
- 自动重跑的次数：用户说的是自动重跑"一次" [U3]；这是不是硬性上限，用户没有说（见 Unverified）。
- Unverified (the user has not said it; to align):
  - 系统要承受的量：用户说了今天的规模（每天几百个 CI 任务 [U1]），但没有说系统必须在多长时间内给出结论、允许同时处理多少个失败。
  - 判断要多准：用户说了判错的代价很大 [U9]，但没有给出可以接受的判错比例（例如每天或每百个失败中多少个以内）。
  - 另一个方向的判错——基础设施抖动被当成代码问题——今天会不会发生、对贡献者的代价是什么、是否可以接受。
  - "一次"是不是自动重跑的硬性上限 [U3]。
  - 并发：允许多少个失败的 CI 任务同时被判断或重跑。
  - 安全与权限：系统可以读什么（CI 日志）、写什么（PR），谁可以改它的行为。
  - 结论、判断依据和重跑记录要在 PR 上保留多久。

## Criterion of task success

- 贡献者不需要来问维护者：PR 上已经直接出现一条结论和证据链接 [U7]。
- 贡献者能自己核对结论；用户说，做不到这一点他们不会信 [U6]。
- Unverified (the user has not said it; to align):
  - 可度量的标准（判断正确的比例、从失败到结论出现在 PR 上的时间、人工重跑和维护者被提问的次数下降多少）用户没有说过。
  - "维护者不再花时间人工看 CI 日志、认报错关键字"是否算成功标准，用户没有说过；U4 只说了今天这种做法的代价。

## Glossary delta
See `flake-triage-bot.glossary-delta.md` (proposed; merged only after the user confirms).

## Open questions

- 基础设施抖动的范围：你把它定义为机器、网络、调度这类和代码无关的失败 [U8]。除了这三种，镜像损坏、依赖缺失、配置错误这类环境原因，系统要不要也当作基础设施抖动处理？其中哪些可以自动重跑？(unblocks: Function, System Specification; term 基础设施抖动)
- 第三种结果：是不是每个失败的 CI 任务要么是代码问题、要么是基础设施抖动？系统分不出来的时候应该怎么做：贴一条"分不清"的结论、照样重跑，还是叫维护者？(unblocks: Function, Criterion of task success; terms 失败, 判断)
- 另一个方向的判错：U9 说的是代码问题被当成基础设施抖动重跑。反过来，基础设施抖动被当成代码问题，今天会不会发生？对贡献者的代价是什么？可以接受吗？(unblocks: System Specification; term 判错)
- 重跑的次数和对象："自动重跑一次"的"一次"是硬性上限吗？如果重跑后又因基础设施抖动失败，系统应该再重跑，还是停下来在 PR 上贴出结论？重跑的是哪个对象：只是失败的那个 CI 任务，还是这个 PR 的全部 CI 任务？(unblocks: Function, System Specification; terms 重跑, CI 任务)
- 判断依据的内容：你要求判断依据能点回 CI 日志的具体行 [U6]，也说 PR 上出现一条结论和证据链接 [U7]。证据链接就是判断依据的全部，还是其中一部分？判断依据里还应该有什么，例如匹配到的报错关键字或一段简短说明吗？(unblocks: Function, System Specification; terms 判断依据, 证据链接)
- PR 上的形式：你们的 PR 在哪个平台？结论以什么形式出现，才能让贡献者"完全不用管" [U7]：PR 评论、检查状态、两者都有，还是别的？(unblocks: Function, Criterion of task success; term PR)
- 触发条件：系统应该对每个 PR 上的每个失败的 CI 任务都自动判断，还是只判断其中一些（例如只在第一次失败时，或只在打了某个标签时）？(unblocks: Function; term 判断)
- "flake"这个词：主题名叫 flake-triage-bot，但你从没说过"flake"。flake 和基础设施抖动是一回事吗？你希望团队用哪个词？(unblocks: Glossary delta; term 基础设施抖动)
- 可接受的判错代价：U9 给出了一次判错的代价（一个多小时机器时间，外加掩盖了一个失败）[U9]。有没有一个可以接受的比例——例如每天或每百个失败中不超过多少个——低于它系统就算够好？还是绝对不可以重跑一个代码问题？每天几百个 CI 任务 [U1] 的规模下，结论要在失败后多快出现在 PR 上？(unblocks: System Specification, Criterion of task success; terms 判错, 机器时间, CI 任务)
