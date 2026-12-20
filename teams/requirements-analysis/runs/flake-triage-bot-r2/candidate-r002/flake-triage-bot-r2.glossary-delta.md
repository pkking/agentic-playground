from: ontologist | recorded by: framer | round: 1 | topic: flake-triage-bot-r2

# Glossary delta — flake-triage-bot-r2

Status: **proposed**, pending user confirmation (round 1, Ontologist pass 1).
Source: `teams/requirements-analysis/runs/flake-triage-bot-r2/02-term-review.md` (round 1, pass 1) and `teams/requirements-analysis/runs/flake-triage-bot-r2/01-interview-notes.md` (U1–U10; U5 replaced by U9, so no definition below uses U5).

This file records the Ontologist's pass-1 delta in entry form. None of these entries has been merged into `GLOSSARY.md`. None of the Requester's CI terms existed in the glossary before this round (the glossary only covers the agent-team domain), so every domain term below is **proposed** and waits for the user's confirmation. No term is `conflict`. The two glossary terms that apply directly are used in their glossary sense and are not redefined here: **Requester** (the maintainer speaking in U1) and **User** (glossary sense: the people the system serves).

Canonical-name decisions (all pending confirmation):
- 贡献者 / 外部贡献者 → **External Contributor (外部贡献者)**; avoid 贡献者 alone.
- 环境问题 / 环境抖动 / 基础设施抖动 → **Infrastructure Jitter (基础设施抖动)** (U8 names it); avoid 环境问题, 环境抖动, flake.
- 判断依据 → **Judgment Basis (判断依据)** = Conclusion + Log Evidence (U3 names it; U6/U7 split it into 结论 and 证据链接).
- 证据链接 → **Log Evidence (日志证据)**; it points into a CI Log, not the glossary's Evidence Anchor / Run Record.

Two near-collisions with glossary words are protected by Avoid-notes, not conflicts: *Run Record* stays reserved for agent-team runs (hence CI Log), and *Evidence Anchor* stays reserved for run records (hence Log Evidence). The glossary lists *triage* as Avoid only for naming the Requirements Analysis activity; the bot's Failure Triage is a different thing.

Proposed placement: a new section `## Flake triage (vLLM-Ascend CI)` in `GLOSSARY.md`.

## Term status summary (Ontologist, round 1, pass 1)

| term | category | anchors | status |
|---|---|---|---|
| 维护者 (Maintainer) | user | U1, U2, U4, U7, U10 | missing → proposed |
| 贡献者 / 外部贡献者 (External Contributor) | user | U2, U6, U7, U10 | ambiguous → canonical 外部贡献者 |
| 用户 (User) | user | U10 | defined (glossary sense) |
| Requester | user | U1 | defined (glossary) |
| vLLM-Ascend | shared | U1 | missing → proposed |
| CI 任务 (CI Job) | problem | U1 | missing → proposed (_unverified_: every CI job belongs to a PR) |
| 自建 NPU 机器 (Self-hosted NPU Machine) | problem | U1 | missing → proposed |
| 失败 (CI Failure) | problem | U2, U3, U9 | missing → proposed |
| 环境问题 / 环境抖动 / 基础设施抖动 (Infrastructure Jitter) | problem | U2, U3, U8, U9 | ambiguous → canonical 基础设施抖动 |
| 代码问题 (Code Problem) | problem | U2, U3, U9 | missing → proposed |
| 报错关键字 (Error Keyword) | problem | U4 | missing → proposed |
| 日志 (CI Log) | problem | U4, U6 | missing → proposed |
| 重跑 (Rerun) | problem / method | U2, U3, U9 | missing → proposed |
| 机器时间 (Machine Time) | problem | U9 | missing → proposed |
| 判错 (Misjudgment) | problem | U9 | missing → proposed (_unverified_: cost of direction b) |
| 失败分诊 (Failure Triage) | method | topic name only | missing → proposed |
| 机器人 (Triage Bot) | method | U3 | missing → proposed; a **Solution**, not the Requirement |
| 判断依据 (Judgment Basis) | method / experience | U3, U6, U7 | ambiguous → canonical 判断依据 = 结论 + 日志证据 |
| 结论 (Conclusion) | experience | U7 | missing → proposed |
| 证据链接 (Log Evidence) | experience | U6, U7 | missing → proposed |
| PR | method | U3, U7 | missing → proposed (_unverified_: every CI job runs for a PR) |

## Glossary delta

Proposed new section. Entries marked _unverified_ are not fully supported by an utterance.

### Flake triage (vLLM-Ascend CI)

**vLLM-Ascend** *(pending confirmation)*:
The project the maintainers look after. It has external contributors and runs its CI on self-hosted NPU machines.
_Avoid_: the project, vllm-ascend

**Maintainer (维护者)** *(pending confirmation)*:
A member of the vLLM-Ascend project who owns its CI, reads failure logs and answers contributors' questions about failures. Today only two or three maintainers can recognise the common failures.
_Avoid_: admin, owner

**External Contributor (外部贡献者)** *(pending confirmation)*:
A person who submits a change to vLLM-Ascend without being a maintainer. When a CI job fails, they cannot tell whether the failure is caused by their own code.
_Avoid_: 贡献者 (alone), user, developer

**Self-hosted NPU Machine (自建 NPU 机器)** *(pending confirmation)*:
The project's own machines with NPUs on which CI jobs run. A rerun occupies one for an hour or more.
_Avoid_: NPU box, runner

**CI Job (CI 任务)** *(pending confirmation)*:
One automated test execution of the project on the self-hosted NPU machines. Several hundred run per day. A CI job produces a CI Log and ends in pass or CI Failure. _unverified_: whether every CI job belongs to a PR.
_Avoid_: test, pipeline, run

**CI Log (日志)** *(pending confirmation)*:
The text output of a CI job, in which the cause of a CI Failure is visible. Log Evidence points to specific lines of it. Not the agent-team term Run Record.
_Avoid_: output, record

**CI Failure (失败)** *(pending confirmation)*:
The outcome of a CI job that did not pass. Every CI Failure is either a Code Problem or Infrastructure Jitter. About two in ten are Infrastructure Jitter.
_Avoid_: error, breakage

**Infrastructure Jitter (基础设施抖动)** *(pending confirmation)*:
A CI Failure caused by the machine, the network or the scheduler rather than by code. It goes away when the CI job is rerun without a code change.
_Avoid_: 环境问题, 环境抖动, flake

**Code Problem (代码问题)** *(pending confirmation)*:
A CI Failure caused by the code under test (the change or the project itself). It does not go away on rerun.
_Avoid_: 真正的失败, bug

**Error Keyword (报错关键字)** *(pending confirmation)*:
A text string in a CI Log that maintainers recognise, from experience, as the sign of a particular kind of CI Failure. The basis of today's manual Failure Triage.
_Avoid_: 报错模式, signature

**Failure Triage (失败分诊)** *(pending confirmation)*:
The act of deciding whether a CI Failure is a Code Problem or Infrastructure Jitter, and recording the Judgment Basis. Named after the topic "flake-triage-bot"; the user did not say 分诊.
_Avoid_: triage (alone), 判定

**Judgment Basis (判断依据)** *(pending confirmation)*:
What is posted on the PR: one Conclusion plus the Log Evidence that supports it, so that an External Contributor can check it against the CI Log.
_Avoid_: 解释, reasoning, 判断结果

**Conclusion (结论)** *(pending confirmation)*:
The part of a Judgment Basis that names the CI Failure as a Code Problem or as Infrastructure Jitter.
_Avoid_: 判断 (alone), 结果

**Log Evidence (日志证据)** *(pending confirmation)*:
The part of a Judgment Basis that points to specific lines of the CI Log. Not the agent-team term Evidence Anchor.
_Avoid_: 证据链接, Evidence Anchor

**Rerun (重跑)** *(pending confirmation)*:
Running the same CI job again without any code change. Today External Contributors rerun manually and repeatedly; the proposed Triage Bot reruns automatically once after judging a CI Failure as Infrastructure Jitter.
_Avoid_: 重试, retry, re-trigger

**Machine Time (机器时间)** *(pending confirmation)*:
The time a Self-hosted NPU Machine is occupied by a CI job. A wasted Rerun costs an hour or more of Machine Time.
_Avoid_: compute, compute time

**Misjudgment (判错)** *(pending confirmation)*:
A Conclusion that is wrong. Two directions: (a) a Code Problem judged as Infrastructure Jitter — wastes an hour or more of Machine Time and hides the real failure; (b) Infrastructure Jitter judged as a Code Problem — cost _unverified_.
_Avoid_: 误判, false positive, false negative

**Triage Bot (机器人)** *(pending confirmation)*:
The Requester's proposed Solution: an automated agent that, after a CI Failure, performs Failure Triage, reruns the CI job once when the Conclusion is Infrastructure Jitter, and posts the Judgment Basis on the PR.
_Avoid_: agent, 助手, tool

**PR** *(pending confirmation)*:
The GitHub pull request that carries an External Contributor's change. The Judgment Basis is posted there as a comment. _unverified_: whether every CI job runs for a PR.
_Avoid_: MR

## Questions for the user (carried into the brief's Open questions)

1. Scope of 基础设施抖动: environment faults that do not go away on rerun, and flaky tests caused by test code.
2. CI jobs without a PR, and where the Judgment Basis goes for them.
3. Whether 判断依据 is one item (conclusion + evidence) or two.
4. The cost of the other direction of 判错 (Infrastructure Jitter judged as Code Problem).
5. Whether 贡献者 and 外部贡献者 are the same people.
6. Whether "重跑一次" is a hard rule, and what happens when the rerun fails again.
