from: framer | to: reviewer | round: 1 | topic: flake-triage-bot | anchors: U1–U10
(U5 已被 U9 取代——Corrections: U9 replaces U5——本文不以 U5 作为任何陈述的锚点。)

# Requirement Brief — flake-triage-bot

Status: draft (round 1, awaiting Reviewer)
Run: `teams/requirements-analysis/runs/flake-triage-bot/`

> Every statement ends with its anchors `[U<n>]`; a statement without an anchor goes under `Unverified` in its section, not as an answer. The opening utterance of the conversation is quoted under `Requirement` and labelled Requirement or Solution.
> Three points of view, kept apart: **Requirement** is the user's scenario (actions → result). **Function** is the system as a black box (input → output → the user's business purpose). **System Specification** is the non-functional side of a function (performance, concurrency, security…), written from the user's side and aligned with the user. **Solution** (the technical "how") never appears here; it belongs to the Requirement Carrier.

> 术语说明：本话题的领域术语都还没有进入术语表，Ontologist 本轮全部标为 `missing` / `ambiguous`，没有 `conflict`。下文只用这些术语的提议名，首次出现处标注 *(pending confirmation)*；术语表里已 `defined` 的词（Requester、Requirement、Function、System Specification、Solution、XY Problem）按术语表含义使用。用户口头的"环境问题 / 环境抖动"统一写作"基础设施抖动"（U8 定名），只在 U3 的原文引用里保留。

## Requirement — the user's scenario

- 提出这件事的人是 vLLM-Ascend 的维护者（Maintainer *(pending confirmation)*），也就是本次分析的 Requester [U1]。
- 这件事涉及的人只有两类：外部贡献者（Contributor *(pending confirmation)*）和维护者（Maintainer *(pending confirmation)*）[U10]。
- 维护者这边每天有几百个 CI 任务（CI Job *(pending confirmation)*）跑在自建的 NPU 机器（Self-hosted NPU Machine *(pending confirmation)*）上 [U1]。
- 这些任务失败（CI Failure *(pending confirmation)*）时，大约两成其实是基础设施抖动（Infrastructure Flakiness *(pending confirmation)*），不是代码问题（Code Failure *(pending confirmation)*）[U2]；"基础设施抖动"是维护者内部的说法，专指机器、网络、调度这类和代码无关的失败 [U8]。
- 贡献者分不出一次失败是代码问题还是基础设施抖动 [U2]。
- 于是贡献者要么反复重跑（Rerun *(pending confirmation)*），要么来问维护者 [U2]。
- 维护者现在的做法是人工判断（Manual Triage *(pending confirmation)*）：人工看 CI 日志（CI Log *(pending confirmation)*），凭经验认几种常见的报错关键字（Error Keyword *(pending confirmation)*）[U4]。
- 人工判断很费时间，而且只有两三个维护者会认这些报错关键字 [U4]。
- 一次失败如果是代码问题，却被当成基础设施抖动重跑了，会浪费一个小时以上的机器时间（Machine Time *(pending confirmation)*），还会掩盖真正的失败（Masked Failure *(pending confirmation)*）[U9]。
- 贡献者要能自己核对（Self-check *(pending confirmation)*）维护者的判断，否则他们不会信 [U6]。

### Opening utterance

- "我是 vLLM-Ascend 的维护者，我们每天有几百个 CI 任务跑在自建的 NPU 机器上。" [U1] — read as: **Requirement**（只说出了场景的前半段：谁、在哪里、多大规模 [U1]；它没有说出任何做法，所以不是 Solution。场景里"用户遇到什么"的部分由后面的话语补上 [U2, U4]）。
- 对话中第一条说出做法的话语是 U3："我希望有一个机器人，失败后先判断这次失败是代码问题还是环境问题，是环境问题就自动重跑一次，并且把判断依据贴在 PR 里。" [U3] — read as: **Solution**（它描述的是一个具备三步做法的"机器人"，即"怎么做"；按术语表这是 XY Problem 的形态——说出的是 Solution，Requirement 在别处）。它背后的 Requirement，由以下话语揭示：
  - 贡献者分不出一次失败是代码问题还是基础设施抖动，只能反复重跑，或者来问维护者 [U2]。
  - 判断（Triage *(pending confirmation)*）的依据必须能点回日志的具体行，贡献者要能自己核对，否则不会信 [U6]。
  - 最好的体验是贡献者完全不用管：PR（Pull Request *(pending confirmation)*）上直接出现一条结论和证据链接，不需要来问维护者 [U7]。
  - 代码问题不能被当成基础设施抖动拿去重跑：这样会浪费一个小时以上的机器时间，还会掩盖真正的失败 [U9]。

### Experience once the problem is solved

- 体验最好的情况是贡献者完全不用管：PR 上直接出现一条结论（Triage Conclusion *(pending confirmation)*）和证据链接，不需要来问维护者 [U7]。
- 判断依据（Triage Evidence *(pending confirmation)*）能点回日志的具体行，贡献者可以自己核对 [U6]。

## Function — the system as a black box

- 对于用户的输入：一次 CI 失败及其 CI 日志 [U4, U6]，系统给出：一条结论——这次失败是代码问题还是基础设施抖动——连同判断依据，出现在 PR 上，判断依据能点回 CI 日志的具体行 [U6, U7]；这样贡献者可以自己核对结论并相信它，不需要来问维护者 [U6, U7]。
- 对于用户的输入：贡献者遇到一次分不清的 CI 失败 [U2]，系统给出：PR 上的一条结论和判断依据 [U7]；这样贡献者不必反复重跑、也不必来问维护者 [U2, U7]，维护者也不会再被贡献者追问 [U7]。
- Unverified (not stated by the user; not yet answered):
  - 系统本身是否要执行重跑。需求一侧只有贡献者"反复重跑"的现状 [U2] 和"代码问题被重跑的代价" [U9]；"自动重跑一次"只在 U3（Solution）里出现。
  - 判断为基础设施抖动并重跑之后若再次失败，系统应给出什么。
  - 维护者的人工判断是否由系统完全接替，还是在某些情况下转交维护者。

## System specification — non-functional, from the user's side

- 误判（Misjudgement *(pending confirmation)*）的代价很大：代码问题被当成基础设施抖动重跑了，会浪费一个小时以上的机器时间，还会掩盖真正的失败 [U9]。
- 规模：每天有几百个 CI 任务跑在自建的 NPU 机器上 [U1]。
- Unverified (the user has not said it; to align):
  - 性能：一次 CI 失败之后多久需要出现结论；判断本身允许花多久。
  - 准确性：可接受的误判率是多少；反方向的误判（基础设施抖动被当成代码问题）代价是什么——U9 只说了"代码问题被当成基础设施抖动"这一个方向。
  - 重跑：重跑的目的是什么、重跑一次的预期结果是什么；"重跑"是整个 CI 任务还是只重跑失败的步骤或测试。
  - 机器时间："一个小时以上"是一次 CI 任务的运行时长，还是包含在 NPU 机器上排队的总时长。
  - 并发：几百个任务里多个同时失败时如何处理；"每天几百个"是按任务计还是按 PR 计。
  - 安全：结论以谁的身份出现在 PR 上；如果系统触发重跑，用的是谁的权限。
  - 日志：CI 日志的具体行是否可以被链接到、保留多久——判断依据要"点回日志的具体行"以此为前提 [U6]。
  - 范围：所有 PR 上的所有失败任务都需要判断，还是只有一部分（例如 NPU 任务）。

## Criterion of task success

- 贡献者不需要来问维护者：PR 上直接出现一条结论和证据链接 [U7]。
- 贡献者能顺着判断依据点回日志的具体行，自己核对结论并相信它 [U6]。
- Unverified (the user has not said it):
  - 维护者一侧的成功标准——人工判断所费的时间是否要降到零、是否仍允许维护者介入。
  - 是否以"没有代码问题被当作基础设施抖动重跑"作为成功标准——U9 只说明了这种误判的代价。

## Glossary delta

See `flake-triage-bot.glossary-delta.md` (proposed; merged only after the user confirms). 本轮没有 `conflict` 术语；所有领域术语均为 proposed *(pending confirmation)*。

## Open questions

- 哪些 CI 任务需要判断——每个 PR 上的每个失败任务，还是只有一部分（例如 NPU 任务）？"每天几百个"是按任务计还是按 PR 计，其中大约多少会失败？(unblocks: System specification, CI Job)
- 放下 U3 里的做法：你要解决的问题是否就是"贡献者分不清基础设施抖动和代码问题，要么反复重跑、要么来问你们"？系统是否必须自己执行重跑，还是只要给出一条带判断依据、可信的结论就够了？(unblocks: Function, Requirement, Rerun / Triage Bot)
- 一次重跑是否总能清除基础设施抖动？如果重跑再次失败，应该怎么办、在 PR 上写什么？"重跑一次"是整个 CI 任务还是只重跑失败的步骤或测试？(unblocks: Function, Rerun / Infrastructure Flakiness)
- 测试自身不稳定（flaky test）算代码问题还是基础设施抖动？这两类是否穷尽了所有 CI 失败？(unblocks: Requirement, Infrastructure Flakiness / Code Failure)
- 代码问题被重跑后"掩盖真正的失败"具体是怎么发生的——重跑通过了，还是重跑的结果覆盖了原来的结果？反方向的误判（基础设施抖动被当成代码问题）代价是什么？(unblocks: System specification, Misjudgement / Masked Failure)
- 一次 CI 任务通常运行多久？"一个小时以上"是单次任务的时长，还是包含排队的总时长？(unblocks: System specification, Machine Time)
- 判断依据应是什么形式——指向 CI 日志具体行的链接、匹配到的报错关键字、一句文字理由，还是都要？只有链接是否足以让贡献者"核对"，尤其是不知道报错关键字的贡献者？(unblocks: Function, Triage Evidence / Self-check)
- 除了两三位会认报错关键字的维护者，还有其他维护者会阅读或依据结论行事吗？系统是否应在某些情况下把事情转交维护者而不是给出结论？(unblocks: Function, Criterion of task success, Maintainer)
- 能否列出这"几种常见的报错关键字"或它们所在的日志片段？它们今天覆盖多大比例的基础设施抖动？"两成"这个数字是统计出来的还是估计的？(unblocks: System specification, Error Keyword / Flake Share)
- 如果系统要执行重跑：谁授权它重跑 CI 任务？贡献者已经自己重跑过的情况下，系统还应不应该再重跑？(unblocks: System specification, Rerun)
