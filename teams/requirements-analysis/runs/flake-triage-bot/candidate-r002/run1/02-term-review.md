from: ontologist | to: framer, interviewer | round: 1 | pass: 3 | topic: flake-triage-bot

Input: `01-interview-notes.md` (U1–U10, U9 replaces U5). Glossary: `GLOSSARY.md` (agent-team and requirements-analysis terms only; nothing from the CI/flake domain is defined yet, so every domain term is `missing` or `ambiguous`).

## Term table

| term | anchors | status | proposed definition | question for user |
|---|---|---|---|---|
| 维护者 (Maintainer) | U1, U4, U7, U10 | missing | The few people who own vLLM-Ascend, currently recognise failures by experience, and answer contributors' questions. The Requester is one of them. | — |
| 贡献者 (Contributor) | U2, U6, U7, U10 | missing | External people who submit PRs to vLLM-Ascend; they cannot tell a code problem from an infrastructure flake and today either rerun repeatedly or ask the maintainers. | — |
| 用户 (User) | U10 | missing | The people the bot serves: exactly two classes, contributors and maintainers. Not the same as the glossary's Requester, who is the maintainer that brought this requirement. | Q4 |
| CI 任务 (CI Job) | U1 | missing | One continuous-integration task that runs on the self-hosted NPU machines; several hundred run per day. _Whether a job is always tied to a PR is **unverified**._ | — |
| NPU 机器 (NPU Machine) | U1, U9 | missing | The self-hosted Ascend NPU machines the CI jobs run on; their time is the scarce resource wasted by a wrong rerun. | — |
| 失败 (Failure) | U2, U3, U9 | missing | A CI job that does not end successfully. Every failure is either a code problem or an infrastructure flake (U3, U8). | Q5 |
| 代码问题 (Code Problem) | U2, U3, U9 | missing | A failure caused by the change under test. A rerun does not fix it; rerunning it anyway wastes an hour or more of machine time and hides the real failure (U9). | — |
| 真正的失败 | U9 | ambiguous | Same thing as 代码问题 ("掩盖真正的失败" = masking the code problem). Canonical: 代码问题. | — |
| 基础设施抖动 (Infrastructure Flake) | U2, U3, U8 | missing | A failure caused by the machine, the network, or the scheduler — anything unrelated to the code (U8). A rerun is the correct response. | Q1 |
| 环境抖动 | U2 | ambiguous | U2's wording for what U8 names 基础设施抖动. Canonical: 基础设施抖动. | — |
| 环境问题 | U3, U8 | ambiguous | U8 explicitly rejects this as too vague; use 基础设施抖动. Canonical: 基础设施抖动. | — |
| 机器人 (Bot) | U3 | missing | The automated agent to be built: after a failure it decides code problem vs. infrastructure flake, reruns once for a flake, and posts the decision with evidence on the PR. Note for framer: U3 states a Solution, not the Requirement. | — |
| 重跑 (Rerun) | U2, U3, U9 | missing | Running the same CI job again with no code change. Used for two actors: contributors' repeated manual reruns today (U2), and the bot's single automatic rerun (U3, U9). | Q3 |
| 判断 / 结论 (Triage Decision) | U3, U5, U7, U9 | ambiguous | The bot's classification of one failure: code problem or infrastructure flake. 判断 and 结论 refer to the same thing; canonical 判断结果. _Whether "cannot decide" is a permitted outcome is **unverified**._ | Q5 |
| 判断依据 / 证据链接 (Triage Evidence) | U3, U6, U7 | ambiguous | The basis for a triage decision, posted on the PR, which must link back to the specific log lines so a contributor can verify it (U6). 证据链接 is the form the evidence takes; fold into 判断依据. | Q2 |
| 判错 (Misjudgment) | U5→U9 | missing | The bot classifies a failure as the wrong kind. Per U9 the costly direction is code problem → treated as flake and rerun. _The cost of the opposite direction is **unverified** (U5 was withdrawn)._ | Q6 |
| 日志 (CI Log) | U4, U6 | missing | The output text of a CI job, which maintainers read today and which the evidence must point into. Distinct from the glossary's Run Record (which _Avoid_s "log"). | Q2 |
| 报错关键字 (Error Keyword) | U4 | missing | A substring maintainers look for in a CI log to recognise a failure kind; only two or three people know them today. | Q4 |
| 机器时间 (Machine Time) | U9 | missing | NPU machine hours consumed by a CI job; the unit of cost for a wrong rerun (an hour or more). | — |
| PR | U3, U6, U7 | missing | The pull request on which the bot posts the decision and evidence. General term; define only to fix the surface where the bot's output appears. | — |

Categories:
- **user**: 维护者, 贡献者, 用户
- **problem**: CI 任务, NPU 机器, 失败, 代码问题, 基础设施抖动, 判错, 机器时间, 报错关键字
- **method**: 机器人, 重跑, 判断结果, 判断依据, 日志
- **experience**: (none unique; PR is the surface) — PR → `shared`

No term conflicts with an existing glossary entry. Glossary "Verdict" (adopt/reject a candidate) and "Triage" (avoid as a synonym of Requirements Analysis) belong to other domains; flag only so nobody reuses them for the bot's 判断结果.

## Glossary delta

Proposed new section. Definitions are supported by the cited utterances unless marked **unverified**.

### Flake triage (vLLM-Ascend CI)

**Maintainer** (维护者):
The few people who own the vLLM-Ascend repository, currently recognise failure kinds by experience, and answer contributors' questions. The Requester of this requirement is a maintainer.
_Avoid_: admin, owner, 我们

**Contributor** (贡献者):
An external person who submits a pull request to vLLM-Ascend and cannot tell a code problem from an infrastructure flake.
_Avoid_: developer, author, 外部人员

**User** (用户):
The people the bot serves. Exactly two classes: Contributor and Maintainer. Not the Requester.
_Avoid_: Requester (when the people served are meant), 客户

**CI Job** (CI 任务):
One continuous-integration task run on the self-hosted NPU machines as part of vLLM-Ascend's daily test load. **unverified**: that every job belongs to a pull request.
_Avoid_: task, run, pipeline, check

**NPU Machine** (NPU 机器):
A self-hosted Ascend NPU machine on which CI jobs run; its Machine Time is the scarce resource.
_Avoid_: 环境, 机器 (alone), runner **unverified**

**Failure** (失败):
A CI Job that does not end successfully. Every Failure is either a Code Problem or an Infrastructure Flake.
_Avoid_: error, 报错 (a keyword is an error, a job is a failure)

**Code Problem** (代码问题):
A Failure caused by the change under test. A Rerun does not fix it; rerunning it wastes Machine Time and hides the real failure.
_Avoid_: real failure, true failure, 真正的失败, code bug

**Infrastructure Flake** (基础设施抖动):
A Failure caused by the machine, the network, or the scheduler, unrelated to the code. A Rerun is the correct response.
_Avoid_: environment flake, 环境抖动, environment problem, 环境问题, infra issue, flake (as a bare word — see Q1)

**Bot** (机器人):
The automated agent to be built: after a Failure it produces a Triage Decision, reruns an Infrastructure Flake once, and posts the Decision with Triage Evidence on the PR.
_Avoid_: tool, script, agent, triager

**Rerun** (重跑):
Running the same CI Job again with no change to the code. Done manually and repeatedly by Contributors today; done once and automatically by the Bot for an Infrastructure Flake.
_Avoid_: retry, re-run, 再跑一次, 重试

**Triage Decision** (判断结果):
The Bot's classification of one Failure: Code Problem or Infrastructure Flake. **unverified**: that "cannot decide" is a permitted third outcome.
_Avoid_: 结论, 判断 (alone), verdict (reserved for the improvement cycle), diagnosis

**Triage Evidence** (判断依据):
The basis for a Triage Decision, posted on the PR, linking to the specific CI Log lines that support it so a Contributor can verify it.
_Avoid_: 证据链接, explanation, reason, 分析, evidence anchor (reserved for run records)

**Misjudgment** (判错):
A Triage Decision that classifies a Failure as the wrong kind. Treating a Code Problem as an Infrastructure Flake costs an hour or more of Machine Time and hides the real failure.
_Avoid_: false positive / false negative (direction must be stated explicitly)

**CI Log** (日志):
The output text produced by a CI Job, read by Maintainers today and the target of Triage Evidence links.
_Avoid_: run record, trace, output (alone)

**Error Keyword** (报错关键字):
A text pattern a Maintainer recognises in a CI Log to identify a failure kind; the current manual method.
_Avoid_: signature, pattern, rule

**Machine Time** (机器时间):
NPU machine hours consumed by a CI Job or Rerun; the unit of cost for a wasted Rerun.
_Avoid_: compute, 算力, resources

**PR**:
The pull request on which the Bot posts the Triage Decision and Triage Evidence.
_Avoid_: MR, change request

## Questions for the user

- Q1 (基础设施抖动): U8 names 机器、网络、调度 as the causes. Is that list complete (e.g. image/dependency download, quota, timeouts)? And is the English word "flake" — as in the project name flake-triage-bot — an accepted synonym for 基础设施抖动, or should it be avoided?
- Q2 (判断依据 / 日志): "点回日志的具体行" (U6) — which log do you mean: the CI job's console output, a test-report file, or both? Is there today a stable URL for a single log line?
- Q3 (重跑): U3 says the bot reruns *once*. If the rerun fails again, what should happen — post the decision and stop, or rerun again?
- Q4 (用户 / 报错关键字): U10 says maintainers are also users. What do maintainers do with the bot — only read its decisions on PRs, or also maintain the Error Keyword list? Who owns that list after the bot exists?
- Q5 (判断结果): Is the decision strictly binary (code problem / infrastructure flake), or is "cannot decide" a permitted outcome that gets posted without a rerun?
- Q6 (判错): U9 replaces U5 and names the cost of code problem → rerun. What is the cost when an Infrastructure Flake is judged a Code Problem and not rerun — just today's manual rerun by the contributor, or something more?
