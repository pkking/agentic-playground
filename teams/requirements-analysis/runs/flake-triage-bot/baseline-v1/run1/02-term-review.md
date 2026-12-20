from: ontologist | to: framer, interviewer | round: 1 | pass: 1 | topic: flake-triage-bot

Input: `01-interview-notes.md` (U5 superseded by U9). Glossary checked: `GLOSSARY.md`. The glossary only covers agent-team improvement and requirements-analysis vocabulary; none of the Requester's domain terms (CI, flake, rerun, maintainer...) are defined yet, so most statuses are `missing`. No term contradicts an existing glossary entry, so there is no `conflict`.

## Term table

| term | anchors | status | proposed definition | question for user |
|---|---|---|---|---|
| 维护者 (Maintainer) | U1, U4, U10 | missing | vLLM-Ascend 项目的维护人员，只有几个人（U4："只有两三个人会认"），目前靠人工看日志、凭经验认报错关键字来判断失败原因。 | 维护者是否也会提交 PR、自己的 PR 失败时是否同样由机器人处理？ |
| 外部贡献者 (External Contributor) | U10, U2, U6, U7 | missing | 项目外部的贡献代码的人；CI 失败后自己分不清是代码问题还是基础设施抖动，现在要么反复重跑，要么来问维护者（U2）。 | — |
| 贡献者 (Contributor) | U2, U6, U7, U10 | ambiguous | U10 把用户分成"外部贡献者"和"维护者"两类，但 U2/U6/U7 里的"贡献者"指的都是需要被拯救、要来核对判断依据的那一方，即外部贡献者。规范词：**外部贡献者**。 | "贡献者"是否只指外部贡献者，不含维护者？ |
| 用户 (User) | U10 | missing | 机器人的服务对象，只有两类：外部贡献者和维护者（U10）。注意 glossary 在 Requester 条目下把 "User (when the person is meant)" 列为 Avoid；此处"用户"指机器人的使用者，不是提出需求的 Requester。 | — |
| CI 任务 (CI Job) | U1 | missing | vLLM-Ascend 每天在自建 NPU 机器上运行的持续集成任务，每天几百个；失败是机器人处理的触发点。 | 一个 PR 会触发多少个 CI 任务？机器人要处理每一个失败的任务，还是只处理其中一部分？ |
| 自建 NPU 机器 (Self-hosted NPU Machine) | U1 | missing | 团队自己维护的、带 NPU 的测试机器，CI 任务运行在其上；重跑会占用它的机器时间。 | 机器时间紧张到什么程度？是否所有 CI 任务都排队跑在同一批机器上？ |
| 失败 (CI Failure) | U2, U3 | missing | 一个 CI 任务运行结果为失败。按原因分为两类：基础设施抖动和代码问题。 | 除了这两类，是否存在"无法判断"的失败？机器人能否输出"不确定"？ |
| 基础设施抖动 (Infrastructure Flake) | U2, U3, U8, U9 | ambiguous | 用户用了三个词：环境抖动（U2）、环境问题（U3、U9）、基础设施抖动（U8）。U8 明确否定了"环境问题"这个说法，规定内部叫"基础设施抖动"，专指机器、网络、调度这类和代码无关的失败。规范词：**基础设施抖动**。 | 边界确认：依赖没装上、环境配置错误、配额不足这类"环境"原因，算基础设施抖动还是代码问题？测试代码本身不稳定（flaky test）算哪一类？ |
| 代码问题 (Code Failure) | U2, U3, U9 | ambiguous | CI 失败的原因在被测试的代码或代码库本身，重跑不会好。U9 把它叫"真正的失败"，和"代码问题"是同一个意思。规范词：**代码问题**。 | 代码问题里是否区分"本次改动引入的"和"原本就有的"？对贡献者的提示是否一样？ |
| 判错 (Misclassification) | U9 (取代 U5) | missing | 机器人把代码问题判成基础设施抖动（导致无效重跑），或把基础设施抖动判成代码问题（导致没有重跑）。U9 明确：前一种代价很大——浪费一小时以上的机器时间，还会掩盖真正的失败。U5"判错代价不大"已被 U9 取代。 | 后一种判错（基础设施抖动被当成代码问题、没重跑）的代价是什么？是否等于今天的情况？两种判错哪种更不可接受？ |
| 掩盖真正的失败 (Masked Failure) | U9 | missing | 代码问题被当成基础设施抖动重跑后，真正的失败没有被告知，贡献者以为只是抖动。 | — |
| 机器时间 (Machine Time) | U9 | missing | 自建 NPU 机器被一个 CI 任务占用的时间；一次判错的重跑会浪费一小时以上。 | — |
| 报错关键字 (Error Keyword) | U4 | missing | 维护者凭经验从日志中认出的几种常见报错字符串，是当前人工判断失败原因的依据；费时间，且只有两三个人会认。 | 目前维护者认的是哪几种报错关键字？机器人是否应从这些关键字起步？ |
| 日志 (CI Log) | U1-U4, U6 | missing | CI 任务运行产生的日志；判断依据必须能点回日志的具体行（U6）。注意：glossary 在 Run Record 条目下把 "log" 列为 Avoid，但那指的是 agent team 的运行记录，与此处的 CI 日志无关。 | — |
| 机器人 (Flake Triage Bot) | U3, U9 | missing | Requester 提出的 Solution：CI 失败后先判断是代码问题还是基础设施抖动，是基础设施抖动就自动重跑一次，并把判断依据贴在 PR 里。它不是 Requirement 本身。 | — |
| 重跑 (Rerun) | U2, U3, U9 | missing | 对同一个 CI 任务再跑一次。分两种：贡献者手动反复重跑（U2，现状）；机器人判断为基础设施抖动后自动重跑一次（U3，且只一次）。 | 自动重跑是重跑整个任务还是只重跑失败的步骤？重跑后再次失败，机器人应该怎么做？ |
| 判断依据 (Triage Rationale) | U3, U6, U7 | ambiguous | 机器人贴在 PR 里的说明，必须能点回日志的具体行，让贡献者自己核对（U6）。U7 把它描述为"一条结论和证据链接"，因此判断依据 = 判定结论 + 证据链接。规范词：**判断依据**，"证据链接"是它的组成部分而不是同义词。 | 判断依据是"结论 + 证据链接"两样东西，还是您心里的"判断依据"另有所指（例如判断规则本身）？贴在 PR 的位置是评论还是检查摘要？ |
| 判定结论 (Triage Result) | U7 | missing | 机器人对一次失败的判定：代码问题或基础设施抖动。英文避开 "Verdict"，以免和 glossary 中候选版本的 Verdict 混淆。 | — |
| 证据链接 (Evidence Link) | U7, U6 | missing | 指向日志具体行的链接，是判断依据的一部分，贡献者点开即可核对。英文避开 "Evidence Anchor"，glossary 里该词专指团队运行记录中的位置。 | — |
| PR (Pull Request) | U3, U7 | missing | 贡献者提交代码的地方；机器人在这里贴判断依据，贡献者不用来问维护者（U7）。 | — |
| vLLM-Ascend | U1 | missing | Requester 维护的开源项目，机器人服务的对象。 | — |

Note on the topic name: "flake-triage-bot" contains *triage*. The glossary lists *triage* as an Avoid only for naming the Requirements Analysis activity; the bot's triage (classifying CI failures) is a different thing and is not a conflict. No glossary change proposed.

## Category placement

- **user**: 维护者, 外部贡献者, 贡献者 (→ 外部贡献者), 用户, vLLM-Ascend
- **problem**: 失败, 基础设施抖动, 代码问题, 判错, 掩盖真正的失败, 机器时间, 报错关键字
- **method**: 机器人, CI 任务, 自建 NPU 机器, 日志, 重跑
- **experience**: 判断依据, 判定结论, 证据链接, PR
- **shared**: none

## Glossary delta

Section: **CI flake triage** (vLLM-Ascend). Definitions are kept to what the utterances say; nothing is marked `unverified`.

**维护者 (Maintainer)**:
One of the handful of people who maintain vLLM-Ascend. Today they read CI logs by hand and recognise a few common error keywords from experience.
_Avoid_: 管理员, admin

**外部贡献者 (External Contributor)**:
A person from outside the maintainer group who submits code to vLLM-Ascend. When a CI job fails they cannot tell a code failure from an infrastructure flake, so they rerun repeatedly or ask a maintainer.
_Avoid_: 贡献者 (when the external contributor is meant), 用户 (when a person is meant)

**贡献者 (Contributor)**:
Collective term for 外部贡献者 and 维护者 together. Use 外部贡献者 or 维护者 when one of them is meant.
_Avoid_: (as a synonym of 外部贡献者)

**用户 (User)**:
The people the flake triage bot serves: exactly two kinds, 外部贡献者 and 维护者.
_Avoid_: Requester (the person who brought the requirement)

**CI 任务 (CI Job)**:
One continuous-integration job of vLLM-Ascend, run on self-hosted NPU machines; several hundred run every day. A failed CI job is what triggers the triage.
_Avoid_: 流水线, pipeline, workflow (when a single job is meant)

**自建 NPU 机器 (Self-hosted NPU Machine)**:
A machine with an NPU that the vLLM-Ascend maintainers operate themselves and on which CI jobs run.
_Avoid_: runner, 节点

**失败 (CI Failure)**:
The result of a CI job that did not pass. By cause it is either an 基础设施抖动 or a 代码问题.
_Avoid_: 挂了, red, broken

**基础设施抖动 (Infrastructure Flake)**:
A CI failure caused by the machine, the network, the scheduler or similar infrastructure, unrelated to the code. It is the kind of failure a rerun resolves.
_Avoid_: 环境问题, 环境抖动, flake (on its own), 抖动 (on its own)

**代码问题 (Code Failure)**:
A CI failure caused by the code under test or the codebase itself; a rerun does not resolve it.
_Avoid_: 真正的失败, real failure, bad code

**判错 (Misclassification)**:
The bot's triage result being wrong: a 代码问题 treated as an 基础设施抖动, or an 基础设施抖动 treated as a 代码问题. The first kind wastes an hour or more of 机器时间 and masks the real failure.
_Avoid_: 误报 / false positive (which direction is meant is unclear), 判断失败

**掩盖真正的失败 (Masked Failure)**:
A 代码问题 that was rerun as if it were an 基础设施抖动, so the contributor is not told that the code is actually wrong.
_Avoid_: 漏报, hidden failure

**机器时间 (Machine Time)**:
The time a self-hosted NPU machine is occupied by a CI job. A wasted rerun costs an hour or more.
_Avoid_: 机时, compute (on its own)

**报错关键字 (Error Keyword)**:
One of a few common error strings maintainers recognise in CI logs from experience; the basis of today's manual triage.
_Avoid_: pattern, signature

**日志 (CI Log)**:
The output of a CI job. Every 证据链接 must point to a specific line of it.
_Avoid_: run record (the glossary term for an agent team run), output

**机器人 (Flake Triage Bot)**:
The Solution the Requester proposes: after a CI job fails, it decides 基础设施抖动 or 代码问题, reruns once when 基础设施抖动, and posts the 判断依据 on the PR.
_Avoid_: agent, 工具, tool, CI bot (generic)

**重跑 (Rerun)**:
Running the same CI job again on the same code. Manual reruns by the contributor are today's workaround; the bot's automatic rerun happens once, only after an 基础设施抖动 verdict.
_Avoid_: 重试, retry, 再跑一次

**判断依据 (Triage Rationale)**:
What the bot posts on the PR: the 判定结论 plus the 证据链接 that supports it, so the contributor can check it against the log without asking a maintainer.
_Avoid_: 证据链接 (as a synonym), explanation, 解释

**判定结论 (Triage Result)**:
The bot's classification of one CI failure: 基础设施抖动 or 代码问题.
_Avoid_: verdict (reserved by the glossary for a candidate's outcome), label, 标签

**证据链接 (Evidence Link)**:
A link to the specific line(s) of the CI log that support a 判定结论; one part of the 判断依据.
_Avoid_: evidence anchor (reserved by the glossary for team run records), 证据 (on its own)

**PR (Pull Request)**:
The place where a contributor's change is reviewed and where the bot posts the 判断依据.
_Avoid_: MR (unless the host is GitLab), issue

**vLLM-Ascend**:
The open-source project the Requester maintains and the flake triage bot serves.
_Avoid_: (project code names)

## Questions for the user

1. **基础设施抖动的边界**：依赖没装上、环境配置错误、配额不足这类"环境"原因，算基础设施抖动还是代码问题？测试代码本身不稳定（flaky test，重跑就能过）算哪一类？
2. **只有两类吗**：是否存在机器人无法判断的失败？如果可以，机器人能否输出"不确定"，此时应该做什么——重跑、不重跑，还是转给维护者？
3. **判错的两个方向**：U9 说明了"代码问题被当成基础设施抖动"的代价（浪费一小时以上机器时间、掩盖真正的失败）。反方向"基础设施抖动被当成代码问题、没有重跑"的代价是什么？两种判错里哪一种更不可接受？
4. **判断依据的组成**：判断依据就是"判定结论 + 证据链接"两样东西吗？还是您另有所指（例如判断所用的规则）？它贴在 PR 的什么位置——评论、检查摘要，还是其他地方？
5. **重跑的范围和后续**：自动重跑是重跑整个 CI 任务还是只重跑失败的步骤？"重跑一次"之后如果又失败了，机器人应该怎么做？
6. **贡献者的范围**：U10 说用户只有外部贡献者和维护者两类，那么 U2/U6/U7 里的"贡献者"是否都只指外部贡献者？维护者自己的 PR 失败时也由机器人处理吗？
7. **CI 任务的规模**：一个 PR 通常触发多少个 CI 任务、其中多少会失败？机器人要处理每一个失败的任务吗？
