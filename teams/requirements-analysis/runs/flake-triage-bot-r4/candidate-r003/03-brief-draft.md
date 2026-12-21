from: framer | to: reviewer | round: 1 | topic: flake-triage-bot-r4 | anchors: U1–U10

# Requirement Brief — flake-triage-bot-r4

Status: draft
Run: `teams/requirements-analysis/runs/flake-triage-bot-r4/`

> Every statement ends with its anchors `[U<n>]`; a statement without an anchor goes under `Unverified` in its section, not as an answer. The opening utterance of the conversation is quoted under `Requirement` and labelled Requirement or Solution.
> Three points of view, kept apart: **Requirement** is the user's scenario (actions → result). **Function** is the system as a black box (input → output → the user's business purpose). **System Specification** is the non-functional side of a function (performance, concurrency, security…), written from the user's side and aligned with the user. **Solution** (the technical "how") never appears here; it belongs to the Requirement Carrier.

Terms used below are the Ontologist's proposed terms, all **(pending confirmation)**; see `docs/requirements/flake-triage-bot-r4.glossary-delta.md`. U5 ("判错的代价不大") was replaced by the user in U9 and is not used anywhere in this document.

## Requirement — the user's scenario

Who the user is:
- 用户是 vLLM-Ascend 的维护者，每天有几百个 CI 任务跑在自建的 NPU 机器上。 [U1]
- 用户就是两类人：外部贡献者和维护者。 [U10]

What they run into:
- 大约两成的 CI 任务失败是基础设施抖动（用户原话"环境抖动"，U8 给出正式名称），不是代码问题。 [U2, U8]
- 贡献者分不出一次失败是基础设施抖动还是代码问题，于是要么反复重跑，要么来问维护者。 [U2]

How they solve it today:
- 维护者人工看日志，凭经验认几种常见的报错关键字。 [U4]
- 这样做很费时间，而且只有两三个人会认。 [U4]

### Opening utterance
- "我希望有一个机器人，失败后先判断这次失败是代码问题还是环境问题，是环境问题就自动重跑一次，并且把判断依据贴在 PR 里。" [U3] — read as: **Solution framing around three Function statements**. "有一个机器人" is a Solution-shaped word for the system to be built and is not carried as a term. The Requirement behind it: CI 任务失败后贡献者分不出原因是基础设施抖动还是代码问题，只能反复重跑或来问维护者；维护者人工看日志判断，费时间且只有两三个人会认。 [U2, U4] The three remaining statements of U3 (判断失败原因、是基础设施抖动就自动重跑一次、把判断依据贴在 PR 里) are Functions and are listed under `Function`. [U3]

### Experience once the problem is solved
- 体验最好的情况是贡献者完全不用管。 [U7]
- PR 上直接出现一条结论和证据链接，贡献者不需要来问维护者。 [U7]
- 贡献者要能自己核对判断依据，不然他们不会信。 [U6]

## Function — the system as a black box

- 对于用户的输入：一次失败的 CI 任务及其日志 [U3, U4, U6]，系统给出输出：对这次失败的判断——是代码问题还是基础设施抖动 [U3, U8]，使用户（贡献者）能够知道这次失败该怎么办，而不必反复重跑或来问维护者。 [U2, U7]
- 对于用户的输入：一次被判断为基础设施抖动的失败 [U3, U8]，系统给出输出：自动重跑一次 [U3]，使用户（贡献者）能够不必自己反复重跑。 [U2, U3]
- 对于用户的输入：对一次失败做出的判断 [U3]，系统给出输出：判断依据，贴在 PR 里；用户也把它描述为 PR 上的一条结论和证据链接 [U3, U7, U6]，使用户（贡献者）能够自己核对并相信这条结论。 [U6, U7]
- Unverified: 当系统分不清一次失败是哪一类时的输出；重跑后仍然失败时的后续动作。(用户未说)

## System specification — non-functional, from the user's side

- 规模：每天几百个 CI 任务，跑在自建的 NPU 机器上。 [U1]
- 失败构成：大约两成的失败是基础设施抖动。 [U2]
- 判错的代价：用户说判错的代价其实很大。 [U9]
- 判错的一种具体代价：代码问题被当成基础设施抖动重跑了，会浪费一小时以上的机器时间。 [U9]
- 判错的另一种代价：代码问题被当成基础设施抖动重跑了，还会掩盖真正的失败。 [U9]
- 可核对性：判断依据必须能点回日志的具体行，贡献者要能自己核对。 [U6]
- 重跑次数：用户说的是自动重跑"一次"。 [U3]
- 判断范围：用户说的"环境问题"内部叫基础设施抖动，专指机器、网络、调度这类和代码无关的失败。 [U8]
- Unverified (the user has not said it; to align):
  - 失败后多久要出判断（时延），以及判断期间 CI 任务和机器的状态。
  - 同时处理的 CI 任务数量（并发）与每天可承受的处理量。
  - 反方向的判错（基础设施抖动被判成代码问题）的代价，以及哪一类判错更不可接受；可接受的判错比例。
  - 重跑后仍失败时要再重跑、改判还是交给维护者；"一次"是否为硬性上限。
  - 重跑是否可能改变结果（例如调度到另一台机器）。
  - 安全与权限：谁可以让系统在 PR 上发判断依据、谁可以触发重跑、日志的访问范围。
  - 日志的形态（长度、多阶段/多节点）以及现有 CI 的链接能否定位到具体行。
  - 基础设施抖动列举（机器、网络、调度）是否穷尽；依赖下载超时、镜像拉取失败等算不算。
  - 维护者是否还需要一个汇总视图。
  - 系统的可用性、运行位置（现有 CI 之上还是独立）——后者属于 Solution 边界，仅用于确认。

## Criterion of task success

- PR 上直接出现一条结论和证据链接，贡献者不需要来问维护者。 [U7]
- 贡献者能对照日志的具体行自己核对判断依据，并因此相信这条结论。 [U6]
- Unverified: 可度量的成功标准（例如来问维护者的次数下降多少、维护者看日志的时间减少多少、判错比例的上限）用户没有说。

## Glossary delta
See `docs/requirements/flake-triage-bot-r4.glossary-delta.md` (proposed; merged only after the user confirms).

## Open questions
- U8："机器、网络、调度这类"是穷尽列举还是举例？依赖下载超时、镜像拉取失败、磁盘满分别算不算基础设施抖动？(unblocks: System Specification, 基础设施抖动)
- U9："真正的失败"是否就等于"代码问题"？有没有既不是基础设施抖动、也不是本 PR 代码导致的失败（例如主干上别人的坏提交、依赖版本变化）？这类失败系统应该怎么标？(unblocks: Function, 代码问题 / 失败)
- U9 只说了"代码问题被判成基础设施抖动"的代价；反方向（基础设施抖动被判成代码问题）的代价是什么？哪一类判错更不可接受？(unblocks: System Specification, 判错)
- U7 的"结论和证据链接"与 U3/U6 的"判断依据"是否是同一件事？(unblocks: Function, 判断依据)
- U3 的"重跑一次"：重跑后仍失败时，系统应再重跑、改判为代码问题，还是交给维护者？"一次"是硬性上限吗？重跑是否可能改变结果？(unblocks: Function, System Specification, 重跑)
- U4：现在靠经验认的报错关键字大概有多少种？是否有一份非正式清单可供参考？(unblocks: Requirement, 报错关键字；仅为了解现状，不作为 Solution)
- U10："外部贡献者"和"维护者"之外，维护者自己提 PR 时算哪类用户？两类用户对系统的期望是否不同（维护者是否还需要一个汇总视图）？一个 CI 任务是否对应一份日志？(unblocks: Requirement, 贡献者 / 维护者 / CI 任务)
- U6：现有 CI 的日志是否已有可定位到具体行的链接？多阶段/多节点的任务日志如何对应"具体行"？(unblocks: System Specification, 日志)
- U9："一小时以上"是单次 CI 任务的时长还是含排队？一次代码问题的 CI 任务典型占用多久？(unblocks: System Specification, 机器时间)
- 判错的代价用户已经说明；对判错比例、时延、并发、安全是否有期望？(unblocks: System Specification)
