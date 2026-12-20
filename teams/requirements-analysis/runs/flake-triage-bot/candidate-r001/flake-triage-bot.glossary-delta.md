# Glossary delta — flake-triage-bot

Status: **proposed (pending confirmation)** — round 1. Nothing here is merged into `GLOSSARY.md`; every entry becomes a glossary term only after the user confirms it.
Source: `teams/requirements-analysis/runs/flake-triage-bot/02-term-review.md` (Ontologist, pass 2)
Brief: `teams/requirements-analysis/runs/flake-triage-bot/03-brief-draft.md`
Written by: framer, round 1

`GLOSSARY.md` has no CI / flake vocabulary, so every entry below is new. The Ontologist found **no `conflict`** with the glossary; every domain term is `missing` or `ambiguous`, hence proposed *(pending confirmation)*. Entries marked `unverified` have no utterance for part of their definition.

Glossary terms used in their glossary sense and not changed: **Requester** (the speaking maintainer, U1), **Requirement** (U1 + U2 + U6 + U7), **Function**, **System Specification** (U9), **Solution** (U3), **XY Problem** (the request has this shape). Glossary terms deliberately **not** reused for this domain: **Evidence Anchor** (points into a run record; Triage Evidence points into a CI log), **Verdict** (adopt / reject a candidate; the posted result is a Triage Conclusion), **Run Record** (a CI log is not a run record), **Replay** (a rerun repeats the CI job, not a team run), **Diagnosis Report / Hypothesis / Verified Finding** (why a *team run* failed; not a triage).

Correction respected: U5 ("机器人判错的代价不大") was replaced by U9 in the same round. No entry below rests on U5; 判错 appears only as an _Avoid_ form of Misjudgement.

Not extracted as terms: vLLM-Ascend (project name), CI, NPU, PR-platform vocabulary; 机器、网络、调度 (examples inside the definition of Infrastructure Flakiness); 凭经验 (manner of manual triage); 体验最好 (evaluative, covered by the experience entries).

## Users

**Maintainer (维护者)** *(pending confirmation)*:
A member of the vLLM-Ascend project who owns the CI. Today maintainers triage failed CI jobs by hand from the CI log and answer contributors' questions; only two or three of them can recognise the error keywords. The Requester of this requirement is a maintainer. [U1, U2, U4, U7, U8, U10]
_Avoid_: 我们, admin, owner, 用户 (for this class)

**Contributor (贡献者)** *(pending confirmation)*:
Someone from outside the project who opens a PR on vLLM-Ascend without the maintainers' CI experience. They cannot tell an infrastructure flake from a code failure, and today either rerun repeatedly or ask a maintainer; they must be able to check a triage conclusion themselves from its evidence. [U2, U6, U7, U10]
_Avoid_: 外部用户, developer, 用户 (for this class)

**用户** *(pending confirmation — ambiguous in U10)*:
U10 uses 用户 as the umbrella for the two classes above. It stays the glossary word for "the people the requirement is for" and is not used for either class on its own; name the class: Contributor or Maintainer. [U10]
_Avoid_: using 用户 for one class only

## Shared

**CI Job (CI 任务)** *(pending confirmation)*:
One unit of work the project's continuous integration runs for a PR, executed on a self-hosted NPU machine. Several hundred run per day. [U1]
_Avoid_: pipeline, workflow, build, task (on its own)

**Self-hosted NPU Machine (自建 NPU 机器)** *(pending confirmation)*:
A machine owned by the vLLM-Ascend project, with Ascend NPU accelerators, on which CI jobs run. Its machine time is the resource a wrong rerun wastes. [U1, U9]
_Avoid_: runner, node, 环境 (for the machine)

**Pull Request (PR)** *(pending confirmation)*:
The change a contributor proposes on vLLM-Ascend. CI jobs run for it; the conclusion and its evidence appear on it. [U3, U7]
_Avoid_: merge request, MR, commit

**CI Log (日志)** *(pending confirmation)*:
The text output of a CI job. Error keywords are looked for in it, and triage evidence points to its specific lines. Not a Run Record. [U4, U6]
_Avoid_: output, console, traceback (for the whole log), run record

## Problem

**CI Failure (CI 失败)** *(pending confirmation)*:
A CI job that ends with a failing result. [U2, U3, U9]
_Avoid_: broken build, red, 报错 (for the job outcome)

**Flake Share (两成)** *(pending confirmation, unverified — no measurement cited)*:
The share of CI failures that are infrastructure flakiness; about 20 % according to the Requester. [U2]
_Avoid_: flake rate, 失败率

**Infrastructure Flakiness (基础设施抖动)** *(pending confirmation; the rerun expectation is unverified — inferred from U3 and the replaced U5)*:
A CI failure caused by the machine, the network or the scheduler rather than by the code under test — the maintainers' internal term (U8). [U2, U8, U9]
_Avoid_: 环境问题, 环境抖动, flaky environment, infra issue, 和代码无关的失败

**Code Failure (代码问题)** *(pending confirmation)*:
A CI failure caused by the code under test. Rerunning it wastes machine time and masks the real failure (U9). [U2, U3, U9]
_Avoid_: 真正的失败 (except when quoting U9), real failure, genuine failure, bug

**Misjudgement (误判)** *(pending confirmation)*:
A triage conclusion that is wrong: a code failure judged as infrastructure flakiness, or the reverse. Per U9 the cost of the first direction is high — over an hour of machine time wasted and the real failure masked; the cost of the other direction is not stated. [U9]
_Avoid_: 判错, false positive / false negative (use only with the direction stated)

**Masked Failure (掩盖真正的失败)** *(pending confirmation, unverified — how it is hidden is not described)*:
A code failure that was rerun as if it were infrastructure flakiness, so that the genuine failure is hidden from whoever reads the PR. [U9]
_Avoid_: hidden failure, suppressed failure

**Machine Time (机器时间)** *(pending confirmation)*:
The time a self-hosted NPU machine is occupied by a CI job or by a rerun. A wrong rerun wastes more than an hour of it. [U9]
_Avoid_: compute, 机时 (unverified synonym), resource usage

**Maintainer Time (维护者时间)** *(pending confirmation)*:
The maintainers' own working time spent on manual triage; costly and dependent on two or three people. [U4]
_Avoid_: 人力, 人工成本

**Contributor Dead End (贡献者走投无路)** *(pending confirmation, unverified — name proposed by the Ontologist)*:
Today's behaviour when a contributor cannot classify a CI failure: rerunning again and again, or interrupting a maintainer. [U2]
_Avoid_: 无效重跑, 打扰

## Method

**Triage (判断)** *(pending confirmation)*:
Classifying one CI failure as a code failure or as infrastructure flakiness. Done by maintainers by hand today; the proposed bot would do it. Never the Requirements Analysis itself (glossary Avoid). [U3, U4, U9]
_Avoid_: diagnosis, classification, detection, triage (for the Requirements Analysis itself)

**Triage Bot (机器人)** *(pending confirmation)* — a **Solution**, not part of the Requirement:
The Solution proposed in U3: a bot that performs triage after a CI failure, reruns once when the conclusion is infrastructure flakiness, and posts the conclusion with its evidence on the PR. It belongs to the Requirement Carrier; the Requirement behind it is in U2, U6, U7, U9. [U3]
_Avoid_: agent, agent team, automation, 工具

**Manual Triage (人工判断)** *(pending confirmation)*:
The current method: a maintainer reads the CI log and matches a few known error keywords from memory. Slow, and only two or three maintainers can do it. [U4]
_Avoid_: 人工看日志, 人工排查

**Error Keyword (报错关键字)** *(pending confirmation)*:
A string in the CI log that experience has shown to mark a kind of CI failure. The basis of manual triage; known to only two or three maintainers. [U4]
_Avoid_: signature, pattern, error code

**Rerun (重跑)** *(pending confirmation)*:
Running a failed CI job again. Today contributors rerun repeatedly without knowing whether it helps; rerunning once after a judgement of infrastructure flakiness appears only in U3 (Solution) — no Requirement-side utterance asks the system to rerun. [U2, U3, U9]
_Avoid_: retry, re-trigger, 重试, replay

## Experience

**Triage Conclusion (结论)** *(pending confirmation)*:
The outcome of one triage — code failure or infrastructure flakiness — posted on the PR together with its evidence, so that the contributor need not ask a maintainer. Not a glossary Verdict. [U3, U7]
_Avoid_: verdict (glossary term), label, judgement (for the posted result)

**Triage Evidence (判断依据)** *(pending confirmation)*:
The reasons behind a triage conclusion, posted with it on the PR, each one pointing to specific lines of the CI log so that a contributor can check it themselves. Contributors will not trust a conclusion without it. Not a glossary Evidence Anchor. [U3, U6, U7]
_Avoid_: 证据链接 (the user's description of its form), evidence anchor (glossary term for run records), explanation

**Self-check (自己核对)** *(pending confirmation)*:
The contributor's action of opening the cited CI log lines and confirming the triage conclusion themselves. [U6]
_Avoid_: 复核 (suggests a second person), review

**Contributor Trust (贡献者的信任)** *(pending confirmation)*:
The contributor's acceptance of a triage conclusion; it exists only when the evidence can be self-checked. [U6]
_Avoid_: 置信度, confidence score

**Zero-touch Outcome (完全不用管)** *(pending confirmation)*:
The Requester's best experience after a CI failure: the contributor does nothing — the conclusion and its evidence are already on the PR and no maintainer is asked. Stated as the best case, not as a must. [U7]
_Avoid_: 无感, silent, 自动化 (for the experience)
