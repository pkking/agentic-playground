from: framer | to: reviewer | round: 1 | topic: flake-triage-bot-r2

# Glossary delta — flake-triage-bot-r2

Status: **proposed (pending confirmation)** — round 1. Nothing here is merged into `GLOSSARY.md`; every entry becomes a glossary term only after the user confirms it.
Source: `teams/requirements-analysis/runs/flake-triage-bot-r2/02-term-review.md` (Ontologist, round 1, pass 2)
Brief: `teams/requirements-analysis/runs/flake-triage-bot-r2/03-brief-draft.md`

`GLOSSARY.md` defines only the agent-team and requirements-analysis vocabulary, so no CI term is `defined` and no CI term is in `conflict` with it. Every entry below is the Ontologist's proposal, copied in glossary format; each definition is supported by the utterance(s) in brackets, and parts marked `unverified` have no utterance. Chinese words are the Requester's own.

Naming cautions carried from the term review: **CI 日志** keeps the qualifier CI and is never shortened to 日志 (the glossary reserves "log" as the avoided word for Run Record). The bot's output is a **Conclusion (结论)**, never a Verdict (reserved for a candidate's outcome). "triage" stays an avoided word for Requirements Analysis; the topic name does not change that.

Correction respected: U5 was replaced by U9 in the same round; no entry below rests on U5.

## Flake triage (CI failure classification)

### user

**Maintainer (维护者)** *(pending confirmation)*:
A member of the vLLM-Ascend project who owns the CI. Today maintainers diagnose failed CI tasks by reading CI logs and recognising error keywords; only two or three of them can. [U1, U2, U4, U7, U10]
_Avoid_: admin, owner, 我们 (when the group is meant)

**Contributor (贡献者)** *(pending confirmation)*:
Someone outside the maintainer group who opens a pull request and whose CI tasks run. A contributor cannot tell a code problem from infrastructure jitter and today either reruns repeatedly or asks a maintainer. [U2, U6, U7, U10]
_Avoid_: 外部贡献者, developer, author, user (when a person is meant)

**User (用户)** *(pending confirmation, general word)*:
Collective word for the two user classes, contributor and maintainer. It does not mean the Requester. [U10]
_Avoid_: —

### problem

**CI Task (CI 任务)** *(pending confirmation)*:
One execution of a continuous-integration job on the self-hosted NPU machines. Several hundred run per day; each either passes or fails. [U1]
_Avoid_: CI job, pipeline, run

**Self-hosted NPU Machine (自建 NPU 机器)** *(pending confirmation)*:
A machine owned by the project, equipped with an NPU, on which CI tasks execute. A rerun of one task occupies it for an hour or more. [U1, U8, U9]
_Avoid_: server, node, runner `unverified`

**Failure (失败)** *(pending confirmation)*:
The outcome of a CI task that did not pass. About two in ten failures are infrastructure jitter; the others are code problems. [U2, U3, U9]
_Avoid_: error, breakage, red, 真正的失败
_Open_: whether every failure is either a code problem or infrastructure jitter, or whether some are neither / cannot be told.

**Code Problem (代码问题)** *(pending confirmation)*:
A failure whose cause lies in the change under test, not in the infrastructure. A code problem must not be rerun automatically: the rerun wastes an hour or more of machine time and hides the failure. [U2, U3, U9]
_Avoid_: real failure, genuine failure, bug `unverified`

**Infrastructure Jitter (基础设施抖动)** *(pending confirmation)*:
A failure caused by the machine, the network or the scheduler, unrelated to the code. It is the kind of failure the bot may rerun automatically. [U3, U8]
_Avoid_: 环境抖动, 环境问题, environment problem, flake, flaky failure `unverified`
_Open_: whether image, dependency, configuration or quota failures also belong here, and which of them may be rerun automatically.

**Misjudgement (判错)** *(pending confirmation)*:
A conclusion whose cause category is wrong. A code problem judged as infrastructure jitter and rerun wastes an hour or more of machine time and hides the failure. The reverse direction and its cost are `unverified`. [U9]
_Avoid_: false positive, false negative `unverified`

**Machine Time (机器时间)** *(pending confirmation)*:
The time an NPU machine spends executing a CI task. It is wasted when a code-problem failure is rerun (more than one hour per case). [U9]
_Avoid_: —

### method

**CI Log (CI 日志)** *(pending confirmation)*:
The text output of a CI task's execution, in which the cause of a failure can be located down to a specific line. [U4, U6]
_Avoid_: log (reserved as an avoided word for Run Record), output, 运行记录, 日志 without the CI qualifier

**Error Keyword (报错关键字)** *(pending confirmation)*:
A text pattern in the CI log that maintainers recognise from experience as the sign of a known cause. Only a few common ones are recognised, and only two or three maintainers know them. [U4]
_Avoid_: signature, pattern `unverified`

**Bot (机器人)** *(pending confirmation)*:
The system to be built, working name flake-triage-bot. What the Requester says it does (judge, rerun, post the judgement basis) are Functions; no technical means has been chosen. [U3]
_Avoid_: tool, agent, service, triage (reserved as an avoided word for Requirements Analysis)

**Judgement (判断)** *(pending confirmation)*:
The act of classifying one failure as a code problem or as infrastructure jitter. [U3]
_Avoid_: detection, classification

**Conclusion (结论)** *(pending confirmation)*:
The category the bot reaches for one failure, shown on the pull request in one line together with the judgement basis. [U7]
_Avoid_: verdict (reserved for a candidate's outcome), result, label

**Rerun (重跑)** *(pending confirmation)*:
Running the same CI task again after it failed. Contributors rerun repeatedly by hand today; the bot reruns once, automatically, and only for infrastructure jitter. [U2, U3, U9]
_Avoid_: retry, re-trigger, re-run
_Open_: whether one automatic rerun is a hard limit, and what happens when the rerun fails again with infrastructure jitter.

### experience

**Judgement Basis (判断依据)** *(pending confirmation)*:
What the bot posts on the pull request to justify its conclusion: pointers to the specific CI log lines that support it, so that a contributor can check the conclusion without a maintainer. [U3, U6, U7]
_Avoid_: reason, explanation `unverified`, 证据链接 (if the user confirms it is the same thing)
_Open_: whether it consists only of links to CI log lines or also includes an explanation (for example which error keyword matched).

**Evidence Link (证据链接)** *(pending confirmation)*:
A clickable pointer from the pull request to the specific CI log line that supports the conclusion. Listed separately only until the user says whether it is the whole judgement basis or a part of it. [U7]
_Avoid_: link, reference

### shared

**Pull Request (PR)** *(pending confirmation)*:
The change a contributor proposes, whose CI tasks run and on which the bot posts the conclusion and the judgement basis. Platform `unverified`. [U3, U7]
_Avoid_: merge request, MR
