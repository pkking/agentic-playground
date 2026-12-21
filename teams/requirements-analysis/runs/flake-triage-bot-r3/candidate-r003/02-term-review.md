from: ontologist | to: framer, interviewer | round: 1 | pass: 2 | topic: flake-triage-bot-r3

## Term review

Input: `01-interview-notes.md` (U1–U10; U9 replaces U5). Glossary checked: `GLOSSARY.md` (agent-team improvement + requirements-analysis vocabulary). None of the Requester's domain terms are in it, so almost everything is `missing`; no term contradicts a glossary definition. The only glossary term the Requester's words touch is **Requester** (defined) and its Avoid note on *User*.

Changes since pass 1 (driven by the round-1 review):
- Statement classification now uses only the four labels Requirement / Function / System Specification / Solution; "context" is gone. Where a label needs a reading (stated scale, stated cost), the reading is written next to it.
- CI Job Failure notes that U2's 两成 refers to failures, not to CI jobs.
- 代码问题: the definition no longer asserts "caused by the code change under test" — that scope is not in any utterance; it is marked unverified and asked (Q7).
- Two terms added to the table: Requester (defined) and 用户 (missing; must not be used bare).
- Machine Time and vLLM-Ascend now have glossary entries.

| term | anchors | status | proposed definition | question for user |
|---|---|---|---|---|
| Requester | U1 | defined | Glossary meaning applies: the vLLM-Ascend maintainer who brought this requirement. He is also one of the two kinds of user (U10). | — |
| 用户 | U10 | missing (no glossary entry; see Requester's Avoid list) | The people who use the triage bot: exactly two kinds, contributors and maintainers (U10). Always write 贡献者 / 维护者; never bare "用户" or "user". | — |
| CI 任务 (CI Job) | U1 | missing | One scheduled run of automated checks on a PR in the vLLM-Ascend repository, executed on the project's self-hosted NPU machines; several hundred run per day (U1). | — |
| 自建 NPU 机器 (Self-hosted NPU Machine) | U1 | missing | The NPU servers that the vLLM-Ascend project operates itself and that run its CI jobs. | — |
| 失败 (CI Job Failure) | U2, U3, U4, U9 | missing | A CI job that ends in a failed state. About two in ten **failures** (not two in ten jobs) are not caused by code (U2). | Q6: Can every failure be classed as either 代码问题 or 基础设施抖动? What should the bot show when it cannot tell? |
| 基础设施抖动 (Infrastructure Flake) | U8 (U2, U3, U9) | missing — canonical for 环境抖动 / 环境问题 | A CI job failure caused by the machine, the network or the scheduler, unrelated to the code (U8). This is the team's internal term. | Q4: Should the PR comment shown to contributors use the internal term 基础设施抖动 or a plainer wording? |
| 环境抖动 | U2 | ambiguous | Same concept as 基础设施抖动; the Requester's earlier, looser word. Use 基础设施抖动. | — |
| 环境问题 | U3, U8, U9 | ambiguous | Called "太笼统" by the Requester himself (U8). Treated as 基础设施抖动; whether it also covers such things as images, dependencies, configuration or quotas is not said. Use 基础设施抖动. | Q5: Is everything you called 环境问题 in U3/U9 covered by U8's 基础设施抖动 (machine, network, scheduler)? Which other non-code failures may be rerun automatically? |
| 代码问题 (Code Problem) | U2, U3, U9 | missing | A CI job failure caused by code, not by infrastructure. Rerunning does not fix it; a rerun wastes machine time and hides the real failure (U9). _Unverified_: whether "code" means the PR's own change only or any code in the repository. | Q7: Does 代码问题 mean "the PR's change broke it", or any code-side failure, including ones in the existing code base? |
| 真正的失败 | U9 | ambiguous | The code problem behind a failure that was wrongly rerun; it is what a false positive hides (U9). Not a third kind of failure. Use 代码问题 and write "掩盖了代码问题". | — |
| 贡献者 (Contributor) | U2, U6, U7, U10 | missing | An external person who submits a PR to vLLM-Ascend. They cannot tell an infrastructure flake from a code problem themselves (U2) and must be able to check the evidence on their own (U6). | — |
| 外部贡献者 | U10 | ambiguous | Same person as 贡献者; U10 uses the full form to contrast with 维护者. Keep 贡献者; note "(U10 的原词是 外部贡献者)" where the words are quoted. | — |
| 维护者 (Maintainer) | U1, U2, U4, U7, U10 | missing | A member of the vLLM-Ascend project. Today they triage failed CI jobs by hand (U4) and are the ones contributors come to with questions (U2 "我们", U7). Only two or three of them recognise the error keywords (U4). | — |
| 机器人 / 分拣机器人 (Triage Bot) | U3 | missing | The system to be analysed. Given a failed CI job, it produces a triage conclusion with evidence, posts them on the PR, and reruns the job once when the conclusion is infrastructure flake (U3). "机器人" is the Requester's name for this system, i.e. a Function, not a Solution. | Q8: Does "机器人" include the rerun, or is the rerun a separate step owned by the CI system? |
| 分诊结论 (Triage Conclusion) | U3, U7 | missing | The classification of one failed CI job as either an infrastructure flake or a code problem, shown as one entry on the PR (U7). | (Q6) |
| 判断依据 (Evidence) | U3, U6 | ambiguous — canonical for 证据链接 | The justification for a triage conclusion. Every part of it must point to specific lines of the CI log so a contributor can check it without a maintainer (U6). _Unverified_: whether it also contains written reasoning. | Q1: Are 判断依据 (U3, U6) and 证据链接 (U7) one thing — links to log lines, with or without a written explanation — or two separate items on the PR? |
| 证据链接 | U7 | ambiguous | See 判断依据; use 判断依据 until Q1 is answered. Where U7 is quoted, keep the verbatim "一条结论和证据链接" rather than a half-paraphrase such as "结论和证据". | (Q1) |
| CI 日志 (CI Log) | U4, U6 | missing | The text output of a CI job. Maintainers read it by hand today (U4); the evidence must link to its specific lines (U6). Not the glossary's Run Record; never write bare "log". | — |
| 报错关键字 (Error Keyword) | U4 | missing | A text pattern in a CI log that maintainers recognise from experience as the sign of a known kind of failure. Today's only triage method, known by two or three people (U4). | — |
| 重跑 (Rerun) | U2, U3, U9 | missing | Running the same CI job on the same PR again after a failure. Contributors do it repeatedly today (U2); the bot does it once after an infrastructure-flake conclusion (U3). | Q3: After the one automatic rerun, if the job fails again, what should appear on the PR, and is "once" a hard limit? |
| 判错 (Misclassification) | U5 (replaced), U9 | ambiguous — two directions | Two different things with different costs; split into 误报 and 漏报 and do not use 判错 on its own. | Q2: U9 describes the expensive direction (code problem treated as flake). Is the other direction (flake treated as code problem, no rerun) cheap — the contributor simply reruns by hand — or also unacceptable? How many per day would you tolerate? |
| 误报 (False Positive) | U9 | missing | A code problem that the bot classifies as an infrastructure flake. It triggers a wasted rerun of an hour or more of machine time and hides the code problem (U9). | — |
| 漏报 (False Negative) | U3, U5 (replaced) | missing — unverified cost | An infrastructure flake that the bot classifies as a code problem, so no rerun happens. The category follows from U3; that its cost is small is claimed only in the replaced U5 and is therefore unverified. | (Q2) |
| 机器时间 (Machine Time) | U9 | missing | The time a self-hosted NPU machine is occupied by a CI job. It is the unit of cost of a wasted rerun: more than one hour per false positive (U9). | — |
| PR (Pull Request) | U3, U7 | missing | A pull request to vLLM-Ascend. It is where the contributor's change is discussed and where the triage conclusion and evidence appear (U3, U7). The platform is not named. | — |
| vLLM-Ascend | U1 | missing (proper name) | The open-source project the Requester maintains and whose CI runs on self-hosted NPU machines. | — |

## Category placement

- **user**: 贡献者, 维护者 (the two kinds of 用户); the Requester is a 维护者.
- **problem**: 失败 (CI Job Failure), 基础设施抖动, 代码问题, 误报, 漏报, 机器时间, 报错关键字 (today's only means, known by two or three people).
- **method**: 分拣机器人 (Triage Bot), 分诊结论, 判断依据, 重跑, CI 日志, CI 任务, 自建 NPU 机器.
- **experience**: U7 — the contributor does nothing; conclusion and evidence simply appear on the PR. No new term; it is the best-case experience of 分诊结论 / 判断依据. 自我核对 (U6) belongs here too.
- **shared**: PR, vLLM-Ascend.

## Statement classification per utterance

Only the four labels are used. A label is followed by its reading where the statement is a stated fact rather than a wanted behaviour.

| utterance | statement | class |
|---|---|---|
| U1 | "我是 vLLM-Ascend 的维护者" | Requirement (who the user is: the Requester is a maintainer) |
| U1 | "每天有几百个 CI 任务跑在自建的 NPU 机器上" | System Specification (stated scale of the CI; not a demand on the bot) |
| U2 | "大约两成的失败其实是环境抖动，不是代码问题" | System Specification (stated proportion: two in ten of the failures) |
| U2 | "贡献者分不出来，要么反复重跑，要么来问我们" | Requirement (today's scenario from the contributor's side) |
| U3 | "我希望有一个机器人" | Function (the Requester's name for the system; not a technical means) |
| U3 | "失败后先判断这次失败是代码问题还是环境问题" | Function |
| U3 | "是环境问题就自动重跑一次" | Function |
| U3 | "把判断依据贴在 PR 里" | Function |
| U4 | "维护者人工看日志，凭经验认几种常见的报错关键字" | Requirement (how the user solves it today) |
| U4 | "很费时间，而且只有两三个人会认" | Requirement (why today's workaround is a problem) |
| U5 | replaced by U9 | — |
| U9 | "判错的代价其实很大" | System Specification (stated cost of a false positive; not a target or a prohibition) |
| U9 | "如果是代码问题却被当成环境问题重跑了，会浪费一个小时以上的机器时间，还会掩盖真正的失败" | System Specification (the same stated cost, in machine time and hidden code problem) |
| U6 | "判断依据必须能点回日志的具体行" | Function (output: evidence linked to CI log lines) and System Specification ("必须": traceability is mandatory) |
| U6 | "贡献者要能自己核对，不然他们不会信" | Function (self-service checking) with the Requester's reason |
| U7 | "体验最好的情况是贡献者完全不用管" | Requirement (best-case experience) |
| U7 | "PR 上直接出现一条结论和证据链接，不需要来问维护者" | Function |
| U8 | "环境问题这个说法太笼统，我们内部叫基础设施抖动，专指机器、网络、调度这类和代码无关的失败" | terminology only — no requirement content; use it for the glossary, not in any section |
| U10 | "用户就是两类人：外部贡献者和我们这几个维护者" | Requirement (who the user is) |

No statement is a Solution: the Requester names no engine, protocol, configuration or architecture.

## Glossary delta

**CI Job (CI 任务)**:
One scheduled run of automated checks on a PR in the vLLM-Ascend repository, executed on the project's self-hosted NPU machines; several hundred run per day.
_Avoid_: build, pipeline, run

**Self-hosted NPU Machine (自建 NPU 机器)**:
The NPU servers that the vLLM-Ascend project operates itself and that run its CI jobs.
_Avoid_: runner, agent (CI sense), cloud machine

**CI Job Failure (失败)**:
A CI job that ends in a failed state. About two in ten failures are not caused by code.
_Avoid_: broken build, red

**Infrastructure Flake (基础设施抖动)**:
A CI job failure caused by the machine, the network or the scheduler, unrelated to the code.
_Avoid_: 环境抖动, 环境问题, flaky test, infra issue

**Code Problem (代码问题)**:
A CI job failure caused by code rather than by infrastructure; rerunning does not fix it.
_unverified_: whether "code" means the PR's change only or any code in the repository.
_Avoid_: real failure, true failure, code bug

**Contributor (贡献者)**:
An external person who submits a PR to vLLM-Ascend and cannot tell an infrastructure flake from a code problem without help.
_Avoid_: 外部贡献者, user, author (when the contributor is meant)

**Maintainer (维护者)**:
A member of the vLLM-Ascend project who owns the CI and today triages failed CI jobs by hand.
_Avoid_: admin, owner

**Triage Bot (分拣机器人)**:
The system under analysis: on a failed CI job it produces a triage conclusion with evidence, posts them on the PR, and reruns the job once when the conclusion is an infrastructure flake.
_Avoid_: 机器人 (bare), tool, script, agent

**Triage Conclusion (分诊结论)**:
The classification of one failed CI job as either an infrastructure flake or a code problem, shown as one entry on the PR.
_Avoid_: 判定, label, result

**Evidence (判断依据)**:
The justification for a triage conclusion, every part of which points to specific lines of the CI log so that a contributor can check it without a maintainer.
_unverified_: whether it also contains a written explanation.
_Avoid_: 证据链接 (pending Q1), explanation, reason

**CI Log (CI 日志)**:
The text output of a CI job.
_Avoid_: log (bare), output, trace

**Error Keyword (报错关键字)**:
A text pattern in a CI log that maintainers recognise from experience as the sign of a known kind of failure.
_Avoid_: error signature, pattern, known error

**Rerun (重跑)**:
Running the same CI job on the same PR again after a failure.
_Avoid_: retry, retrigger, restart

**False Positive (误报)**:
A code problem that the triage bot classifies as an infrastructure flake, causing a wasted rerun and hiding the code problem.
_Avoid_: 判错 (bare), false flake

**False Negative (漏报)**:
An infrastructure flake that the triage bot classifies as a code problem, so that no rerun happens.
_Avoid_: 判错 (bare), missed flake
_unverified_: that its cost is small (only the replaced U5 says so)

**Machine Time (机器时间)**:
The time a self-hosted NPU machine is occupied by a CI job; the unit of cost of a wasted rerun.
_Avoid_: compute, GPU/NPU hours, wall time

**Pull Request (PR)**:
A pull request to vLLM-Ascend, where the triage conclusion and evidence appear.
_Avoid_: MR, change request

**vLLM-Ascend**:
The open-source project the Requester maintains; its CI runs on self-hosted NPU machines.
_Avoid_: the project, the repo (bare)

## Questions for the user

1. U3/U6 say 判断依据 and that it must point to concrete CI log lines; U7 says the PR shows "一条结论和证据链接". Is that one item (links to log lines, with or without a written explanation) or two items (a written justification plus separate links)?
2. U9 (replacing U5) describes the costly kind of 判错: a code problem treated as an infrastructure flake. For the other kind — an infrastructure flake treated as a code problem, so no rerun — is the cost small (the contributor reruns by hand), or is that also unacceptable? How many per day would you tolerate?
3. U3 says the bot reruns once. If the rerun fails again, what should appear on the PR, should the bot do anything further, and is "once" a hard limit?
4. U8: 基础设施抖动 is your internal term. Should external contributors see that exact term in the PR comment, or a plainer wording?
5. U3/U9 say 环境问题; U8 defines 基础设施抖动 as machine, network and scheduler failures. Is 环境问题 exactly 基础设施抖动, or does it also include such things as images, dependencies, configuration or quotas — and which of those may be rerun automatically?
6. U3: the bot decides between 代码问题 and 环境问题. Can every failure be put in one of the two classes? When the bot cannot tell, what should it show on the PR?
7. U2/U3/U9: does 代码问题 mean "the PR's own change broke it", or any code-side failure, including one already present in the code base? This decides the wording the contributor sees.
8. U3: does "机器人" cover both the judgement and the rerun, or only the judgement, with the rerun triggered by your existing CI?
