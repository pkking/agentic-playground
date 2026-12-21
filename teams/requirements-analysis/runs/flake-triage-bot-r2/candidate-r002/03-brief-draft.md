from: framer | to: reviewer | round: 1 | topic: flake-triage-bot-r2 | anchors: U1–U10
(U5 已被 U9 取代——Corrections: U9 replaces U5——本文不以 U5 作为任何陈述的锚点。)

# Requirement Brief — flake-triage-bot-r2

Status: draft (round 1, awaiting Reviewer)
Run: `teams/requirements-analysis/runs/flake-triage-bot-r2/`

> Every statement ends with its anchors `[U<n>]`; a statement without an anchor goes under `Unverified` in its section, not as an answer. The opening utterance of the conversation is quoted under `Requirement` and labelled Requirement or Solution.
> Three points of view, kept apart: **Requirement** is the user's scenario (actions → result). **Function** is the system as a black box (input → output → the user's business purpose). **System Specification** is the non-functional side of a function (performance, concurrency, security…), written from the user's side and aligned with the user. **Solution** (the technical "how") never appears here; it belongs to the Requirement Carrier.

> 术语说明：本话题的领域术语在术语表里都还不存在，Ontologist 本轮全部标为 `missing` / `ambiguous`，没有 `conflict`。下文只用 Ontologist 提议的规范名，首次出现处标注 *(pending confirmation)*；术语表里已 `defined` 的 Requester、Requirement Carrier 按术语表含义使用。用户口头的"环境问题 / 环境抖动"统一写作"基础设施抖动"（U8 定名），"证据链接"统一写作"日志证据"，"贡献者"统一写作"外部贡献者"；这些口头说法只在原文引用里保留。U3 里的"机器人"和"自动重跑"是 Solution，只在开头引用及其标注里出现，本文其余部分不写。

## Requirement — the user's scenario

- 提出这件事的人是 vLLM-Ascend *(pending confirmation)* 的维护者（Maintainer *(pending confirmation)*），也就是本次分析的 Requester [U1]。
- 这件事的用户（User *(pending confirmation)*）只有两类：外部贡献者（External Contributor *(pending confirmation)*）和维护者 [U10]。
- 维护者每天有几百个 CI 任务（CI Job *(pending confirmation)*）跑在自建的 NPU 机器（Self-hosted NPU Machine *(pending confirmation)*）上 [U1]。
- CI 任务失败（CI Failure *(pending confirmation)*）时，大约两成其实是基础设施抖动（Infrastructure Jitter *(pending confirmation)*），不是代码问题（Code Problem *(pending confirmation)*）[U2]；"基础设施抖动"是维护者内部的说法，专指机器、网络、调度这类和代码无关的失败 [U8]。
- 外部贡献者分不出一次失败是代码问题还是基础设施抖动，于是要么反复重跑（Rerun *(pending confirmation)*），要么来问维护者 [U2]。
- 维护者今天靠人工做失败分诊（Failure Triage *(pending confirmation)*）：人工看日志（CI Log *(pending confirmation)*），凭经验认几种常见的报错关键字（Error Keyword *(pending confirmation)*）[U4]。
- 人工分诊很费时间，而且只有两三个维护者会认这些报错关键字 [U4]。
- 分诊判错（Misjudgment *(pending confirmation)*）的代价很大：代码问题被当成基础设施抖动拿去重跑，会浪费一个小时以上的机器时间（Machine Time *(pending confirmation)*），还会掩盖真正的失败 [U9]。
- 判断依据（Judgment Basis *(pending confirmation)*）必须能点回日志的具体行，外部贡献者要能自己核对，否则他们不会信 [U6]。

### Opening utterance

- "我是 vLLM-Ascend 的维护者，我们每天有几百个 CI 任务跑在自建的 NPU 机器上。" [U1] — read as: **Requirement**。它只说出了场景——谁、多大规模、在哪里跑——没有说出任何做法 [U1]；场景里"用户遇到什么"的部分由后面的话语补上 [U2, U4, U9]。
- 对话中第一条说出做法的话语是 U3："我希望有一个机器人，失败后先判断这次失败是代码问题还是环境问题，是环境问题就自动重跑一次，并且把判断依据贴在 PR 里。" [U3] — read as: **Solution**（"机器人"是技术手段，Ontologist 记为 Triage Bot；"自动重跑一次"是这个手段的一部分）。它背后的 Requirement，由以下话语揭示：
  - 外部贡献者分不出一次失败是代码问题还是基础设施抖动，只能反复重跑，或者来问维护者 [U2]。
  - 判断依据必须能点回日志的具体行，外部贡献者要能自己核对，否则不会信 [U6]。
  - 最好的体验是外部贡献者完全不用管：PR 上直接出现一条结论和证据链接，不需要来问维护者 [U7]。
  - 代码问题不能被当成基础设施抖动拿去重跑：这样会浪费一个小时以上的机器时间，还会掩盖真正的失败 [U9]。

### Experience once the problem is solved

- 体验最好的情况是外部贡献者完全不用管：PR *(pending confirmation)* 上直接出现一条结论（Conclusion *(pending confirmation)*）和日志证据（Log Evidence *(pending confirmation)*），不需要来问维护者 [U7]。
- 判断依据能点回日志的具体行，外部贡献者可以自己核对 [U6]。

## Function — the system as a black box

- 对于用户的输入：一次 CI 失败及其日志 [U4, U6]，系统给出：出现在 PR 上的一条判断依据——一条结论（这次失败是代码问题还是基础设施抖动）加上能点回日志具体行的日志证据 [U6, U7]；这样外部贡献者可以自己核对并相信这条结论，不必来问维护者 [U6, U7]。
- 对于用户的输入：外部贡献者遇到一次分不清的 CI 失败 [U2]，系统给出：PR 上的结论和日志证据 [U7]；这样外部贡献者不必反复重跑 [U2, U7]，维护者也不必再对每一次失败凭报错关键字人工分诊、回答外部贡献者的追问 [U4, U7]。
- Unverified (not stated by the user; not yet answered):
  - 系统本身是否要执行重跑。需求一侧只有外部贡献者"反复重跑"的现状 [U2] 和"代码问题被重跑的代价" [U9]；"自动重跑一次"只在 U3（Solution）里出现。
  - 判断为基础设施抖动之后接下来做什么；若重跑后再次失败，应给出什么。
  - 维护者的人工分诊是否由系统完全接替，还是在某些情况下转交维护者。
  - 没有 PR 的 CI 任务（如果有）上，判断依据出现在哪里。

## System specification — non-functional, from the user's side

- 判错的代价：代码问题被当成基础设施抖动重跑，会浪费一个小时以上的机器时间，还会掩盖真正的失败 [U9]。
- 可核对性：判断依据必须能点回日志的具体行，外部贡献者要能自己核对 [U6]。
- 规模：每天有几百个 CI 任务跑在自建的 NPU 机器上 [U1]；失败中大约两成是基础设施抖动 [U2]。
- Unverified (the user has not said it; to align):
  - 性能：一次 CI 失败之后多久需要出现判断依据；判断本身允许花多久。
  - 准确性：可接受的判错率是多少；反方向的判错（基础设施抖动被当成代码问题）代价是什么——U9 只说了"代码问题被当成基础设施抖动"这一个方向。
  - 并发：几百个任务里多个同时失败时如何处理；"每天几百个"是按任务计还是按 PR 计。
  - 安全：判断依据以谁的身份出现在 PR 上；如果系统触发重跑，用的是谁的权限。
  - 日志：CI 日志的具体行是否可以被链接到、保留多久——判断依据要"点回日志的具体行"以此为前提 [U6]。
  - 机器时间："一个小时以上"是一次 CI 任务的运行时长，还是包含在 NPU 机器上排队的总时长。
  - 范围：哪些 CI 任务需要分诊——所有失败任务，还是只有一部分。
  - 类别：测试自身不稳定（flaky test）属于代码问题、基础设施抖动，还是第三类；重跑也不会消失的环境故障属于哪一类。

## Criterion of task success

- 外部贡献者不需要来问维护者：PR 上直接出现一条结论和日志证据 [U7]。
- 外部贡献者能顺着判断依据点回日志的具体行，自己核对并相信结论 [U6]。
- Unverified (the user has not said it):
  - 维护者一侧的成功标准——人工分诊所费的时间是否要降到零，是否仍允许维护者介入。
  - 是否以"没有代码问题被当作基础设施抖动重跑"作为成功标准，以及可接受的判错率——U9 只说明了这种判错的代价。
  - 定量的验收标准（例如多少比例的失败得到判断、外部贡献者提问减少多少）。

## Glossary delta

See `docs/requirements/flake-triage-bot-r2.glossary-delta.md` (proposed; merged only after the user confirms)。本轮没有 `conflict` 术语；所有领域术语均为 proposed *(pending confirmation)*。

## Open questions

- 放下 U3 里的做法：你要解决的问题是否就是"外部贡献者分不清基础设施抖动和代码问题，要么反复重跑、要么来问你们"？系统是否必须自己执行重跑，还是只要在 PR 上给出一条带日志证据、可信的结论就够了？"重跑一次"是硬规则吗，重跑后再次失败怎么办？(unblocks: Function, System specification, Rerun / Triage Bot)
- 基础设施抖动的范围：重跑也不会消失的环境故障（镜像不对、缺依赖）算不算基础设施抖动？测试自身不稳定（flaky test）算代码问题还是第三类？(unblocks: Requirement, System specification, Infrastructure Jitter / Code Problem)
- 是否所有 CI 任务都由 PR 触发，还是有定时跑在主分支上的任务？如果没有 PR，判断依据应该贴在哪里？哪些 CI 任务需要分诊？(unblocks: Function, System specification, CI Job / PR)
- 判断依据是一项（结论加证据）还是两项？日志证据是什么形式——只有指向日志具体行的链接，是否足以让不认识报错关键字的外部贡献者核对？(unblocks: Function, Judgment Basis / Log Evidence)
- 反方向的判错——基础设施抖动被当成代码问题——外部贡献者会放弃，还是照样来问维护者？代价是什么？(unblocks: System specification, Misjudgment)
- 贡献者和外部贡献者是不是同一类人？有没有既不是外部贡献者也不是维护者的贡献者？(unblocks: Requirement, External Contributor)
- 一次 CI 失败之后多久需要出现判断依据？多个任务同时失败时有没有顺序或数量上的要求？(unblocks: System specification, CI Job)
- 判断依据以谁的身份出现在 PR 上？如果系统执行重跑，由谁授权？(unblocks: System specification, PR / Rerun)
- 一次 CI 任务通常运行多久，"一个小时以上"是单次时长还是含排队？"两成"是统计出来的还是估计的？(unblocks: System specification, Machine Time / CI Failure)
- 维护者一侧怎样算成功：人工分诊的时间要降到零吗，还是某些情况下仍要转交维护者？(unblocks: Criterion of task success, Maintainer)
