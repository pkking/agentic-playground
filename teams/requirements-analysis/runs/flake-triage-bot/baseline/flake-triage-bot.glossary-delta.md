# Glossary delta — flake-triage-bot

Status: proposed, pending user confirmation (round 1, Ontologist pass 2).
Source: `teams/requirements-analysis/runs/flake-triage-bot/02-term-review.md` (round 1, pass 2).
Brief: `teams/requirements-analysis/runs/flake-triage-bot/03-brief-draft.md` (round 1, pass 2).

First delta for this topic: `GLOSSARY.md` has no CI / flake vocabulary yet, so every entry below is new and none has been merged. Only **Requester** is `defined` and already in `GLOSSARY.md`. **Solution**, **XY Problem**, **Evidence Anchor** and **Verdict** are also `defined`; they are cited in their glossary sense and are not changed (see "Defined glossary terms cited"). Every other entry is `missing` or `ambiguous` in the term table and is proposed here as *(pending confirmation)*. Entries marked `unverified` have no supporting user utterance for part of their definition. There is no `conflict` term.

Provenance notes:
- U5 ("机器人判错的代价不大") was replaced by U9 in the same round ("Corrections: U9 replaces U5"). Nothing in this delta rests on U5; 判错 is recorded only as an _Avoid_ form of Misclassification.
- U3 ("我希望有一个机器人……") states a **Solution**, not a Requirement; the request has the shape of an **XY Problem**. Bot is therefore entered as the Requester's proposed Solution.

What changed since pass 1 (utterances unchanged; these are the Ontologist's corrections to its own pass-1 reading):

1. **Maintainer** — pass 1 defined maintainers as "the two or three people who recognise infra flakes". No utterance says that. The definition now rests only on U1 / U10; whether the "两三个人会认" of U4 are the maintainers is `unverified` and is question Q8.
2. **用户** — pass 1 marked it `defined`. It is not in the glossary; it is `missing`. It does not *conflict* with Requester's _Avoid_ "User" because U10's 用户 means the bot's users, not the person who brought the request. Proposed term: **Bot User**.
3. **重跑** — pass 1 marked it `ambiguous`. U2 and U3 use the word with one meaning and two *actors*, which is not two meanings. It is `missing`; the manual / automatic distinction stays in the definition and the canonical term (Rerun) is unchanged.
4. **判断 / 结论** — kept `ambiguous`, sharpened: 判断 in U3 is a verb (the act of classifying) and is fine in prose; only the noun 结论 (U7) is a term. Canonical **Triage Verdict（分诊结论）**.
5. Solution and XY Problem added as explicit `defined` rows so the brief's reliance on them is visible.

## Defined glossary terms cited (not changed)

**Requester（提问的维护者）** — `defined`. The maintainer who brought this request (U1). Distinct from 用户 in U10.
**Solution** — `defined`. U3 is a Solution ("我希望有一个机器人……"), not a Requirement.
**XY Problem** — `defined`. The request has this shape: the stated want is U3; the Requirement is in U2 and U7.
**Evidence Anchor** — `defined`. Triage Evidence has the same shape but points into a CI log, not a run record.
**Verdict** — `defined`. Reserved for adopt / reject / inconclusive; the brief does not use bare "Verdict" for Triage Verdict.

## Glossary delta

**vLLM-Ascend**:
The project the Requester maintains, whose CI runs on self-hosted NPU machines. [U1]

**Contributor**（贡献者）:
An external contributor whose CI job on vLLM-Ascend may fail; they cannot tell an infra flake from a code problem and today either rerun repeatedly or ask a maintainer. [U2, U6, U7, U10]
_Avoid_: external user, dev, reporter

**Maintainer**（维护者）:
A member of the small group the Requester speaks for ("我们这几个维护者"), to whom contributors come when a CI job fails. Today infra flakes are recognised by hand by "只有两三个人" who can read the error keywords; whether those people are the maintainers is unverified. [U1, U2, U4, U10] `unverified` (whether the people who can recognise flakes are the maintainers — Q8)
_Avoid_: admin, owner, reviewer, 分诊人 (until the user confirms who does the triage)

**Bot User**（用户）:
A person affected by a failed CI job and reading the bot's output: a Contributor or a Maintainer. Not the Requester. [U10]
_Avoid_: user (unqualified, in the glossary's Requester sense), end user

**CI Job**（CI 任务）:
One run of a continuous-integration task on the self-hosted NPU machines. Several hundred run per day; each either passes or fails. [U1, U2]
_Avoid_: task, pipeline, build, run (unqualified — collides with Team Run)

**Self-hosted NPU Machine**（自建 NPU 机器）:
A machine owned by the project, with an NPU, on which CI jobs run. The machine itself is one source of infra flakes, and its time is what a wasted rerun consumes. [U1, U8, U9]
_Avoid_: runner, node, GPU box, server

**Job Failure**（任务失败）:
A CI job that ends in failure. Per the Requester, about one in five are infra flakes rather than code problems. [U2, U3, U4] `unverified` (whether "大约两成" is measured or estimated — Q9)
_Avoid_: error, red build, breakage, failure (unqualified)

**Infra Flake**（基础设施抖动）:
A job failure caused by the machine, the network or the scheduler — "和代码无关的失败". The Requester's own internal term; "环境问题" is explicitly rejected as too vague. [U8, U2, U3] `unverified` (whether "调度" includes a job that never started or timed out waiting for a machine — Q5)
_Avoid_: 环境问题, 环境抖动, environmental issue, flaky environment, flake (unqualified)

**Code Problem**（代码问题）:
A job failure caused by the code, i.e. not an infra flake. Whether every job failure is one of these two classes is unverified. [U2, U3, U9] `unverified` (completeness of the two classes; where a flaky test in the code itself belongs — Q1)
_Avoid_: real failure, genuine failure, bug (when the class is meant)

**Misclassification**（误判）:
A Triage Verdict that is wrong. The costly direction, named by the Requester: a Code Problem judged an Infra Flake and rerun, which wastes machine time and masks the real failure. [U9] `unverified` (the cost of the opposite direction — an infra flake judged as a code problem — Q2)
_Avoid_: 判错, false positive (unqualified — say which direction)

**Machine Time**（机器时间）:
Time a CI job occupies a self-hosted NPU machine. A wasted automatic rerun costs an hour or more. [U9] `unverified` (whether "an hour or more" is the duration of a single CI job — Q4)
_Avoid_: compute, GPU hours, resource usage

**Manual Triage**（人工分诊）:
The current method: a maintainer reads the CI log and recognises a few common error keywords from experience. It is slow and only two or three people can do it. [U4]
_Avoid_: triage (unqualified), debugging, log reading

**CI Log**（CI 日志）:
The line-addressable text output of a CI job, read by maintainers today; Triage Evidence must point to a specific line of it. Not a Run Record. [U4, U6]
_Avoid_: log (unqualified), output, console, trace (collides with Run Record's _Avoid_ list)

**Error Keyword**（报错关键字）:
A short string in a CI log that maintainers match by hand to recognise an Infra Flake. [U4]
_Avoid_: pattern, signature (unless the user adopts them)

**Bot**（机器人）:
The Requester's proposed Solution: an agent that, after a Job Failure, gives a Triage Verdict, does one Automatic Rerun if it is an Infra Flake, and posts the Triage Evidence on the PR. [U3]
_Avoid_: agent (unqualified — collides with Agent Team), tool, script

**Triage Verdict**（分诊结论）:
The Bot's classification of one Job Failure as an Infra Flake or a Code Problem, posted on the PR as a single conclusion. Not the glossary's "Verdict". [U3, U7]
_Avoid_: 判断 (as a noun), 结论 (unqualified), verdict (unqualified), label, judgement

**Triage Evidence**（判断依据）:
The stated basis for a Triage Verdict: one or more items, each linking to a specific line of the CI log, so that a Contributor can verify the verdict without a Maintainer. Same shape as an Evidence Anchor, but it points into a CI log rather than a run record. [U3, U6, U7] `unverified` (whether an item should also say why the line indicates an infra flake — Q7)
_Avoid_: 证据链接, 证据 (when the basis is meant), reason, explanation

**Rerun**（重跑）:
Running the same CI Job again after a Job Failure. A *manual rerun* is done by a Contributor, today repeatedly; an *automatic rerun* is done by the Bot, once, after an Infra-Flake verdict. [U2, U3, U9]
_Avoid_: retry, re-trigger, requeue, 重试

**Automatic Rerun**（自动重跑）:
A Rerun performed by the Bot exactly once after judging a Job Failure an Infra Flake. What happens when that rerun also fails is unverified. [U3] `unverified` (what to do when the rerun also fails — Q3)
_Avoid_: auto-retry, self-heal

**Pull Request / PR**:
The pull request on which the Bot posts its Triage Verdict and Triage Evidence. Whether every CI Job belongs to a PR is unverified. [U3, U6, U7] `unverified` (whether there are also scheduled jobs, and where to post for them — Q6)
_Avoid_: MR, change, change request

**Zero-maintainer Experience**（无需维护者介入）:
The target experience: the Triage Verdict and its Triage Evidence appear on the PR, and the Contributor never has to ask a Maintainer. [U7]
_Avoid_: hands-off, no-touch, silent

**Verifiable Evidence**（可核对的依据）:
The experience requirement on Triage Evidence: a Contributor can click through to the exact line of the CI log and check the verdict themselves; otherwise they will not trust it. [U6]
_Avoid_: explainable, transparent, trustworthy (as nouns for this requirement)

**Masked Failure**（掩盖真正的失败）:
A Code Problem hidden because it was judged an Infra Flake and rerun, so the real failure is not seen. [U9]
_Avoid_: hidden failure, suppressed failure

## Not entered

U5 is retracted and contributes no term. 判错 (U5, U9) is recorded only as an _Avoid_ form of Misclassification. 报错关键字 的"凭经验" (U4) is part of Manual Triage, not a separate term. 机器、网络、调度 (U8) are the defining examples of Infra Flake and are not entries of their own. 判断 as a verb (U3) is ordinary prose, not a term.

## Questions for the user (from the Ontologist, pass 2)

1. Is every job failure either an infra flake or a code problem? Where does a flaky test in the code itself go — one that passes on rerun but is a code problem?
2. U9 explains the cost of judging a code problem as an infra flake. What does the other misjudgment cost — an infra flake judged as a code problem? Is it acceptable because the contributor simply reruns by hand, as today?
3. "自动重跑一次" — exactly one rerun, always? If the rerun fails too, should the bot stop, rerun again, or hand over to a maintainer?
4. Is "浪费一个小时以上的机器时间" the cost of a single wasted rerun — i.e. does one CI job take about an hour?
5. Does "调度" (in infra flake) include a job that never started or timed out waiting for a machine?
6. Do all CI jobs belong to a PR, or are there scheduled (nightly) jobs too? If so, where should the bot post for those?
7. Should the triage evidence only link to the log line, or also say why that line indicates an infra flake (e.g. which known error keyword it matched)?
8. (New, pass 2) U4 says "只有两三个人会认" the error keywords, and U10 says the users are "外部贡献者和我们这几个维护者". Are those the same people — i.e. are the maintainers exactly the ones who can recognise flakes today — or are there maintainers who cannot?
9. (New, pass 2) "大约两成" of failures are infra flakes — is that measured (e.g. from rerun history) or an estimate? Does the team have that number written down somewhere?
