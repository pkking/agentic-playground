from: ontologist | to: framer, interviewer | round: 1 | pass: 1 | topic: flake-triage-bot-r4

## Term table

| term | anchors | status | proposed definition | question for user |
|---|---|---|---|---|
| Requester（vLLM-Ascend 维护者） | U1, U4, U10 | defined | Glossary: the person who brings the requirement. Here: one of the vLLM-Ascend maintainers. | — |
| Requirement / Function / System Specification / Solution | (meta) | defined | Glossary meanings apply. U3 is phrased as a Solution ("机器人") but its statements are classified below as Function / System Specification. | — |
| CI 任务 | U1 | missing | 一次在 CI 流水线中执行的任务（job），有成功/失败两种结果，失败时产生日志。 _Avoid_: 流水线、pipeline、build | 跟 U4 的"日志"是否指同一级别：一个 CI 任务对应一份日志？ |
| 失败 | U1, U2, U3, U9 | missing | 一个 CI 任务的非成功结果。按原因分为两类：基础设施抖动、代码问题。 _Avoid_: 报错、挂了、red | — |
| 基础设施抖动 | U8 (canonical), U2, U3, U9 | ambiguous | 由机器、网络、调度等与代码无关的原因造成的 CI 失败，重跑即可通过。 _Avoid_: 环境问题、环境抖动、flake、flaky | U8 说"专指机器、网络、调度这类"：这个列表是穷尽的还是举例？例如依赖下载超时、镜像拉取失败算不算？ |
| 代码问题 | U3, U5, U9 | missing | 由 PR 中的代码变更（或其与主干的交互）导致的 CI 失败，重跑不会通过。 _Avoid_: 真正的失败、代码 bug、真实失败 | U9 说"掩盖真正的失败"——"真正的失败"是否就等于"代码问题"？有没有既非基础设施抖动、也非本 PR 代码导致的情况（如主干上别人的坏提交）？ |
| 贡献者 | U2, U6, U7, U10 | missing | 向 vLLM-Ascend 提交 PR 的外部开发者；CI 失败时需要知道该怎么做。 _Avoid_: 外部用户、开发者、user | U10 的"外部贡献者"和 U2/U6/U7 的"贡献者"是同一群人吗？内部维护者提 PR 时算哪类用户？ |
| 维护者 | U1, U4, U7, U10 | missing | vLLM-Ascend 仓库的核心维护成员，负责判断 CI 失败原因并维护机器人。 _Avoid_: 我们、reviewer、管理员 | — |
| 机器人 | U3 | missing | （Solution-shaped 词）对失败的 CI 任务自动判断原因并采取后续动作的自动化系统。分析中应描述为 Function，不绑定"机器人"形态。 _Avoid_: bot、工具、脚本 | 机器人是否必须运行在现有 CI 之上，还是可以接受独立服务？这属于 Solution，仅用于确认边界。 |
| 判断依据 | U3, U6, U7 | ambiguous | 机器人给出的"这次失败是哪类原因"的结论及其支撑证据；每条证据能定位到日志的具体行。 _Avoid_: 证据链接、结论、分析结果、解释 | U7 的"结论和证据链接"和 U3/U6 的"判断依据"我按同一概念处理，是否正确？ |
| 日志 | U4, U6 | missing | 一个 CI 任务执行过程中产生的文本输出，是人工和机器人判断失败原因的依据。 _Avoid_: 输出、output、console | 日志有多长、是否有多段（多个 stage/多个节点）？"点回具体行"在你们的 CI 上现有链接能否做到？ |
| 重跑 | U2, U3, U5, U9 | missing | 对同一个 CI 任务（同一 commit、同一 PR）再次执行。 _Avoid_: 重试、retry、再跑一遍 | 重跑是否可能改变结果（比如调度到另一台机器）？重跑一次仍是基础设施抖动时要再跑吗？ |
| 判错 / 误判 | U5, U9 | missing | 机器人把失败归到了错误的原因类别；U9 特指"代码问题被判为基础设施抖动"。 _Avoid_: 错判、false positive | 反方向（基础设施抖动被判为代码问题）的代价是什么？U9 只说了一个方向。 |
| 机器时间 | U9 | missing | 自建 NPU 机器被一个 CI 任务占用的时间，是判错的代价度量。 _Avoid_: 资源、算力、机时 | 一次代码问题的 CI 任务典型占用多久？"一小时以上"是单次任务的时长还是含排队？ |
| PR | U3, U7 | missing | 贡献者提交的拉取请求；CI 任务和机器人的结论都挂在它上面。 _Avoid_: issue、MR、变更请求 | — |
| 报错关键字 | U4 | missing | 维护者凭经验从日志中识别的、与特定失败原因对应的字符串；是当前人工做法的核心。 _Avoid_: 特征、pattern、规则 | 大概有几种？是否愿意把它们作为机器人的初始参考？（属 Solution，仅为了解现状） |
| NPU 机器 | U1 | missing | 团队自建的、搭载昇腾 NPU 的 CI 执行机。 _Avoid_: 昇腾卡、加速器、机器 | — |

No term conflicts with the glossary; the glossary is meta-level and its definitions apply as-is.

## Statement classification (per utterance)

| utterance | statement | class |
|---|---|---|
| U1 | 我是 vLLM-Ascend 的维护者 | Requester identification (not a requirement) |
| U1 | 每天几百个 CI 任务跑在自建 NPU 机器上 | Context → candidate System Specification (scale, self-hosted) |
| U2 | 约两成失败是环境抖动，不是代码问题 | Requirement (scenario) |
| U2 | 贡献者分不出来，要么反复重跑，要么来问我们 | Requirement (user's problem) |
| U3 | 我希望有一个机器人 | Solution-shaped framing; do not carry as a term |
| U3 | 失败后先判断这次失败是代码问题还是环境问题 | Function |
| U3 | 是环境问题就自动重跑一次 | Function (auto-rerun); "一次" is a candidate System Specification |
| U3 | 把判断依据贴在 PR 里 | Function |
| U4 | 维护者人工看日志，凭经验认报错关键字 | Requirement (how the user solves it today) |
| U4 | 很费时间，只有两三个人会认 | Requirement (pain of current workaround) |
| U5 | 判错代价不大 | Superseded by U9; ignore |
| U9 | 判错代价其实很大 | System Specification (cost constraint on accuracy) |
| U9 | 代码问题被当成环境问题重跑，浪费一小时以上机器时间 | System Specification (quantified cost of misjudgement) |
| U9 | 还会掩盖真正的失败 | System Specification (must not mask code problems) |
| U6 | 判断依据必须能点回日志的具体行 | System Specification (traceability of output) |
| U6 | 贡献者要能自己核对，不然不会信 | Requirement (experience goal) / System Specification (trust) |
| U7 | 体验最好的情况是贡献者完全不用管 | Requirement (best experience) |
| U7 | PR 上直接出现一条结论和证据链接 | Function |
| U7 | 不需要来问维护者 | Requirement (outcome) |
| U8 | 我们内部叫"基础设施抖动"，专指机器、网络、调度这类和代码无关的失败 | Term definition (scopes the Function) |
| U10 | 用户就是两类：外部贡献者和维护者 | User identification (not a requirement) |

## Glossary delta

All entries below are supported by at least one utterance; none is `unverified`.

**CI 任务**:
One execution of a job in the continuous-integration pipeline for a PR; it ends in success or failure and produces a log.
_Avoid_: 流水线, pipeline, build

**失败**:
The non-success outcome of a CI 任务. By cause it is either a 基础设施抖动 or a 代码问题.
_Avoid_: 报错, 挂了, red

**基础设施抖动**:
A failure caused by machine, network, or scheduling factors that are unrelated to the code; rerunning the same CI 任务 passes.
_Avoid_: 环境问题, 环境抖动, flake, flaky

**代码问题**:
A failure caused by the code under test; rerunning the same CI 任务 fails again.
_Avoid_: 真正的失败, 代码 bug, 真实失败

**贡献者**:
An external developer who opens a PR on vLLM-Ascend and needs to know what to do when its CI fails.
_Avoid_: 外部用户, 开发者, user

**维护者**:
A core maintainer of vLLM-Ascend who today judges CI failures by hand and who owns the 机器人.
_Avoid_: 我们, reviewer, 管理员

**判断依据**:
The conclusion a 机器人 publishes for a failed CI 任务 — which cause it assigned — together with evidence that points to specific lines of the 日志.
_Avoid_: 证据链接, 结论, 分析结果, 解释

**日志**:
The text output produced by one CI 任务; the evidence humans and the 机器人 read to classify a failure.
_Avoid_: 输出, output, console

**重跑**:
Executing the same CI 任务 again for the same commit.
_Avoid_: 重试, retry, 再跑一遍

**判错**:
Assigning a failure to the wrong cause class; in U9 specifically a 代码问题 classified as 基础设施抖动.
_Avoid_: 错判, false positive

**机器时间**:
The time a self-hosted NPU machine is occupied by one CI 任务; the unit in which the cost of a 判错 is measured.
_Avoid_: 资源, 算力, 机时

**PR**:
The pull request a 贡献者 opens; CI 任务 and the 机器人's 判断依据 attach to it.
_Avoid_: issue, MR, 变更请求

**报错关键字**:
A string in the 日志 that 维护者 recognise by experience as signalling a particular failure cause; the core of the current manual practice.
_Avoid_: 特征, pattern, 规则

**NPU 机器**:
A self-hosted CI execution machine equipped with an Ascend NPU.
_Avoid_: 昇腾卡, 加速器, 机器

## Questions for the user

1. U8: "机器、网络、调度这类"是穷尽列举还是举例？依赖下载超时、镜像拉取失败、磁盘满分别算不算基础设施抖动？
2. U9: "真正的失败"是否就等于"代码问题"？有没有既不是基础设施抖动、也不是本 PR 代码导致的失败（例如主干上别人的坏提交、依赖版本变化）？这类失败机器人应该怎么标？
3. U9 只说了"代码问题被判成基础设施抖动"的代价；反方向（基础设施抖动被判成代码问题）的代价是什么？哪一类判错更不可接受？
4. U7 的"结论和证据链接"与 U3/U6 的"判断依据"是否是同一件事？
5. U3 的"重跑一次"：重跑后仍失败时，机器人应再重跑、改判为代码问题，还是交给维护者？"一次"是硬性上限吗？
6. U4: 现在靠经验认的报错关键字大概有多少种？是否有一份非正式清单可供参考（仅为了解现状，不作为 Solution）？
7. U10: "外部贡献者"和"维护者"之外，内部维护者自己提 PR 时算哪类用户？两类用户对机器人的期望是否不同（维护者是否还需要一个汇总视图）？
8. U6: 现有 CI 的日志是否已有可定位到具体行的链接？多阶段/多节点的任务日志如何对应"具体行"？
