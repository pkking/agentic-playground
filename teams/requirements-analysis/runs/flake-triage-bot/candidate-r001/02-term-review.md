from: ontologist | to: framer, interviewer | round: 1 | pass: 2
topic: flake-triage-bot

Input: `01-interview-notes.md` (U1–U10; Corrections: U9 replaces U5, so U5 is never an anchor for a statement; no interpreter notes). Glossary checked: `GLOSSARY.md`, both sections — "Agent Team Improvement" (no term of that domain is used by the Requester) and "Requirements Analysis" (Requester, Requirement, Function, System Specification, Solution, XY Problem apply; see conflict check).

Categories: `user` · `problem` · `method` · `experience` · `shared`.

## Conflict check against the glossary

Every glossary term whose word or Avoid-list touches the Requester's vocabulary was checked. Result: **no `conflict`** — the Requester never means something different from a glossary definition — but four words need care so that the two vocabularies do not get mixed:

| glossary term | Requester's word | result |
|---|---|---|
| **Evidence Anchor** (pointer into an *agent-team run record*) | 判断依据 / 点回日志的具体行 (U3, U6) | Not the same thing: the user's evidence points into a *CI log*, not a run record. Keep **Triage Evidence** as a new term; do not reuse *Evidence Anchor*. |
| **Run Record** — _Avoid_: log | 日志 (U4, U6) | Not a conflict: 日志 is the CI job's output, not a run record. New term **CI Log**; the Avoid only forbids calling a run record a log. |
| **Verdict** (adopt / reject / inconclusive for a candidate) | 结论 (U3, U7) | Different concept; keep **Triage Conclusion**, never *verdict*. |
| **Requirements Analysis** — _Avoid_: Intake, triage | 判断 (U3, U6, U9); topic name *flake-triage-bot* | The Avoid forbids calling the *analysis* "triage"; it does not define the Requester's act of classifying a CI failure. **Triage** is kept as the English name of that act (the topic already uses it), and in this run the word must never be applied to the analysis itself. |
| **Diagnosis Report / Hypothesis / Verified Finding** (why a *team run* failed) | 判断, 判错 | Different domain; *diagnosis* goes on the Avoid list of Triage so nobody maps one onto the other. |
| **Requester** — _Avoid_: User (when the person is meant) | 用户 (U10), 我 (U1) | Consistent: 用户 in U10 names the two classes of *users* of the future system, and the speaker is the Requester. No conflict. |
| **Replay** (replaying a team run to confirm a hypothesis) | 重跑 (U2, U3, U9) | Different: a rerun repeats the CI job itself. Keep **Rerun**; do not use *replay*. |

## Term table

| term | anchors | status | category | proposed definition | question for user |
|---|---|---|---|---|---|
| 我 / vLLM-Ascend 的维护者 (the speaker) | U1 | defined | user | Glossary **Requester** applies: the person who brought the requirement, phrased in U3 as a Solution. He is also a Maintainer (U1) and therefore one of the users. | — |
| 用户 | U10 | ambiguous | user | U10 uses 用户 as the umbrella for two different classes — 外部贡献者 and 维护者 — who do different things and need different things (U2, U4, U6, U7). Do not use 用户 for either class; name them **Contributor** and **Maintainer**. 用户 stays the glossary word for "the people the requirement is for". | — |
| 维护者 / 我们 / 我们几个维护者 / 只有两三个人会认 | U1, U2, U4, U7, U8, U10 | missing | user | **Maintainer (维护者)**: a member of the vLLM-Ascend project who owns the CI; today reads CI logs by hand to recognise a few error keywords (U4) and answers contributors' questions (U2). Only two or three of them can recognise the keywords. The Requester is one. | Q8 |
| 外部贡献者 / 贡献者 | U2, U6, U7, U10 | missing | user | **Contributor (贡献者)**: someone from outside who opens a PR on vLLM-Ascend; cannot tell an infrastructure flake from a code failure (U2), today reruns repeatedly or asks a maintainer, and must be able to check the bot's judgement from the evidence (U6). | — |
| CI 任务 / 每天几百个 CI 任务 | U1 | missing | shared | **CI Job (CI 任务)**: one unit of work the project's continuous integration runs for a PR, executed on a self-hosted NPU machine. Several hundred run per day (U1). | Q1 |
| 自建的 NPU 机器 | U1 | missing | shared | **Self-hosted NPU Machine (自建 NPU 机器)**: a machine owned by the vLLM-Ascend project, with Ascend NPU accelerators, on which CI jobs run. Its machine time is what a wrong rerun wastes (U9). | — |
| PR / PR 里 / PR 上 | U3, U7 | missing | shared | **Pull Request (PR)**: the change a contributor proposes on vLLM-Ascend; CI jobs run for it and the bot posts its conclusion and evidence on it (U3, U7). | — |
| 失败 / 失败后 / 这次失败 | U2, U3, U9 | missing | problem | **CI Failure (CI 失败)**: a CI job that ends with a failing result. About two in ten are not caused by the code under test (U2). | — |
| 两成 | U2 | missing | problem | **Flake Share (两成)**: the share of CI failures that are infrastructure flakiness — about 20 % according to the Requester. `unverified` (no measurement is cited) | Q9 |
| 环境问题 / 环境抖动 / 基础设施抖动 / 和代码无关的失败 | U2, U3, U8, U9 | ambiguous | problem | Four phrases for one thing; U8 itself fixes the canonical name: **Infrastructure Flakiness (基础设施抖动)**. Avoid: 环境问题, 环境抖动, 和代码无关的失败. 环境问题 survives only inside the verbatim quote of U3. | Q3 |
| 基础设施抖动 | U8 | missing | problem | **Infrastructure Flakiness (基础设施抖动)**: a CI failure caused by the machine, the network or the scheduler, not by the code under test — the maintainers' internal term (U8). Whether a rerun always clears it is not said. `unverified` (the rerun expectation is inferred from U3 and the replaced U5) | Q2, Q3 |
| 代码问题 / 真正的失败 | U3, U9 | ambiguous | problem | Two phrases for one thing (U9: a code problem that is rerun "掩盖真正的失败" — the *real* failure is the code problem). Canonical: **Code Failure (代码问题)**; avoid 真正的失败 except when quoting U9. | Q3 |
| 判错 / 判断错了 | U9 | missing | problem | **Misjudgement (误判)**: a triage conclusion that is wrong — a code failure judged as infrastructure flakiness, or the reverse. U9 (replacing U5) fixes its cost as high: over an hour of machine time wasted and the real failure masked, for the first direction. The cost of the other direction is not stated. | Q5 |
| 掩盖真正的失败 | U9 | missing | problem | **Masked Failure (掩盖真正的失败)**: the situation in which a code failure was rerun as if it were infrastructure flakiness, so that the genuine failure is hidden from whoever reads the PR. `unverified` (how it is hidden — whether the rerun passes or its result replaces the original — is not said) | Q5 |
| 机器时间 / 一个小时以上的机器时间 | U9 | missing | problem | **Machine Time (机器时间)**: the time a self-hosted NPU machine is occupied by a CI job or by a rerun; a wrong rerun wastes more than an hour of it (U9). | Q4 |
| 很费时间 (维护者的) | U4 | missing | problem | **Maintainer Time (维护者时间)**: the maintainers' own working time spent on manual triage; the Requester says it is costly and depends on two or three people (U4). | — |
| 反复重跑 / 来问我们 | U2 | missing | problem | **Contributor Dead End (贡献者走投无路)**: today's behaviour when a contributor cannot classify a CI failure — rerunning again and again, or interrupting a maintainer. `unverified` (the name is mine; the user describes the behaviour, not a term) | — |
| 机器人 | U3 | missing | method | **Triage Bot (机器人)**: the Solution the Requester proposes — after a CI failure, judges whether it is a code failure or infrastructure flakiness, reruns once in the latter case, and posts the judgement with its evidence on the PR. Per glossary **Solution** this is the "how" and belongs to the Requirement Carrier; the Requirement behind it is U2 + U6 + U7. Do not call it an agent team. | Q6 |
| 判断 / 先判断这次失败是…还是… | U3, U9 | missing | method | **Triage (判断)**: classifying one CI failure as a code failure or as infrastructure flakiness. Done by maintainers by hand today (U4); the bot would do it (U3). Avoid: diagnosis, classification, detection — and never the Requirements Analysis itself (glossary Avoid). | — |
| 人工看日志 / 凭经验认 / 现在我们的做法 | U4 | missing | method | **Manual Triage (人工判断)**: the maintainers' current method — reading the CI log and matching a few error keywords from memory. Slow, and only two or three people can do it (U4). | — |
| 报错关键字 / 几种常见的报错关键字 | U4 | missing | method | **Error Keyword (报错关键字)**: a string in the CI log that experience has shown to mark a kind of CI failure; the basis of manual triage. Which keywords exist is known only to two or three maintainers. | Q9 |
| 重跑 / 反复重跑 / 自动重跑一次 | U2, U3, U9 | missing | method | **Rerun (重跑)**: running the failed CI job again. Contributors do it blindly and repeatedly today (U2); "自动重跑一次" after a judgement of infrastructure flakiness appears **only in U3 (Solution)** — no Requirement-side utterance asks the system to rerun. | Q2, Q10 |
| 日志 / 日志的具体行 | U4, U6 | missing | shared | **CI Log (日志)**: the text output of a CI job. The maintainers look for error keywords in it (U4); the triage evidence must point to its specific lines (U6). Not a Run Record. | — |
| 判断依据 / 把判断依据贴在 PR 里 | U3, U6 | missing | experience | **Triage Evidence (判断依据)**: the reasons for a triage conclusion, posted with it on the PR, each pointing back to specific lines of the CI log so that a contributor can check it themselves (U6). Not the glossary **Evidence Anchor**. | Q7 |
| 结论 / 一条结论 | U3, U7 | missing | experience | **Triage Conclusion (结论)**: the outcome of one triage — code failure or infrastructure flakiness — posted on the PR together with its evidence. Not a glossary **Verdict**. | — |
| 证据链接 | U7 | ambiguous | experience | U7's word for the posted evidence (U3 判断依据, U6 点回日志的具体行). Same thing as Triage Evidence; the canonical term is **Triage Evidence**, 证据链接 is the user's description of its form (a link). Avoid as a term. | Q7 |
| 自己核对 / 要能自己核对 | U6 | missing | experience | **Self-check (自己核对)**: the contributor's action of opening the cited CI log lines and confirming the conclusion themselves; U6 makes it a condition of the evidence. | Q7 |
| 信 / 不然他们不会信 | U6 | missing | experience | **Contributor Trust (贡献者的信任)**: the contributor's acceptance of a triage conclusion, which U6 says exists only if the evidence can be self-checked. | — |
| 完全不用管 / 不需要来问维护者 | U7 | missing | experience | **Zero-touch Outcome (完全不用管)**: the Requester's "best experience" — a contributor does nothing after the failure: the conclusion and its evidence are already on the PR, and no maintainer is asked. It is stated as the best case, not as a must. | — |
| 失败后先判断…是环境问题就自动重跑一次…贴在 PR 里 (U3 as a whole) | U3 | defined | method | Glossary **Solution** applies: U3 states a means (a bot with three steps), not the user's scenario. Per **XY Problem**, the analysis must return to the Requirement in U2, U6, U7 and must not restate U3 as a Function. | Q6 |
| 体验最好的情况是… (U7) | U6, U7 | defined | experience | Glossary **Requirement** applies: U6 + U7 is the scenario from the contributor's side (a CI failure happens → the contributor looks at the PR → finds a conclusion and evidence pointing to log lines → checks them → does not ask a maintainer). It supplies the "best experience once solved" answer. | — |
| 判错的代价… (U9) | U9 | defined | experience | Glossary **System Specification** applies: U9 states a non-functional limit from the user's side — the cost of a misjudgement (over an hour of machine time, plus a masked failure). It is a cost statement, not a rule; write it as the user said it. | Q5 |

Not extracted as terms: vLLM-Ascend (project name), CI, NPU, PR-platform vocabulary; 机器、网络、调度 (examples inside U8's definition); 凭经验 (manner of manual triage); 体验最好 (evaluative, covered by the experience rows).

## Glossary delta

**Maintainer** (维护者):
A member of the vLLM-Ascend project who owns the CI. Today maintainers triage failed CI jobs by hand from the CI log and answer contributors' questions; only two or three of them can recognise the error keywords. The Requester of this requirement is a maintainer.
_Avoid_: 我们, admin, owner, 用户 (for this class)

**Contributor** (贡献者):
Someone from outside the project who opens a PR on vLLM-Ascend without the maintainers' CI experience. They cannot tell an infrastructure flake from a code failure and today either rerun repeatedly or ask a maintainer; they must be able to check a triage conclusion themselves from its evidence.
_Avoid_: 外部用户, developer, 用户 (for this class)

**CI Job** (CI 任务):
One unit of work the project's continuous integration runs for a PR, executed on a self-hosted NPU machine. Several hundred run per day; about two in ten failures are infrastructure flakiness.
_Avoid_: pipeline, workflow, build, task (on its own)

**Self-hosted NPU Machine** (自建 NPU 机器):
A machine owned by the vLLM-Ascend project, with Ascend NPU accelerators, on which CI jobs run. Its machine time is the scarce resource a wrong rerun wastes.
_Avoid_: runner, node, 环境 (for the machine)

**Pull Request** (PR):
The change a contributor proposes on vLLM-Ascend. CI jobs run for it, and the bot posts its triage conclusion and evidence on it.
_Avoid_: merge request, MR, commit

**CI Failure** (CI 失败):
A CI job that ends with a failing result. Every CI failure is either a code failure or an instance of infrastructure flakiness.
_Avoid_: broken build, red, 报错 (for the job outcome)

**Flake Share** (两成):
The share of CI failures that are infrastructure flakiness; about 20 % according to the Requester. `unverified` (no measurement cited)
_Avoid_: flake rate, 失败率

**Infrastructure Flakiness** (基础设施抖动):
A CI failure caused by the machine, the network or the scheduler rather than by the code under test — the maintainers' internal term (U8). A rerun is expected to clear it. `unverified` (the rerun expectation is inferred from U3 and the replaced U5; no utterance states it)
_Avoid_: 环境问题, 环境抖动, flaky environment, infra issue, 和代码无关的失败

**Code Failure** (代码问题):
A CI failure caused by the code under test. Rerunning does not fix it; rerunning it anyway wastes machine time and masks the real failure (U9).
_Avoid_: 真正的失败, real failure, genuine failure, bug

**Misjudgement** (误判):
A triage conclusion that is wrong: a code failure judged as infrastructure flakiness, or the reverse. Per U9 the cost of the first direction is high — over an hour of machine time wasted and the real failure masked.
_Avoid_: 判错, false positive / false negative (use only with the direction stated)

**Masked Failure** (掩盖真正的失败):
A code failure that was rerun as if it were infrastructure flakiness, so that the genuine failure is hidden from whoever reads the PR. `unverified` (how it is hidden is not described)
_Avoid_: hidden failure, suppressed failure

**Machine Time** (机器时间):
The time a self-hosted NPU machine is occupied by a CI job or by a rerun. A wrong rerun wastes more than an hour of it (U9).
_Avoid_: compute, 机时 (unverified synonym), resource usage

**Maintainer Time** (维护者时间):
The maintainers' own working time spent on manual triage; costly and dependent on two or three people (U4).
_Avoid_: 人力, 人工成本

**Contributor Dead End** (贡献者走投无路):
Today's behaviour when a contributor cannot classify a CI failure: rerunning again and again, or interrupting a maintainer (U2). `unverified` (name proposed by the ontologist)
_Avoid_: 无效重跑, 打扰

**Triage** (判断):
Classifying one CI failure as a code failure or as infrastructure flakiness. Done by maintainers by hand today; the proposed bot would do it.
_Avoid_: diagnosis, classification, detection, triage (for the Requirements Analysis itself — glossary Avoid)

**Triage Bot** (机器人):
The Solution proposed in U3: a bot that performs triage after a CI failure, reruns once when the conclusion is infrastructure flakiness, and posts the conclusion with its evidence on the PR. It is a Solution and belongs to the Requirement Carrier; it is not the Requirement.
_Avoid_: agent, agent team, automation, 工具

**Manual Triage** (人工判断):
The current method: a maintainer reads the CI log and matches a few known error keywords from memory. Slow, and only two or three maintainers can do it.
_Avoid_: 人工看日志, 人工排查

**Error Keyword** (报错关键字):
A string in the CI log that experience has shown to mark a kind of CI failure. The basis of manual triage; known to only two or three maintainers.
_Avoid_: signature, pattern, error code

**Rerun** (重跑):
Running a failed CI job again. Today contributors rerun repeatedly without knowing whether it helps; the Solution in U3 would rerun once, only after a judgement of infrastructure flakiness. No Requirement-side utterance asks the system to rerun.
_Avoid_: retry, re-trigger, 重试, replay

**CI Log** (日志):
The text output of a CI job. Error keywords are looked for in it, and triage evidence points to its specific lines. Not a Run Record.
_Avoid_: output, console, traceback (for the whole log), run record

**Triage Conclusion** (结论):
The outcome of one triage — code failure or infrastructure flakiness — posted on the PR together with its evidence, so that the contributor need not ask a maintainer.
_Avoid_: verdict (glossary term), label, judgement (for the posted result)

**Triage Evidence** (判断依据):
The reasons behind a triage conclusion, posted with it on the PR, each one pointing to specific lines of the CI log so that a contributor can check it themselves. Contributors will not trust a conclusion without it (U6).
_Avoid_: 证据链接 (the user's description of its form), evidence anchor (glossary term for run records), explanation

**Self-check** (自己核对):
The contributor's action of opening the cited CI log lines and confirming the triage conclusion themselves (U6).
_Avoid_: 复核 (that suggests a second person), review

**Contributor Trust** (贡献者的信任):
The contributor's acceptance of a triage conclusion; per U6 it exists only when the evidence can be self-checked.
_Avoid_: 置信度, confidence score

**Zero-touch Outcome** (完全不用管):
The Requester's best experience after a CI failure: the contributor does nothing — the conclusion and its evidence are already on the PR and no maintainer is asked (U7). Stated as the best case, not as a must.
_Avoid_: 无感, silent, 自动化 (for the experience)

## Questions for the user

- Q1. (CI Job) Which CI jobs should be triaged — every failed job on every PR, or only some, e.g. the NPU jobs? Is "每天几百个 CI 任务" (U1) counted per job or per PR, and how many of them fail?
- Q2. (Rerun, Infrastructure Flakiness) Does a rerun always clear an infrastructure flake, or can the rerun fail again? If it fails again, what should happen and what should be posted? Is "重跑一次" the whole CI job or only the failed step or test?
- Q3. (Infrastructure Flakiness, Code Failure) U8 defines 基础设施抖动 as machine, network and scheduler failures. Where does a flaky test — one that fails intermittently because of its own code or timing — belong: code failure or infrastructure flakiness? Are there failures that are neither?
- Q4. (Machine Time) How long does a typical CI job run, and is "一个小时以上" (U9) one job's running time or the total including queueing on the NPU machines?
- Q5. (Misjudgement, Masked Failure) How exactly does a wrong rerun "掩盖真正的失败" — does the rerun pass, or does its result replace the original one on the PR? And what does it cost when the bot judges an infrastructure flake to be a code failure (the other direction)?
- Q6. (Triage Bot, Solution) U3 describes a bot with three steps. Setting the bot aside: is the problem you want solved "contributors cannot tell an infrastructure flake from a code failure and either rerun blindly or interrupt you" (U2)? And does the *system* have to rerun by itself, or is it enough that it gives the contributor a trustworthy conclusion with evidence?
- Q7. (Triage Evidence, Self-check, 证据链接) What form should the 判断依据 take — a link to the exact CI log line(s), the matched error keyword, a short reason in words, or all of them? Is a link enough for a contributor to "核对" (U6), especially one who does not know the error keywords?
- Q8. (Maintainer) Besides the two or three maintainers who recognise the error keywords, are there other maintainers who would read or act on the bot's conclusion? Should the bot ever hand a case over to a maintainer instead of concluding?
- Q9. (Error Keyword, Flake Share) Can you list the "几种常见的报错关键字" (U4) or the log snippets they appear in, and roughly what share of infrastructure flakes they cover today? Where does the "两成" (U2) figure come from — counted, or an estimate?
- Q10. (Rerun) Who authorises the bot to rerun a CI job (which credentials), and should it rerun even when the contributor has already rerun the job themselves?
