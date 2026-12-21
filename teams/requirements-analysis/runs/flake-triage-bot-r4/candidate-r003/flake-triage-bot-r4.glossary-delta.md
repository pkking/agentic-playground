from: framer | to: reviewer | round: 1 | topic: flake-triage-bot-r4 | anchors: U1–U10

# Glossary delta — flake-triage-bot-r4

Status: **proposed (pending confirmation)** — round 1. Nothing here is merged into `GLOSSARY.md`; every entry becomes a glossary term only after the user confirms it.
Source: `teams/requirements-analysis/runs/flake-triage-bot-r4/02-term-review.md` (Ontologist, round 1, pass 1)
Brief: `teams/requirements-analysis/runs/flake-triage-bot-r4/03-brief-draft.md`
Written by: framer, round 1 — this file records the Ontologist's delta from `02-term-review.md` in entry form, using the Ontologist's canonical names and order.

`GLOSSARY.md` (agent-team / requirements-analysis vocabulary) contains no CI vocabulary; the Ontologist found no term in `conflict` with an existing glossary entry. Every domain term below is new and **proposed**. Only the Requester identity and the meta terms (Requirement / Function / System Specification / Solution) are `defined`; the status in each heading is the Ontologist's status for the domain term. Two entries are `ambiguous` and their scope is open: **基础设施抖动** (its name is fixed by the user in U8; only its scope is pending) and **判断依据** (U7's 结论和证据链接 is treated as the same concept, pending confirmation).

Correction respected: U5 ("判错的代价不大") was replaced by U9 in the same round. No entry rests on U5; the cost of a 判错 is anchored to U9 only and is written as the cost the user stated, not as a prohibition.

Anchors are utterance numbers in `teams/requirements-analysis/runs/flake-triage-bot-r4/01-interview-notes.md`.

### CI failure classification (CI 失败分类)

#### user

**Requester（需求提出方）** — `defined`:
The person who brings the requirement. Here: one of the vLLM-Ascend maintainers. [U1, U4, U10]

**维护者 (Maintainer)** *(pending confirmation, missing)*:
vLLM-Ascend 仓库的核心维护成员，负责判断 CI 失败原因并维护机器人。今天人工看日志、凭经验认报错关键字；只有两三个人会认。 [U1, U4, U7, U10]
_Avoid_: 我们, reviewer, 管理员
_Open_: 维护者自己提 PR 时算哪类用户？维护者是否还需要汇总视图？

**贡献者 (Contributor)** *(pending confirmation, missing)*:
向 vLLM-Ascend 提交 PR 的外部开发者；CI 失败时需要知道该怎么做。今天分不出失败原因，要么反复重跑，要么来问维护者。 [U2, U6, U7, U10]
_Avoid_: 外部用户, 开发者, user
_Open_: U10 的"外部贡献者"和 U2/U6/U7 的"贡献者"是同一群人吗？

#### shared

**CI 任务 (CI Task)** *(pending confirmation, missing)*:
一次在 CI 流水线中执行的任务（job），有成功/失败两种结果，失败时产生日志。每天有几百个，跑在自建 NPU 机器上。 [U1]
_Avoid_: 流水线, pipeline, build
_Open_: 一个 CI 任务是否对应一份日志？一个 PR 有一个还是多个 CI 任务？

**NPU 机器 (NPU Machine)** *(pending confirmation, missing)*:
团队自建的、搭载昇腾 NPU 的 CI 执行机。 [U1]
_Avoid_: 昇腾卡, 加速器, 机器

**重跑 (Rerun)** *(pending confirmation, missing)*:
对同一个 CI 任务（同一 commit、同一 PR）再次执行。贡献者今天反复重跑；用户希望基础设施抖动时自动重跑一次。 [U2, U3, U9]
_Avoid_: 重试, retry, 再跑一遍
_Open_: "一次"是硬性上限吗？重跑后仍是基础设施抖动时要再跑吗？重跑是否可能改变结果（如调度到另一台机器）？

**PR (Pull Request)** *(pending confirmation, missing)*:
贡献者提交的拉取请求；CI 任务和机器人的结论都挂在它上面。 [U3, U7]
_Avoid_: issue, MR, 变更请求

#### problem

**失败 (Failure)** *(pending confirmation, missing)*:
一个 CI 任务的非成功结果。按原因分为两类：基础设施抖动、代码问题。大约两成失败是基础设施抖动。 [U1, U2, U3, U9]
_Avoid_: 报错, 挂了, red
_Open_: 每次失败是否一定属于这两类之一？系统分不清时怎么办？

**基础设施抖动 (Infrastructure Jitter)** *(pending confirmation, ambiguous — canonical; name fixed by user in U8, scope pending)*:
由机器、网络、调度等与代码无关的原因造成的 CI 失败，重跑即可通过。用户原话中的"环境抖动""环境问题"指同一件事。 [U2, U3, U8, U9]
_Avoid_: 环境问题, 环境抖动, flake, flaky
_Open_: "机器、网络、调度这类"是穷尽的还是举例？依赖下载超时、镜像拉取失败、磁盘满算不算？

**代码问题 (Code Problem)** *(pending confirmation, missing)*:
由 PR 中的代码变更（或其与主干的交互）导致的 CI 失败，重跑不会通过。被当成基础设施抖动重跑会浪费一小时以上的机器时间并掩盖真正的失败。 [U3, U9]
_Avoid_: 真正的失败, 代码 bug, 真实失败
_Open_: "真正的失败"是否就等于"代码问题"？有没有既非基础设施抖动、也非本 PR 代码导致的失败（如主干上别人的坏提交）？

**判错 (Misjudgement)** *(pending confirmation, missing)*:
机器人把失败归到了错误的原因类别；U9 特指"代码问题被判为基础设施抖动"。用户说判错的代价其实很大。 [U9]
_Avoid_: 错判, false positive
_Open_: 反方向（基础设施抖动被判为代码问题）的代价是什么？哪一类判错更不可接受？

**机器时间 (Machine Time)** *(pending confirmation, missing)*:
自建 NPU 机器被一个 CI 任务占用的时间，是判错的代价度量；一次代码问题的重跑浪费一小时以上。 [U9]
_Avoid_: 资源, 算力, 机时
_Open_: "一小时以上"是单次任务时长还是含排队？一次代码问题的 CI 任务典型占用多久？

#### method

**日志 (CI Log)** *(pending confirmation, missing)*:
一个 CI 任务执行过程中产生的文本输出，是人工和机器人判断失败原因的依据；判断依据必须能点回日志的具体行。 [U4, U6]
_Avoid_: 输出, output, console
_Open_: 日志有多长、是否有多段（多个 stage/多个节点）？现有 CI 链接能否定位到具体行？

**报错关键字 (Error Keyword)** *(pending confirmation, missing)*:
维护者凭经验从日志中识别的、与特定失败原因对应的字符串；是当前人工做法的核心，只有两三个人会认。 [U4]
_Avoid_: 特征, pattern, 规则
_Open_: 大概有几种？是否有一份非正式清单可供参考？（仅为了解现状，不作为 Solution）

**机器人 (Bot)** *(pending confirmation, missing — Solution-shaped word)*:
用户对要建的系统的称呼。它做的事——判断失败原因、自动重跑一次、把判断依据贴在 PR 里——在分析中描述为 Function，不绑定"机器人"形态。 [U3]
_Avoid_: bot, 工具, 脚本
_Open_: 是否必须运行在现有 CI 之上？（属 Solution，仅用于确认边界）

**判断依据 (Judgement Basis)** *(pending confirmation, ambiguous — canonical for 判断依据 / 结论和证据链接)*:
机器人给出的"这次失败是哪类原因"的结论及其支撑证据；每条证据能定位到日志的具体行；贴在 PR 里，供贡献者自己核对。 [U3, U6, U7]
_Avoid_: 证据链接, 结论, 分析结果, 解释
_Open_: U7 的"结论和证据链接"和 U3/U6 的"判断依据"是否是同一件事？
