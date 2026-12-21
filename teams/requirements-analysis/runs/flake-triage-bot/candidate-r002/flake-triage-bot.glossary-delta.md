from: framer | to: reviewer | round: 1 | topic: flake-triage-bot | anchors: U1–U10

# Glossary delta — flake-triage-bot

Status: **proposed (pending confirmation)** — round 1. Nothing here is merged into `GLOSSARY.md`; every entry becomes a glossary term only after the user confirms it.
Source: `teams/requirements-analysis/runs/flake-triage-bot/02-term-review.md`（Ontologist, round 1, pass 3）
Brief: `teams/requirements-analysis/runs/flake-triage-bot/03-brief-draft.md`
Written by: framer, round 1 — this file records the Ontologist's delta from `02-term-review.md` in entry form, using the Ontologist's canonical names.

`GLOSSARY.md`（Agent Team Improvement + Requirements Analysis）contains no CI / flake vocabulary, so every domain term below is new and **proposed**. The Ontologist found **no term in `conflict`** with an existing glossary entry this round. Entries marked _unverified_ have no utterance for part of their definition.

Reserved words, not reused here: the glossary's **Verdict**（adopt/reject a candidate）and its _Avoid_ note on **Triage**（avoid as a synonym of Requirements Analysis）belong to other domains; nobody should reuse them for the bot's 判断结果.

Analysis vocabulary used in its glossary sense and not changed: **Requester**（the Maintainer speaking in U1, who is one of the two user classes, U10）、**Solution** / **XY Problem**（the 机器人 of U3 is the Solution the Requester brought, not the Requirement）.

Correction respected: U5（"机器人判错的代价不大"）was replaced by U9 in the same round. No entry below rests on U5; Misjudgment is anchored to U9.

## Users

**Maintainer (维护者)** *(pending confirmation, missing)*:
The few people who own the vLLM-Ascend repository, currently recognise failure kinds by experience, and answer contributors' questions. The Requester of this requirement is a maintainer. One of the two user classes. [U1, U4, U7, U10]
_Avoid_: admin, owner, 我们

**Contributor (贡献者)** *(pending confirmation, missing)*:
An external person who submits a pull request to vLLM-Ascend and cannot tell a code problem from an infrastructure flake; today they either rerun repeatedly or ask the maintainers. One of the two user classes. [U2, U6, U7, U10]
_Avoid_: developer, author, 外部人员

**User (用户)** *(pending confirmation, missing)*:
The people the bot serves. Exactly two classes: Contributor and Maintainer. Not the same as the Requester, who is the maintainer that brought this requirement. [U10]
_Avoid_: Requester (when the people served are meant), 客户

## Problem

**CI Job (CI 任务)** *(pending confirmation, missing)*:
One continuous-integration task run on the self-hosted NPU machines as part of vLLM-Ascend's daily test load; several hundred run per day. _unverified_: that every job belongs to a pull request. [U1]
_Avoid_: task, run, pipeline, check

**NPU Machine (NPU 机器)** *(pending confirmation, missing)*:
A self-hosted Ascend NPU machine on which CI jobs run; its Machine Time is the scarce resource wasted by a wrong rerun. [U1, U9]
_Avoid_: 环境, 机器 (alone); _unverified_: runner

**Failure (失败)** *(pending confirmation, missing)*:
A CI job that does not end successfully. Every Failure is either a Code Problem or an Infrastructure Flake. [U2, U3, U8, U9]
_Avoid_: error, 报错 (a keyword is an error; a job is a failure)

**Code Problem (代码问题)** *(pending confirmation, missing)*:
A Failure caused by the change under test. A Rerun does not fix it; rerunning it anyway wastes an hour or more of Machine Time and hides the real failure (U9). Canonical: 代码问题; 真正的失败 (U9) is the same thing. [U2, U3, U9]
_Avoid_: real failure, true failure, 真正的失败, code bug

**Infrastructure Flake (基础设施抖动)** *(pending confirmation, missing)*:
A Failure caused by the machine, the network, or the scheduler — anything unrelated to the code (U8). About one in five failures (U2). A Rerun is the correct response. Canonical: 基础设施抖动 (the user's internal name, U8); 环境抖动 (U2) and 环境问题 (U3, U8) are the user's wording for the same thing, rejected in U8 as too vague. Open (Q1): whether the cause list is complete and whether the bare English word "flake" is an accepted synonym. [U2, U3, U8]
_Avoid_: environment flake, 环境抖动, environment problem, 环境问题, infra issue, flake (as a bare word — see Q1)

**Misjudgment (判错)** *(pending confirmation, missing)*:
A Triage Decision that classifies a Failure as the wrong kind. Per U9 the costly direction is a Code Problem treated as an Infrastructure Flake and rerun: an hour or more of Machine Time wasted and the real failure hidden. _unverified_: the cost of the opposite direction (an Infrastructure Flake judged a Code Problem); U5, which denied the cost, was withdrawn. [U9]
_Avoid_: false positive / false negative (the direction must be stated explicitly), 误判 (unless the direction is stated)

**Machine Time (机器时间)** *(pending confirmation, missing)*:
NPU machine hours consumed by a CI Job or a Rerun; the unit of cost for a wasted Rerun (an hour or more). _unverified_: whether "an hour or more" is the job's own run time or includes queueing. [U9]
_Avoid_: compute, 算力, resources

**Error Keyword (报错关键字)** *(pending confirmation, missing)*:
A text pattern a Maintainer recognises in a CI Log to identify a failure kind; the current manual method, known to only two or three maintainers. [U4]
_Avoid_: signature, pattern, rule

## Method

**Bot (机器人)** *(pending confirmation, missing)*:
The automated agent the Requester proposes in U3: after a Failure it produces a Triage Decision, reruns an Infrastructure Flake once, and posts the Decision with Triage Evidence on the PR. Recorded as the Solution, not as a Requirement; it does not appear in the brief outside the opening-utterance quote. [U3]
_Avoid_: tool, script, agent, triager

**Rerun (重跑)** *(pending confirmation, missing)*:
Running the same CI Job again with no change to the code. Done manually and repeatedly by Contributors today (U2); the user's stated expectation is a single automatic Rerun for an Infrastructure Flake (U3, U9). _unverified_: what happens when the job fails again after that one Rerun; whether the rerun must be performed by the system itself. [U2, U3, U9]
_Avoid_: retry, re-run, 再跑一次, 重试

**Triage Decision (判断结果)** *(pending confirmation, ambiguous)*:
The Bot's classification of one Failure: Code Problem or Infrastructure Flake. Canonical: 判断结果; 判断 and 结论 (U3, U7) refer to the same thing. _unverified_: whether "cannot decide" is a permitted third outcome. [U3, U7, U9]
_Avoid_: 结论, 判断 (alone), verdict (reserved for the improvement cycle), diagnosis

**Triage Evidence (判断依据)** *(pending confirmation, ambiguous)*:
The basis for a Triage Decision, posted on the PR, linking to the specific CI Log lines that support it so a Contributor can verify it; without that, contributors will not trust the decision (U6). Canonical: 判断依据; 证据链接 (U7) is the form the evidence takes and is folded into this term. Open (Q2): which log is meant and whether a single log line has a stable URL today. [U3, U6, U7]
_Avoid_: 证据链接, explanation, reason, 分析, evidence anchor (reserved for run records)

**CI Log (日志)** *(pending confirmation, missing)*:
The output text produced by a CI Job, read by Maintainers today (U4) and the target of Triage Evidence links (U6). Distinct from the glossary's Run Record, which _Avoid_s "log". _unverified_: console output, a test-report file, or both. [U4, U6]
_Avoid_: run record, trace, output (alone)

## Shared

**PR** *(pending confirmation, missing)*:
The pull request on which the Bot posts the Triage Decision and Triage Evidence. A general term; defined only to fix the surface on which the bot's output appears. [U3, U6, U7]
_Avoid_: MR, change request

## Questions for the user (carried into the brief's Open questions)

- Q1 (基础设施抖动): Is the cause list in U8（机器、网络、调度）complete? Is the English word "flake" an accepted synonym?
- Q2 (判断依据 / 日志): Which log is meant by "点回日志的具体行" (U6)? Is there a stable URL for a single log line today?
- Q3 (重跑): If the rerun fails again, what should happen?
- Q4 (用户 / 报错关键字): What do maintainers do with the bot? Who owns the Error Keyword list afterwards?
- Q5 (判断结果): Strictly binary, or is "cannot decide" permitted?
- Q6 (判错): What is the cost when an Infrastructure Flake is judged a Code Problem?
