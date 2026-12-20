from: framer | to: reviewer | round: 1 | topic: flake-triage-bot | anchors: U1–U10

> 更正说明：U5（"判错的代价不大"）已被 U9 取代（Corrections: U9 replaces U5）。本文没有任何陈述以 U5 为锚点；关于判错代价只引用 U9。

# Requirement Brief — flake-triage-bot

Status: draft (round 1, awaiting Reviewer)
Run: `teams/requirements-analysis/runs/flake-triage-bot/`

> Every statement ends with its anchors `[U<n>]`; a statement without an anchor goes under `Unverified` in its section, not as an answer. The opening utterance of the conversation is quoted under `Requirement` and labelled Requirement or Solution.
> Three points of view, kept apart: **Requirement** is the user's scenario (actions → result). **Function** is the system as a black box (input → output → the user's business purpose). **System Specification** is the non-functional side of a function (performance, concurrency, security…), written from the user's side and aligned with the user. **Solution** (the technical "how") never appears here; it belongs to the Requirement Carrier.

> 术语说明：Ontologist 本轮（pass 3）没有把任何领域术语标为 `defined`，也没有 `conflict`；下文使用的领域术语全部是 Ontologist 的提议名，首次出现处标 *(pending confirmation)*。术语表中已定义的 Requester、Requirement、Function、System Specification、Solution、XY Problem 按术语表含义使用。用户口头的"环境问题"（U3）和"环境抖动"（U2）按 U8 的定名统一写作"基础设施抖动"，原词只保留在引用里。U3 里的"机器人"是用户说出的 Solution，只在"Opening utterance"的引用和标注里出现；正文一律说"系统"。

## Requirement — the user's scenario

- 提出这件事的人是 vLLM-Ascend 的维护者（Maintainer *(pending confirmation)*），即本次分析的 Requester [U1]。
- 用户（User *(pending confirmation)*）只有两类：外部贡献者（Contributor *(pending confirmation)*）和维护者 [U10]。
- 维护者每天有几百个 CI 任务（CI Job *(pending confirmation)*）跑在自建的 NPU 机器（NPU Machine *(pending confirmation)*）上 [U1]。
- 这些 CI 任务会失败（Failure *(pending confirmation)*）；失败的 CI 任务要么是代码问题（Code Problem *(pending confirmation)*），要么是基础设施抖动（Infrastructure Flake *(pending confirmation)*）[U3, U8]。
- 大约两成的失败其实是基础设施抖动，不是代码问题 [U2]。"基础设施抖动"是维护者内部的说法，专指机器、网络、调度这类和代码无关的失败 [U8]。
- 贡献者分不出一次失败是代码问题还是基础设施抖动，于是要么反复重跑（Rerun *(pending confirmation)*），要么来问维护者 [U2]。
- 维护者现在的做法是人工看日志（CI Log *(pending confirmation)*），凭经验认几种常见的报错关键字（Error Keyword *(pending confirmation)*）[U4]。
- 这种人工做法很费时间，而且只有两三个维护者会认 [U4]。
- 贡献者必须能自己核对判断依据（Triage Evidence *(pending confirmation)*）：判断依据要能点回日志的具体行，否则贡献者不会信 [U6]。
- 如果一次代码问题被当成基础设施抖动拿去重跑了，会浪费一个小时以上的机器时间（Machine Time *(pending confirmation)*），还会掩盖真正的失败（即掩盖这次代码问题）[U9]。

### Opening utterance

- "我是 vLLM-Ascend 的维护者，我们每天有几百个 CI 任务跑在自建的 NPU 机器上。" [U1] — read as: **Requirement**（只说出了场景的前半段：用户是谁、在哪里、多大规模 [U1]；没有说出任何做法，所以不是 Solution。"用户遇到什么"由后续话语补上 [U2, U4]）。
- 对话中第一条说出做法的话语是 U3："我希望有一个机器人，失败后先判断这次失败是代码问题还是环境问题，是环境问题就自动重跑一次，并且把判断依据贴在 PR 里。" [U3] — read as: **Solution**（"机器人"是具体的技术手段，即"怎么做"；按术语表这是 XY Problem 的形态——Requester 带来的是 Solution，Requirement 在别处）。它背后的 Requirement 由以下话语揭示：
  - 贡献者分不出一次失败是代码问题还是基础设施抖动，只能反复重跑或来问维护者 [U2]。
  - 判断结果（Triage Decision *(pending confirmation)*）必须附带判断依据，判断依据要能点回日志的具体行，让贡献者自己核对、才会信 [U6]。
  - 最好的体验是贡献者完全不用管：PR（PR *(pending confirmation)*）上直接出现一条结论和证据链接，不需要来问维护者 [U7]。
  - 代码问题不能被当成基础设施抖动拿去重跑：这会浪费一个小时以上的机器时间，还会掩盖真正的失败 [U9]。

### Experience once the problem is solved

- 体验最好的情况是贡献者完全不用管：PR 上直接出现一条判断结果和判断依据的链接，贡献者不需要来问维护者 [U7]。
- 贡献者能顺着判断依据点回日志的具体行，自己核对判断结果 [U6]。

## Function — the system as a black box

- 对于用户的输入：一次失败的 CI 任务（及其日志）[U4, U6]，系统给出：一条判断结果——这次失败是代码问题还是基础设施抖动——连同判断依据，出现在 PR 上，判断依据能点回日志的具体行 [U3, U6, U7]；这样贡献者可以自己核对并相信这条判断结果，不必来问维护者 [U6, U7]。
- 对于用户的输入：一次被判断为基础设施抖动的失败 [U3, U8]，系统给出的结果里包含对这次 CI 任务的一次重跑 [U3]；这样贡献者不必像现在那样反复重跑 [U2]，也不会因为重跑了一个代码问题而浪费一个小时以上的机器时间、掩盖真正的失败 [U9]。
- 对于用户的输入：一次失败 [U2]，系统给出判断结果和判断依据 [U3, U7]；这样维护者不必再人工看日志、凭经验认报错关键字来回答贡献者，今天只有两三个人能做的这件事不再卡在这几个人身上 [U4]。
- Unverified（用户没有说过；尚无带锚点的回答）：
  - 重跑是否必须由系统自己执行，还是系统只需给出带判断依据的判断结果、由贡献者决定是否重跑。"自动重跑一次"只在 U3（Solution 形态）里出现。
  - 判断为基础设施抖动并重跑之后若再次失败，系统应给出什么。
  - 是否允许"判断不出来"这种判断结果；若允许，此时系统给出什么、是否重跑。
  - 维护者对系统的一侧需要什么：只是阅读 PR 上的判断结果，还是也要维护报错关键字一类的知识。

## System specification — non-functional, from the user's side

- 判错（Misjudgment *(pending confirmation)*）的代价：用户明确说判错的代价很大；其中代价大的方向是"代码问题被当成基础设施抖动并重跑"，代价以机器时间计——一个小时以上——并且会掩盖真正的失败 [U9]。
- 可核对性：判断依据必须能点回日志的具体行，贡献者要能自己核对，否则不会信 [U6]。
- 可见性：判断结果和判断依据要直接出现在 PR 上，贡献者不需要另行询问 [U7]。
- 规模：每天有几百个 CI 任务跑在自建的 NPU 机器上，其中大约两成的失败是基础设施抖动 [U1, U2]。
- Unverified（用户没有说过；需要对齐）：
  - 性能：一次 CI 任务失败后，多久之内需要在 PR 上看到判断结果；判断本身允许花多久。
  - 准确性：可接受的判错率是多少；另一个方向的判错——基础设施抖动被当成代码问题而没有重跑——代价是什么（U5 已被 U9 取代，用户只说了"代码问题被当成基础设施抖动"这一方向的代价 [U9]）。
  - 并发：多个 CI 任务同时失败时如何处理；"每天几百个"是按 CI 任务计还是按 PR 计。
  - 安全：判断结果以谁的身份出现在 PR 上；如果系统执行重跑，用的是谁的权限；贡献者已经自己重跑过的情况下系统是否还应重跑。
  - 日志："点回日志的具体行"所指的日志是 CI 任务的控制台输出、测试报告文件，还是两者；今天的日志行是否有稳定可点的链接，日志保留多久 [U6]。
  - 机器时间："一个小时以上"是一次 CI 任务本身的运行时长，还是包含在 NPU 机器上排队的总时长 [U9]。
  - 范围：哪些失败需要判断——所有 PR 上的所有失败 CI 任务，还是只有跑在 NPU 机器上的那部分；是否每个 CI 任务都隶属于一个 PR。
  - 重跑：重跑的是整个 CI 任务还是只重跑失败的步骤或测试；重跑一次后再次失败的处理方式。

## Criterion of task success

- 贡献者不需要来问维护者：PR 上直接出现一条判断结果和判断依据的链接 [U7]。
- 贡献者能顺着判断依据点回日志的具体行，自己核对判断结果并相信它 [U6]。
- 贡献者不再因为分不清失败类型而反复重跑 [U2, U7]。
- 没有代码问题被当成基础设施抖动拿去重跑——即没有一个小时以上的机器时间因此被浪费，也没有真正的失败被掩盖 [U9]。
- Unverified（用户没有说过）：
  - 维护者一侧的成功标准：人工看日志、认报错关键字所花的时间是否要降到零，还是允许维护者继续处理一部分失败 [U4]。
  - 发生判错的个案如何计入成功与否。

## Glossary delta

See `docs/requirements/flake-triage-bot.glossary-delta.md`（proposed；仅在用户确认后才合并）。本轮没有 `conflict` 术语；所有领域术语均为 proposed *(pending confirmation)*。

## Open questions

- 基础设施抖动的成因清单（U8 列了机器、网络、调度）是否完整——镜像/依赖下载、配额、超时算不算？项目名里的英文 "flake" 是否可作为"基础设施抖动"的同义词，还是要避免？(unblocks: Requirement, Infrastructure Flake)
- "点回日志的具体行"（U6）指的是哪份日志——CI 任务的控制台输出、测试报告文件，还是两者？今天的日志行是否已有稳定的链接？(unblocks: System specification, Triage Evidence / CI Log)
- 系统是否必须自己执行重跑，还是只要给出一条带判断依据、可信的判断结果就够了（贡献者据此自己重跑）？放下 U3 里的做法，你要解决的问题是否就是"贡献者分不清基础设施抖动和代码问题，要么反复重跑、要么来问你们"？(unblocks: Function, Requirement, Rerun)
- 判断为基础设施抖动并重跑一次后若再次失败，应该怎么办——在 PR 上说明并停止，还是再重跑？重跑的是整个 CI 任务还是只重跑失败的步骤？(unblocks: Function, Rerun)
- 判断结果是否严格二选一（代码问题 / 基础设施抖动），还是允许"判断不出来"？若允许，此时在 PR 上写什么、是否重跑？(unblocks: Function, Triage Decision)
- 基础设施抖动被当成代码问题而没有重跑，代价是什么——只是贡献者像今天一样自己重跑，还是有更多？可接受的判错率是多少？(unblocks: System specification, Misjudgment)
- 维护者作为用户，对系统做什么——只阅读 PR 上的判断结果，还是也维护报错关键字一类的知识？系统出现后这份知识归谁维护？(unblocks: Function, User / Error Keyword)
- 哪些失败需要判断——所有 PR 上的所有失败 CI 任务，还是只有跑在 NPU 机器上的？是否每个 CI 任务都隶属于某个 PR？(unblocks: System specification, CI Job / PR)
- 一次 CI 任务通常运行多久？"一个小时以上"是单次任务的运行时长，还是包含排队的总时长？(unblocks: System specification, Machine Time)
- 判断结果需要在失败后多久出现在 PR 上？多个 CI 任务同时失败时有没有先后要求？(unblocks: System specification)
- 判断结果以谁的身份出现在 PR 上？如果系统执行重跑，由谁授权、用谁的权限？(unblocks: System specification)
- 能否列出这"几种常见的报错关键字"或它们所在的日志片段？它们今天覆盖多大比例的基础设施抖动？"两成"是统计出来的还是估计的？(unblocks: System specification, Error Keyword)
