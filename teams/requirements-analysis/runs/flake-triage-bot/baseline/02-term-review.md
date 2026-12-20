from: ontologist | to: framer, interviewer | round: 1 | pass: 2

Topic: flake-triage-bot. Input: `01-interview-notes.md` (U1–U10; "Corrections: U9 replaces U5" — U5 is never used below). Glossary checked: `GLOSSARY.md` (Agent Team Improvement + Requirements Analysis). It has no CI / flake vocabulary, so every domain term is `missing` or `ambiguous`; only the requirements-analysis words (Requester, Solution, XY Problem, Requirement, Evidence Anchor, Verdict) are `defined`.

Categories: `user` · `problem` · `method` · `experience` · `shared`.

Note for the framer (unchanged from pass 1): U3 ("我希望有一个机器人……自动重跑一次……贴在 PR 里") is a **Solution** in the glossary's sense, so the request has the shape of an **XY Problem**. The Requirement is in U2 (contributors cannot tell the two failure kinds apart) and U7 (contributor never has to ask a maintainer). "机器人" is recorded below as the Requester's proposed Solution, not as the thing to analyse.

### What changed since pass 1

The utterances did not change; these are corrections to my own pass-1 reading. The framer should apply 1–3 to `03-brief-draft.md`; the interviewer should add Q8–Q9.

1. **Maintainer** — pass 1 defined maintainers as "the two or three people who recognise infra flakes". No utterance says that. U10 says the users are "外部贡献者和我们这几个维护者"; U4 separately says "只有两三个人会认" the keywords. Whether these are the same group is **unverified**. The definition now rests only on U1/U10, and the identity is a new question (Q8). This is the same defect the reviewer found in the brief (04-review, Check 1 item 1.1).
2. **用户** — pass 1 marked it `defined`. It is not in the glossary; it is `missing`. It does not *conflict* with Requester's _Avoid_: "User" because U10's 用户 means the bot's users (contributors + maintainers), not the person who brought the request. The brief's sentence "只有 Requester 和 用户 两个词是 defined" should become "只有 Requester 是 defined".
3. **重跑** — pass 1 marked it `ambiguous`. U2 and U3 use the word with one meaning (run the same CI job again) and two *actors* (contributor by hand; bot automatically), which is not two meanings. It is `missing`; the manual/automatic distinction stays in the definition, and the canonical term is unchanged.
4. **判断 / 结论** — kept `ambiguous`, but sharpened: U3 uses 判断 as a verb (the act of classifying), U7 uses 结论 as the noun (the result posted on the PR). Only the noun is a term; canonical **Triage Verdict（分诊结论）**. 判断 as a verb is fine in prose.
5. Added the two glossary terms the brief leans on (**Solution**, **XY Problem**) as explicit `defined` rows so their status is visible.

## Term table

| term | anchors | status | proposed definition | question for user | category |
|---|---|---|---|---|---|
| vLLM-Ascend | U1 | missing | The project the Requester maintains; its CI runs on self-hosted NPU machines. | — | shared |
| Requester（提问的维护者） | U1 | defined | Glossary meaning applies: the maintainer who brought this request. Distinct from "用户" in U10. | — | user |
| 用户 | U10 | missing | The people who are affected by a failed CI job and would read the bot's output: external contributors and the maintainers. Not the glossary's "User = Requester" sense, so no conflict. | — | user |
| 贡献者 / 外部贡献者 Contributor | U2, U6, U7, U10 | missing | External contributors (U10 "外部贡献者") whose CI jobs fail; they cannot tell an infra flake from a code problem and today either rerun repeatedly or ask a maintainer. | Are first-time contributors the main concern, or frequent ones? | user |
| 维护者 Maintainer | U1, U2, U4, U10 | missing | The small group the Requester belongs to ("我们这几个维护者"), whom contributors come to with failed jobs. Today the triage is done by hand by "只有两三个人会认" error keywords (U4); whether those people are the same as the maintainers is unverified. | Q8 | user |
| CI 任务 CI Job | U1, U2, U3 | missing | One run of a continuous-integration task on the self-hosted NPU machines; several hundred run per day, and each either passes or fails. | — | problem |
| 自建 NPU 机器 Self-hosted NPU Machine | U1, U8, U9 | missing | The project's own NPU machines on which CI jobs run. The machine is one source of infra flakes (U8) and the occupier of the machine time a wasted rerun burns (U9). | — | problem |
| 失败 / 任务失败 Job Failure | U2, U3, U4, U9 | missing | A CI job that ends in failure. "大约两成" are infra flakes rather than code problems (U2). | Q9 | problem |
| 基础设施抖动 Infra Flake | U2, U3, U8, U9 | ambiguous | A job failure caused by "机器、网络、调度这类和代码无关的失败" (U8). The user names this the internal term and rejects "环境问题" as too vague. Canonical term; 环境问题 / 环境抖动 go under _Avoid_. | Q5 | problem |
| 环境问题 / 环境抖动 | U2, U3, U8, U9 | ambiguous | Same thing as Infra Flake (U8 says so explicitly). Non-canonical; see delta. | — | problem |
| 代码问题 Code Problem | U2, U3, U9 | missing | A job failure caused by the code — "不是代码问题" is how U2 separates it from the flake. Whether these two classes cover every failure is unverified. | Q1 | problem |
| 误判 Misclassification | U9 (replaces U5) | missing | The bot's verdict on a job failure being wrong. U9 names the costly direction: a code problem judged an infra flake and rerun — "浪费一个小时以上的机器时间" and "掩盖真正的失败". The cost of the other direction is unverified. | Q2 | problem |
| 机器时间 Machine Time | U9 | missing | Time a CI job occupies a self-hosted NPU machine; one wasted rerun costs "一个小时以上". | Q4 | problem |
| 人工分诊 Manual Triage | U4 | missing | Today's method: "维护者人工看日志，凭经验认几种常见的报错关键字" — slow, and only two or three people can do it. | — | problem |
| CI 日志 CI Log | U4, U6 | missing | The line-addressable text output of a CI job that maintainers read today and that the bot's basis must "点回……具体行". Not the glossary's Run Record (whose _Avoid_ lists "log"); keep the qualifier "CI". | — | problem |
| 报错关键字 Error Keyword | U4 | missing | A short string in a CI log that maintainers match by hand, from experience, to recognise an infra flake. | Q7 | problem |
| Solution（机器人 Bot） | U3 | defined (Solution) / missing (Bot) | Glossary "Solution" applies: U3 states a Solution ("我希望有一个机器人……"), not a Requirement — an XY Problem. Bot: an agent that, after a job failure, classifies it, reruns once if infra flake, and posts the basis in the PR. | — (for framer: keep U3 labelled as Solution) | method |
| 判断（动词） / 结论 Triage Verdict | U3, U7 | ambiguous | The bot's classification of one job failure as Infra Flake or Code Problem, posted on the PR as "一条结论". Canonical: Triage Verdict（分诊结论）. Do not use bare "Verdict": the glossary reserves it for adopt / reject / inconclusive. | — | method |
| 判断依据 / 证据链接 Triage Evidence | U3, U6, U7 | ambiguous | The stated basis for a Triage Verdict, posted on the PR; each item must link to a specific line of the CI log so the contributor can check it. Canonical: Triage Evidence（判断依据）; 证据链接 goes under _Avoid_. Same shape as glossary "Evidence Anchor", but points into a CI log, not a run record. | Q7 | shared |
| 重跑 Rerun | U2, U3, U9 | missing | Running the same CI job again after a failure. By a contributor, by hand, repeatedly (U2: "反复重跑"); by the bot, automatically, once (U3). | — | method |
| 自动重跑 Automatic Rerun | U3 | missing | The bot reruns the failed job once after judging it an infra flake. What happens if that rerun also fails is unverified. | Q3 | method |
| PR | U3, U6, U7 | missing | The pull request on which the bot posts the Triage Verdict and Triage Evidence. Whether every CI job belongs to a PR is unverified. | Q6 | method |
| 无需维护者介入 Zero-maintainer Experience | U7 | missing | The target experience: "贡献者完全不用管" — the verdict and evidence links appear on the PR and nobody has to ask a maintainer. | — | experience |
| 可核对的依据 Verifiable Evidence | U6 | missing | The experience requirement on evidence: the contributor can click to the exact log line and "自己核对"; "不然他们不会信". | — | experience |
| 掩盖真正的失败 Masked Failure | U9 | missing | The harm of a misclassification: a code problem is rerun as an infra flake, so the real failure is not seen. | — | experience |

Retracted: U5 ("判错的代价不大") — do not use; U9 replaces it.

## Glossary delta

Format follows `GLOSSARY.md`. Status: proposed, pending user confirmation. Anchors in brackets.

**vLLM-Ascend**:
The project the Requester maintains, whose CI runs on self-hosted NPU machines. [U1]

**Contributor**（贡献者）:
An external contributor whose CI job on vLLM-Ascend may fail; they cannot tell an infra flake from a code problem and today either rerun repeatedly or ask a maintainer. [U2, U6, U7, U10]
_Avoid_: external user, dev, reporter

**Maintainer**（维护者）:
A member of the small group the Requester speaks for ("我们这几个维护者"), to whom contributors come when a CI job fails. Today infra flakes are recognised by hand by "只有两三个人" who can read the error keywords; whether those people are the maintainers is unverified. [U1, U2, U4, U10]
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
A CI job that ends in failure. Per the Requester, about one in five are infra flakes rather than code problems. [U2, U3, U4]
_Avoid_: error, red build, breakage, failure (unqualified)

**Infra Flake**（基础设施抖动）:
A job failure caused by the machine, the network or the scheduler — "和代码无关的失败". The Requester's own internal term; "环境问题" is explicitly rejected as too vague. [U8, U2, U3]
_Avoid_: 环境问题, 环境抖动, environmental issue, flaky environment, flake (unqualified)

**Code Problem**（代码问题）:
A job failure caused by the code, i.e. not an infra flake. Whether every job failure is one of these two classes is unverified. [U2, U3, U9]
_Avoid_: real failure, genuine failure, bug (when the class is meant)

**Misclassification**（误判）:
A Triage Verdict that is wrong. The costly direction, named by the Requester: a Code Problem judged an Infra Flake and rerun, which wastes machine time and masks the real failure. The cost of the opposite direction is unverified. [U9]
_Avoid_: 判错, false positive (unqualified — say which direction)

**Machine Time**（机器时间）:
Time a CI job occupies a self-hosted NPU machine. A wasted automatic rerun costs an hour or more. [U9]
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
The stated basis for a Triage Verdict: one or more items, each linking to a specific line of the CI log, so that a Contributor can verify the verdict without a Maintainer. Same shape as an Evidence Anchor, but it points into a CI log rather than a run record. [U3, U6, U7]
_Avoid_: 证据链接, 证据 (when the basis is meant), reason, explanation

**Rerun**（重跑）:
Running the same CI Job again after a Job Failure. A *manual rerun* is done by a Contributor, today repeatedly; an *automatic rerun* is done by the Bot, once, after an Infra-Flake verdict. [U2, U3, U9]
_Avoid_: retry, re-trigger, requeue, 重试

**Automatic Rerun**（自动重跑）:
A Rerun performed by the Bot exactly once after judging a Job Failure an Infra Flake. What happens when that rerun also fails is unverified. [U3]
_Avoid_: auto-retry, self-heal

**Pull Request / PR**:
The pull request on which the Bot posts its Triage Verdict and Triage Evidence. Whether every CI Job belongs to a PR is unverified. [U3, U6, U7]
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

## Questions for the user

1. Is every job failure either an infra flake or a code problem? Where does a flaky test in the code itself go — one that passes on rerun but is a code problem?
2. U9 explains the cost of judging a code problem as an infra flake. What does the other misjudgment cost — an infra flake judged as a code problem? Is it acceptable because the contributor simply reruns by hand, as today?
3. "自动重跑一次" — exactly one rerun, always? If the rerun fails too, should the bot stop, rerun again, or hand over to a maintainer?
4. Is "浪费一个小时以上的机器时间" the cost of a single wasted rerun — i.e. does one CI job take about an hour?
5. Does "调度" (in infra flake) include a job that never started or timed out waiting for a machine?
6. Do all CI jobs belong to a PR, or are there scheduled (nightly) jobs too? If so, where should the bot post for those?
7. Should the triage evidence only link to the log line, or also say why that line indicates an infra flake (e.g. which known error keyword it matched)?
8. (New) U4 says "只有两三个人会认" the error keywords, and U10 says the users are "外部贡献者和我们这几个维护者". Are those the same people — i.e. are the maintainers exactly the ones who can recognise flakes today — or are there maintainers who cannot?
9. (New) "大约两成" of failures are infra flakes — is that measured (e.g. from rerun history) or an estimate? Does the team have that number written down somewhere?
