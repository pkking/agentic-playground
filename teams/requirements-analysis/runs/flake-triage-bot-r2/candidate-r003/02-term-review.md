from: ontologist | to: framer, interviewer | round: 1 | pass: 2 | topic: flake-triage-bot-r2

Input: `01-interview-notes.md` (U1–U10; U9 replaces U5, so U5 is not classified). Glossary: `GLOSSARY.md`.

## Term review

Scope note: `GLOSSARY.md` defines only the agent-team and requirements-analysis vocabulary. None of the Requester's CI terms are in it, so no domain term can be `defined`; a domain term is `conflict` only if the Requester uses a glossary word with a different meaning. Result: most terms are `missing`; four are `ambiguous` because the Requester uses several words for one thing. Two collisions with glossary words are flagged as naming cautions, not conflicts: 日志 (the avoided word "log" belongs to Run Record) and 结论 (must not be called Verdict).

### user

| term | anchors | status | proposed definition | question for user |
|---|---|---|---|---|
| 维护者 (Maintainer) | U1, U2, U4, U7, U10 | missing | A member of the vLLM-Ascend project who owns the CI. Today maintainers read CI logs by hand and recognise a few error keywords; only two or three of them can do it (U4). The Requester is a maintainer (U1). | — |
| 贡献者 / 外部贡献者 (Contributor) | U2, U6, U7, U10 | ambiguous | Someone outside the maintainer group who opens a PR and whose CI tasks run. They cannot tell a code problem from infrastructure jitter (U2) and today either rerun repeatedly or ask a maintainer. U10 says there are only two user classes, so 贡献者 and 外部贡献者 are the same group. Canonical: 贡献者; 外部贡献者 goes under _Avoid_. | — |
| 用户 (User) | U10 | missing (general word) | Collective word for the two user classes, contributor and maintainer. It does not mean the Requester; the glossary's _Avoid_ "User (when the person is meant)" applies to Requester and is not violated. | — |

### problem

| term | anchors | status | proposed definition | question for user |
|---|---|---|---|---|
| CI 任务 (CI Task) | U1 | missing | One execution of a continuous-integration job on the self-hosted NPU machines. Several hundred run per day; each either passes or fails. | — |
| 自建 NPU 机器 (Self-hosted NPU Machine) | U1, U8 (机器) | missing | A machine owned by the project, equipped with an NPU, on which CI tasks execute. A rerun of one task occupies it for an hour or more (U9). | — |
| 失败 (Failure) | U2, U3, U9 | missing | The outcome of a CI task that did not pass. About 20% of failures are infrastructure jitter, the rest are code problems (U2, U9). | Is every failure either a code problem or infrastructure jitter, or can there be failures that are neither / cannot be told? |
| 代码问题 (Code Problem) | U2, U3, U9 | missing | A failure whose cause is in the change under test, not in the infrastructure. It must not be rerun automatically: a rerun wastes an hour or more of machine time and hides the failure (U9). | — |
| 基础设施抖动 (Infrastructure Jitter) | U8 | missing | A failure caused by the machine, the network or the scheduler, unrelated to the code. The Requester's own precise term (U8). This is the category the bot may rerun automatically (U3). | — |
| 环境抖动 / 环境问题 (Environment Jitter / Environment Problem) | U2, U3, U9 | ambiguous | The Requester's loose wording for the same concept; U8 says 环境问题 is too vague and names 基础设施抖动 instead. Canonical: 基础设施抖动; 环境抖动 and 环境问题 go under _Avoid_. | When you say 环境问题 in U3 and U9, do you mean exactly machine / network / scheduling failures, or a wider set (image, dependency, configuration, quota)? Which of those may the bot rerun automatically? |
| 真正的失败 (Real Failure) | U9 | ambiguous | In "掩盖真正的失败" the word implies that some failures are not "real". Read in context it means a failure caused by a code problem. Do not introduce a second kind of failure: canonical is "代码问题导致的失败"; 真正的失败 goes under _Avoid_ of Code Problem. | — |
| 判错 (Misjudgement) | U9 | missing | A conclusion whose cause category is wrong. U9 names one direction: a code problem judged as infrastructure jitter and rerun, which wastes an hour or more of machine time and hides the failure. The other direction (infrastructure jitter judged as a code problem) is not described by any utterance, so its cost is `unverified`. | Does the bot also risk judging infrastructure jitter as a code problem? What does that cost the contributor, and is it acceptable? |
| 机器时间 (Machine Time) | U9 | missing | The time an NPU machine spends executing a CI task. It is wasted when a code-problem failure is rerun (more than one hour per case, U9). | — |

### method

Current method (U4) and the method the Requester wants (U3).

| term | anchors | status | proposed definition | question for user |
|---|---|---|---|---|
| CI 日志 (CI Log) | U4, U6 (日志) | missing | The text output of a CI task's execution. The cause of a failure is visible in it down to a specific line (U6). Naming caution: "log" is the glossary's avoided word for Run Record; the two concepts are unrelated, so keep the qualifier CI and never shorten it to 日志 alone in the brief. | — |
| 报错关键字 (Error Keyword) | U4 | missing | A text pattern in the CI log that maintainers recognise from experience as the sign of a known cause. Only a few common ones are recognised, and only two or three maintainers know them. | — |
| 机器人 (Bot) | U3 | missing | The system to be built (working name flake-triage-bot). The Requester calls it a robot, but everything they say it does (judge, rerun, post the basis) is a Function; no engine, protocol or architecture has been named, so nothing about it is a Solution yet. | — |
| 判断 (Judgement) | U3 | missing | The act of classifying one failure as a code problem or as infrastructure jitter. | — |
| 结论 (Conclusion) | U7 | missing | The category the bot reaches for one failure, shown on the PR as one line. Naming caution: not a Verdict; the glossary reserves Verdict for the outcome of a candidate. | — |
| 重跑 / 反复重跑 / 自动重跑 (Rerun) | U2, U3, U9 | missing | Running the same CI task again after it failed. 反复重跑 (U2) is the contributor's manual, repeated action, part of the problem; 自动重跑 (U3) is the bot's single automatic action, allowed only for infrastructure jitter. Same action, different actor and limit. | Is one automatic rerun a hard limit? If the rerun fails again with infrastructure jitter, should the bot rerun again or stop and post? |

### experience

| term | anchors | status | proposed definition | question for user |
|---|---|---|---|---|
| 判断依据 / 证据链接 (Judgement Basis / Evidence Link) | U3, U6, U7 | ambiguous | U3 says the bot posts the 判断依据 in the PR; U6 requires it to point back to specific log lines; U7 says a 结论 and 证据链接 appear on the PR. Either 证据链接 is the presentation form of the 判断依据 (one concept), or it is one part of it (two concepts). No utterance settles this. Canonical: 判断依据; 证据链接 goes under _Avoid_ if the user confirms they are the same thing. | Is the 判断依据 only the links to the log lines, or does it also include an explanation (for example which error keyword matched)? |

### shared

| term | anchors | status | proposed definition | question for user |
|---|---|---|---|---|
| PR (Pull Request) | U3, U7 | missing | The change a contributor proposes. Its CI tasks run, and the bot posts the conclusion and the judgement basis on it. Platform not stated (`unverified`). | Which platform hosts your PRs? Should the conclusion appear as a comment, as a check status, or both, so that a contributor "does not have to do anything" (U7)? |

### Terms not listed as business terms

- vLLM-Ascend (U1): project name, context only.
- "flake" and "triage" in the topic name: the Requester never said "flake"; "triage" is the glossary's avoided word for Requirements Analysis, but here it would mean classifying CI failures, a different concept. See question 8.

## Statement classification

Classified statement by statement. R = Requirement, F = Function, SS = System Specification, S = Solution.

| utterance | statement | class | note |
|---|---|---|---|
| U1 | 我是 vLLM-Ascend 的维护者 | context | Identifies the Requester as a Maintainer. |
| U1 | 每天有几百个 CI 任务跑在自建的 NPU 机器上 | context (scale fact) | Not stated as a constraint; the framer may raise it to an SS (throughput) only after confirming with the user. |
| U2 | 大约两成的失败其实是环境抖动，不是代码问题 | context (problem fact) | Ratio of infrastructure jitter among failures. |
| U2 | 贡献者分不出来，要么反复重跑，要么来问我们 | R | The problem scenario from the contributor's side: cannot distinguish the two causes, so reruns repeatedly or asks a maintainer. |
| U3 | 失败后先判断这次失败是代码问题还是环境问题 | F | The bot classifies a failed CI task's cause. Phrased as a bot; still a Function. |
| U3 | 是环境问题就自动重跑一次 | F | The bot reruns automatically when the cause is infrastructure jitter. "一次" is a bound that may become an SS (at most one automatic rerun). |
| U3 | 并且把判断依据贴在 PR 里 | F | The bot posts the judgement basis on the PR. |
| U4 | 现在我们的做法是维护者人工看日志，凭经验认几种常见的报错关键字 | current method | How the problem is handled today; not a Solution for the new system. |
| U4 | 很费时间，而且只有两三个人会认 | context (cost of current method) | Why the current method does not scale. |
| U5 | (replaced by U9) | — | Withdrawn by the Requester. |
| U9 | 判错的代价其实很大 | SS | Accuracy constraint on the judgement, stated from the user's side; not yet measurable. |
| U9 | 如果是代码问题却被当成环境问题重跑了，会浪费一个小时以上的机器时间 | SS | Cost of one misjudgement direction: more than one hour of machine time. |
| U9 | 还会掩盖真正的失败 | SS | Second cost: a code-problem failure is hidden from the contributor. |
| U6 | 判断依据必须能点回日志的具体行 | SS | Quality of the judgement basis: line-level traceability into the CI log. |
| U6 | 贡献者要能自己核对，不然他们不会信 | R (rationale) | Why line-level traceability matters: the contributor must be able to verify the conclusion and trust it. |
| U7 | 体验最好的情况是贡献者完全不用管 … 不需要来问维护者 | R | Target scenario from the contributor's side: no action, no question to a maintainer. |
| U7 | PR 上直接出现一条结论和证据链接 | F | What appears on the PR: one conclusion plus evidence links. |
| U8 | 环境问题这个说法太笼统，我们内部叫"基础设施抖动" | term definition | Fixes the canonical term; no R/F/SS/S content. |
| U8 | 专指机器、网络、调度这类和代码无关的失败 | term definition | Defines the scope of the category the bot must recognise. |
| U10 | 用户就是两类人：外部贡献者和我们这几个维护者 | context (users) | Answers "who is the user". |

No statement is a Solution: the Requester has named no engine, protocol, configuration or architecture. The word 机器人 and the topic name do not make U3 a Solution.

## Glossary delta

Proposed additions to `GLOSSARY.md`, in glossary format. Every definition is supported by an utterance unless marked `unverified`. Chinese words are the Requester's own.

### Flake triage (CI failure classification)

**Maintainer (维护者)**:
A member of the vLLM-Ascend project who owns its CI. Today maintainers diagnose failed CI tasks by reading CI logs and recognising error keywords; only two or three of them can.
_Avoid_: admin, owner, 我们 (when the group is meant)

**Contributor (贡献者)**:
Someone outside the maintainer group who opens a pull request and whose CI tasks run. A contributor cannot tell a code problem from infrastructure jitter and today either reruns repeatedly or asks a maintainer.
_Avoid_: 外部贡献者, developer, author, user (when a person is meant)

**CI Task (CI 任务)**:
One execution of a continuous-integration job on the self-hosted NPU machines. Several hundred run per day; each either passes or fails.
_Avoid_: CI job, pipeline, run

**Self-hosted NPU Machine (自建 NPU Machine / 自建 NPU 机器)**:
A machine owned by the project, equipped with an NPU, on which CI tasks execute. A rerun of one task occupies it for an hour or more.
_Avoid_: server, node, runner `unverified`

**Failure (失败)**:
The outcome of a CI task that did not pass. About two in ten failures are infrastructure jitter; the others are code problems.
_Avoid_: error, breakage, red, 真正的失败

**Code Problem (代码问题)**:
A failure whose cause lies in the change under test, not in the infrastructure. A code problem must not be rerun automatically: the rerun wastes an hour or more of machine time and hides the failure.
_Avoid_: real failure, genuine failure, bug `unverified`

**Infrastructure Jitter (基础设施抖动)**:
A failure caused by the machine, the network or the scheduler, unrelated to the code. It is the kind of failure the bot may rerun automatically.
_Avoid_: 环境抖动, 环境问题, environment problem, flake, flaky failure `unverified`

**Misjudgement (判错)**:
A conclusion whose cause category is wrong. A code problem judged as infrastructure jitter and rerun wastes an hour or more of machine time and hides the failure. The reverse direction and its cost are `unverified`.
_Avoid_: false positive, false negative `unverified`

**Machine Time (机器时间)**:
The time an NPU machine spends executing a CI task. It is wasted when a code-problem failure is rerun.

**Rerun (重跑)**:
Running the same CI task again after it failed. Contributors rerun repeatedly by hand today; the bot reruns once, automatically, and only for infrastructure jitter.
_Avoid_: retry, re-trigger, re-run

**CI Log (CI 日志)**:
The text output of a CI task's execution, in which the cause of a failure can be located down to a specific line.
_Avoid_: log (reserved as an avoided word for Run Record), output, 运行记录, 日志 without the CI qualifier

**Error Keyword (报错关键字)**:
A text pattern in the CI log that maintainers recognise from experience as the sign of a known cause. Only two or three maintainers know them.
_Avoid_: signature, pattern `unverified`

**Bot (机器人)**:
The system to be built, working name flake-triage-bot. What the Requester says it does (judge, rerun, post the judgement basis) are Functions; no technical means has been chosen.
_Avoid_: tool, agent, service, triage (reserved as an avoided word for Requirements Analysis)

**Judgement (判断)**:
The act of classifying one failure as a code problem or as infrastructure jitter.
_Avoid_: detection, classification

**Conclusion (结论)**:
The category the bot reaches for one failure, shown on the pull request in one line together with the judgement basis.
_Avoid_: verdict (reserved for a candidate's outcome), result, label

**Judgement Basis (判断依据)**:
What the bot posts on the pull request to justify its conclusion: pointers to the specific CI log lines that support it, so that a contributor can check the conclusion without a maintainer.
_Avoid_: reason, explanation `unverified`, 证据链接 (if the user confirms it is the same thing)

**Evidence Link (证据链接)**:
A clickable pointer from the pull request to the specific CI log line that supports the conclusion. Listed separately only until the user says whether it is the whole judgement basis or a part of it.
_Avoid_: link, reference

**Pull Request (PR)**:
The change a contributor proposes, whose CI tasks run and on which the bot posts the conclusion and the judgement basis. Platform `unverified`.
_Avoid_: merge request, MR

## Questions for the user

1. **Scope of the rerun-worthy category.** U8 defines 基础设施抖动 as machine, network and scheduling failures. In U3 and U9 you say 环境问题. Do you want the bot to rerun only those three kinds, or also other environment causes (image, dependency, configuration, quota)? Which of them may be rerun automatically?
2. **Two or three outcomes.** Is every failed CI task either a code problem or infrastructure jitter? When the bot cannot tell, what should it do: post "cannot tell", rerun anyway, or call a maintainer?
3. **The other misjudgement.** U9 describes a code problem wrongly rerun. What about infrastructure jitter wrongly reported as a code problem: does it happen today, what does it cost the contributor, and is it acceptable?
4. **Rerun limit.** Is 自动重跑一次 a hard limit of one? If the rerun fails again with infrastructure jitter, should the bot rerun again or stop and post on the PR?
5. **Judgement basis vs. evidence link.** U3 says 判断依据 is posted, U7 says 结论 and 证据链接 appear. Are 证据链接 the whole 判断依据, or one part of it? Should the basis also say which error keyword or pattern matched?
6. **Platform and form.** Which platform hosts your PRs, and in what form should the conclusion appear so that a contributor "does not have to do anything" (U7): a PR comment, a check status, or both?
7. **Trigger.** Should the bot judge every failed CI task on every PR, or only some (for example only on the first failure, or only when a label is set)? Does anything differ between contributor PRs and maintainer PRs?
8. **"Flake".** The topic is named flake-triage-bot but you never said "flake". Is a flake the same as 基础设施抖动, and which word should the team use?
