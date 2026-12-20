from: framer | to: reviewer | round: 1 | topic: flake-triage-bot-r3 | anchors: U1–U10

# Glossary delta — flake-triage-bot-r3

Status: **proposed (pending confirmation)** — round 1, pass 2. Nothing here is merged into `GLOSSARY.md`; every entry becomes a glossary term only after the user confirms it.
Source: `teams/requirements-analysis/runs/flake-triage-bot-r3/02-term-review.md` (Ontologist, round 1, pass 2)
Brief: `teams/requirements-analysis/runs/flake-triage-bot-r3/03-brief-draft.md`
Written by: framer, round 1 — this file records the Ontologist's delta from `02-term-review.md` in entry form, using the Ontologist's canonical names and category order.

`GLOSSARY.md` (agent-team / requirements-analysis vocabulary) contains no CI vocabulary, so every domain term below is new and **proposed**. The Ontologist found no term in `conflict` with an existing glossary entry. One name is settled by the Requester in an utterance: U8 says 环境问题 is too vague and that the internal term is **基础设施抖动**; only its scope is pending. Everything else is *pending confirmation*. Entries marked _Open_ carry a question the Ontologist has asked the user; entries marked _unverified_ have no utterance for that part of the definition.

Changes since pass 1: the Requester (defined) and 用户 (not a term; must not be used bare) are listed; **Machine Time** and **vLLM-Ascend** have entries; **Code Problem** no longer asserts "caused by the PR's change" — that scope is in no utterance and is asked (Q7); **CI Job Failure** notes that U2's 两成 refers to failures, not to CI jobs.

Reserved words, not reused here: the glossary's **log** belongs to Run Record, so the Requester's 日志 is named **CI Log (CI 日志)** — a different thing, never written as bare "log". The Requester's word **用户** is not a term: U10 says it means exactly two kinds of people, 贡献者 and 维护者, so the brief writes those out. The Requester's word **判错** is not used on its own: it is split into 误报 and 漏报, of which only 误报 has a stated cost (U9).

Correction respected: U5 ("机器人判错的代价不大") was replaced by U9 in the same round. No entry rests on U5; the cost of a misclassification is anchored to U9 only and is written as the cost the Requester stated, not as a prohibition.

Anchors are utterance numbers in `teams/requirements-analysis/runs/flake-triage-bot-r3/01-interview-notes.md`.

### CI failure triage (CI 失败分拣)

#### user

**Requester（需求提出方）** — `defined` (glossary meaning applies):
The person who brings this requirement: the vLLM-Ascend maintainer in U1. He is also one of the two kinds of user (U10). [U1]
_Avoid_: User (when the person is meant), customer

**用户** — `missing`, not a term:
The Requester's word in U10 for the people the triage bot serves: exactly two kinds, contributors and maintainers. Never write "用户" or "user" bare; write 贡献者 / 维护者. [U10]

**Contributor (贡献者)** *(pending confirmation, missing — canonical for 外部贡献者)*:
An external person who submits a PR to vLLM-Ascend. They cannot tell an infrastructure flake from a code problem themselves and must be able to check the evidence on their own. U10's 外部贡献者 is the same person, used to contrast with 维护者. [U2, U6, U7, U10]
_Avoid_: 外部贡献者, user, author (when the contributor is meant)

**Maintainer (维护者)** *(pending confirmation, missing)*:
A member of the vLLM-Ascend project. Today they triage failed CI jobs by hand and are the ones contributors come to with questions. Only two or three of them recognise the error keywords. The Requester is one. [U1, U2, U4, U7, U10]
_Avoid_: admin, owner, 我们 (when the group is meant)

#### problem

**CI Job Failure (失败)** *(pending confirmation, missing)*:
A CI job that ends in a failed state. About two in ten **failures** (not two in ten jobs) are not caused by code. [U2, U3, U4, U9]
_Avoid_: broken build, red
_Open_: Q6 — can every failure be classed as either 代码问题 or 基础设施抖动, and what should the bot show when it cannot tell?

**Infrastructure Flake (基础设施抖动)** *(name settled by the Requester in U8; scope pending confirmation — canonical for 环境抖动 / 环境问题)*:
A CI job failure caused by the machine, the network or the scheduler, unrelated to the code. This is the team's internal term. [U8 (U2, U3, U9)]
_Avoid_: 环境抖动, 环境问题, flaky test, infra issue
_Open_: Q4 — should the PR comment shown to contributors use the internal term or a plainer wording? Q5 — does the Requester's 环境问题 in U3 / U9 cover exactly this scope, or also images, dependencies, configuration or quotas, and which of those may be rerun automatically?

**Code Problem (代码问题)** *(pending confirmation, missing)*:
A CI job failure caused by code, not by infrastructure. Rerunning does not fix it; a rerun wastes machine time and hides the real failure. _Unverified_: whether "code" means the PR's own change only or any code in the repository. [U2, U3, U9]
_Avoid_: real failure, true failure, code bug, 真正的失败
_Open_: Q7 — does 代码问题 mean "the PR's change broke it", or any code-side failure, including one already present in the code base?

**False Positive (误报)** *(pending confirmation, missing)*:
A code problem that the triage bot classifies as an infrastructure flake. It triggers a wasted rerun of an hour or more of machine time and hides the code problem. [U9]
_Avoid_: 判错 (bare), false flake

**False Negative (漏报)** *(pending confirmation, missing — unverified cost)*:
An infrastructure flake that the triage bot classifies as a code problem, so that no rerun happens. The category follows from U3; that its cost is small is claimed only in the replaced U5 and is therefore unverified. [U3]
_Avoid_: 判错 (bare), missed flake
_Open_: Q2 — what does a false negative cost, and how many per day are acceptable?

**Machine Time (机器时间)** *(pending confirmation, missing)*:
The time a self-hosted NPU machine is occupied by a CI job. It is the unit of cost of a wasted rerun: more than one hour per false positive. [U9]
_Avoid_: compute, GPU/NPU hours, wall time

**Error Keyword (报错关键字)** *(pending confirmation, missing)*:
A text pattern in a CI log that maintainers recognise from experience as the sign of a known kind of failure. Today the only triage method, known by two or three people. [U4]
_Avoid_: error signature, pattern, known error

#### method

**Triage Bot (分拣机器人)** *(pending confirmation, missing — the Requester's word is 机器人)*:
The system under analysis, named by the Requester; a Function, not a Solution. Given a failed CI job, it produces a triage conclusion with evidence, posts them on the PR, and reruns the job once when the conclusion is infrastructure flake. [U3]
_Avoid_: 机器人 (bare), tool, script, agent
_Open_: Q8 — does "机器人" include the rerun, or is the rerun a separate step owned by the CI system?

**Triage Conclusion (分诊结论)** *(pending confirmation, missing)*:
The classification of one failed CI job as either an infrastructure flake or a code problem, shown as one entry on the PR. [U3, U7]
_Avoid_: 判定, label, result
_Open_: Q6.

**Evidence (判断依据)** *(pending confirmation, ambiguous — canonical for 证据链接)*:
The justification for a triage conclusion. Every part of it must point to specific lines of the CI log so that a contributor can check it without a maintainer. _Unverified_: whether it also contains a written explanation. [U3, U6]
_Avoid_: 证据链接 (pending Q1), explanation, reason
_Open_: Q1 — are 判断依据 (U3, U6) and 证据链接 (U7) one thing — links to log lines, with or without a written explanation — or two separate items on the PR?

**证据链接** *(ambiguous)*:
The Requester's word in U7 for what appears on the PR next to the conclusion. Use 判断依据 until Q1 is answered. Where U7 is quoted, keep the verbatim "一条结论和证据链接" rather than a half-paraphrase such as "结论和证据". [U7]
_Open_: Q1.

**Rerun (重跑)** *(pending confirmation, missing)*:
Running the same CI job on the same PR again after a failure. Contributors do it repeatedly today; the bot does it once after an infrastructure-flake conclusion. [U2, U3, U9]
_Avoid_: retry, retrigger, restart
_Open_: Q3 — after the one automatic rerun, if the job fails again, what should appear on the PR, and is "once" a hard limit?

**CI Log (CI 日志)** *(pending confirmation, missing)*:
The text output of a CI job. Maintainers read it by hand today; the evidence must link to its specific lines. Not the glossary's Run Record. [U4, U6]
_Avoid_: log (bare), output, trace

**CI Job (CI 任务)** *(pending confirmation, missing)*:
One scheduled run of automated checks on a PR in the vLLM-Ascend repository, executed on the project's self-hosted NPU machines; several hundred run per day. [U1]
_Avoid_: build, pipeline, run

**Self-hosted NPU Machine (自建 NPU 机器)** *(pending confirmation, missing)*:
The NPU servers that the vLLM-Ascend project operates itself and that run its CI jobs. [U1]
_Avoid_: runner, agent (CI sense), cloud machine

**Pull Request (PR)** *(pending confirmation, missing)*:
A pull request to vLLM-Ascend. It is where the contributor's change is discussed and where the triage conclusion and evidence appear. The platform is not named. [U3, U7]
_Avoid_: MR, change request

#### experience

No new term. U7 — the contributor does nothing; the conclusion and evidence simply appear on the PR — is the best-case experience for the terms 分诊结论 / 判断依据; 自我核对 (U6) belongs here too. [U6, U7]

#### shared

**vLLM-Ascend** *(pending confirmation, missing — proper name)*:
The open-source project the Requester maintains; its CI runs on self-hosted NPU machines. [U1]
_Avoid_: the project, the repo (bare)
