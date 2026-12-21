from: ontologist | to: framer, interviewer | round: 1 | pass: 2
topic: flake-triage-bot | input: 01-interview-notes.md (U1–U10; U9 replaces U5, U5 is not used as an anchor) | glossary: GLOSSARY.md

## Term review

Glossary checked: `GLOSSARY.md` holds only the agent-team and requirements-analysis vocabulary. None of the Requester's CI terms is defined there, so no term is `defined` or `conflict`s; every domain term is `missing` or `ambiguous`. The analysis vocabulary is used as-is: the person speaking in U1–U10 is the **Requester**, a 维护者; the end users are 贡献者 and 维护者 [U10].

Changes from pass 1, following the reviewer's round-1 findings:

- **环境问题 = 基础设施抖动 is settled by U8** (the Requester says the first word is too vague and names the second as the internal term). Only the *scope* of the category stays open (Q1). The framer may use 基础设施抖动 in the Requirement without a pending mark.
- **判断依据 is not asserted to be "结论 + 证据链接".** U3, U6 and U7 state three separate facts (listed under the term). Whether 证据链接 is the whole 判断依据 or one part of it is `unverified` (Q5).
- **U6 "要能自己核对" is a capability, not a step the contributor performs.** U7 says the contributor does nothing; U6 says they must be *able* to check. Do not write "the contributor checks the log lines" as a target-scenario step.
- U6's first clause (line-level traceability) is classified **System Specification**; the Function for the PR content is only what U3 and U7 say appears there.

Naming collisions with the glossary (not conflicts, but words to keep apart): the Requester's 日志 is the CI log, not a Run Record ("log" is an avoided word for Run Record) → term **CI 日志**; the Requester's 结论 is not the glossary's **Verdict** (a candidate's outcome); "triage" appears only in the topic name and is an avoided word for Requirements Analysis — the Requester never said it.

Categories: `user` · `problem` · `method` · `experience` · `shared`.

| term | anchors | status | category | proposed definition | question for user |
|---|---|---|---|---|---|
| 维护者 (Maintainer) | U1, U2, U4, U7, U10 | missing | user | A member of the vLLM-Ascend project who owns its CI and today diagnoses failed CI 任务 by hand, recognising 报错关键字 from experience. The Requester is one. Only two or three can recognise them [U4]; there are "这几个" [U10]. | — |
| 贡献者 / 外部贡献者 (Contributor) | U2, U6, U7, U10 | ambiguous | user | Someone outside the maintainer group who opens a PR and whose CI 任务 run. They cannot tell a 代码问题 from 基础设施抖动 and today either 反复重跑 or ask a 维护者 [U2]. Canonical: **贡献者** (the Requester's usual word); U10's 外部贡献者 is the same group, since U10 says these are the only two user classes. _Avoid_: 外部贡献者 (say 贡献者), developer, author. | — |
| CI 任务 (CI Task) | U1 | missing | shared | One execution of a continuous-integration job on the 自建 NPU 机器. Several hundred run every day [U1]; each either passes or 失败. Whether one PR has one or several CI 任务 is not said — `unverified`. | Q4 (what exactly is rerun) |
| 自建 NPU 机器 (Self-hosted NPU Machine) | U1, U8 (机器) | missing | shared | A machine owned by the project, with an NPU, that executes CI 任务. Machine condition is one cause of 基础设施抖动 [U8]; one wasted 重跑 occupies it for more than an hour [U9]. _Avoid_: server, node, runner `unverified`. | — |
| 失败 / 真正的失败 (Failure) | U1, U2, U3, U9 | ambiguous | problem | 失败: a CI 任务 that did not pass; its cause is one of 代码问题 or 基础设施抖动 (about two in ten are the latter [U2]). 真正的失败 [U9] is the narrower sense, a 失败 caused by a 代码问题. Canonical: 失败 for the general sense; for the narrow sense write "代码问题导致的失败". _Avoid_: 真正的失败, error, breakage. That every 失败 has exactly one of the two causes is what the Requester's words imply but never state — `unverified` (Q2). | Q2 |
| 代码问题 (Code Problem) | U2, U3, U9 | missing | problem | A 失败 whose cause lies in the change under test, not in the infrastructure. The bot must not 重跑 it: doing so wastes more than an hour of 机器时间 and hides the 失败 [U9]. _Avoid_: bug, real failure `unverified`. | — |
| 基础设施抖动 / 环境抖动 / 环境问题 (Infrastructure Jitter) | U2, U3, U8, U9 | ambiguous | problem | A 失败 caused by the machine, the network or the scheduler, unrelated to the code [U8]. Identity settled: the Requester says 环境问题 is too vague and 基础设施抖动 is the internal term [U8]; 环境抖动 [U2] and 环境问题 [U3, U9] mean the same thing. Canonical: **基础设施抖动**. _Avoid_: 环境问题, 环境抖动, flake, flaky failure (the Requester never said "flake", see Q8). This is the kind of 失败 the bot 重跑 automatically [U3]. | Q1 (scope) |
| 判错 (Misjudgement) | U9 | missing | problem | A 结论 whose category is wrong. One direction is described: a 代码问题 judged as 基础设施抖动 and 重跑, which wastes more than an hour of 机器时间 and hides the 失败 [U9]. The other direction (基础设施抖动 judged as a 代码问题), its cost and whether it is acceptable are `unverified` (Q3). | Q3 |
| 机器时间 (Machine Time) | U9 | missing | problem | The time an NPU 机器 spends executing a CI 任务. Wasted when a 代码问题 is 重跑: more than one hour per case [U9]. No daily budget or acceptable waste is stated — `unverified` (Q9). | Q9 |
| CI 日志 (CI Log) | U4, U6 | missing | method | The text output of a CI 任务's execution. 维护者 read it by hand today [U4]; the cause of a 失败 is visible in it down to a specific line [U6]. Named CI 日志 to keep it apart from the glossary's Run Record. _Avoid_: log, output, 运行记录. | — |
| 报错关键字 (Error Keyword) | U4 | missing | method | A text in the CI 日志 that 维护者 recognise from experience as the sign of a known cause; "几种常见的" exist, known to two or three people [U4]. It describes today's manual method; it is not a chosen means for the bot. _Avoid_: signature, pattern `unverified`. | — |
| 机器人 (Bot) | U3 | missing | method | The system to be built (working name flake-triage-bot). The Requester names it as a robot; what it does — 判断, 自动重跑, post the 判断依据 — is Function. No engine, protocol, configuration or architecture has been named, so nothing in U1–U10 is a Solution. _Avoid_: tool, agent, service, triage bot (as a term). | — |
| 判断 (Judgement) | U3, U4 | missing | method | The act of classifying a 失败 as 代码问题 or 基础设施抖动. Done by 维护者 by hand today [U4]; the bot is to do it after each 失败 [U3]. _Avoid_: detection, classification, diagnosis. | — |
| 结论 (Conclusion) | U7 | missing | method | The category the bot reaches for one 失败; U7 says one 结论 appears on the PR. Not the glossary's Verdict. _Avoid_: verdict, result, label. | — |
| 重跑 / 反复重跑 / 自动重跑 (Rerun) | U2, U3, U9 | missing | shared | Running a CI 任务 again after a 失败. 反复重跑 [U2] is done by the 贡献者 by hand and is part of the problem; 自动重跑一次 [U3] is done by the bot, once, only for 基础设施抖动. Same action, different actor. Whether "一次" is a hard limit, and whether the rerun repeats only the failed CI 任务 or more, is `unverified` (Q4). _Avoid_: retry, re-trigger. | Q4 |
| 判断依据 / 证据链接 (Judgement Basis) | U3, U6, U7 | ambiguous | experience | 判断依据: what the bot posts on the PR to justify its 结论 [U3]. Three facts are stated separately: (a) the 判断依据 is posted on the PR [U3]; (b) it must be able to point back to specific lines of the CI 日志 [U6]; (c) a 结论 and 证据链接 appear on the PR [U7]. Whether 证据链接 is the 判断依据 as a whole or one part of it, and whether the basis contains anything besides log-line pointers (e.g. which 报错关键字 matched), is `unverified` (Q5). Canonical: **判断依据**. _Avoid_: reason, explanation `unverified`, 证据链接 (when the whole basis is meant). | Q5 |
| 核对 (Check) | U6 | missing | experience | The 贡献者's ability to verify a 结论 themselves against the CI 日志 lines the 判断依据 points to; without it they will not trust the 结论 [U6]. A capability the PR content must give, not an action the 贡献者 must take — U7 wants them to do nothing. | — |
| PR (Pull Request) | U3, U7 | missing | shared | The change a 贡献者 proposes, whose CI 任务 run and on which the bot posts the 结论 and 判断依据. Platform and the form of the post (comment, check status, …) are not stated — `unverified` (Q6). _Avoid_: merge request, MR. | Q6 |

Not listed as business terms: 用户 [U10] (general word for the two user classes above, not the Requester); vLLM-Ascend [U1] (project name, context); "很费时间" [U4] (cost of today's method, used in the Requirement, not a term).

## Statement classification

Classified statement by statement. R = Requirement, F = Function, SS = System Specification, S = Solution. "context" marks statements that are facts about the situation, not something the system must do.

| utterance | statement | class | note |
|---|---|---|---|
| U1 | 我是 vLLM-Ascend 的维护者 | context | Identifies the Requester as a 维护者. |
| U1 | 每天有几百个 CI 任务跑在自建的 NPU 机器上 | context (scale) | Volume the bot must cope with; not stated as a requirement. |
| U2 | 大约两成的失败其实是环境抖动，不是代码问题 | context (problem fact) | Share of 基础设施抖动 among 失败. |
| U2 | 贡献者分不出来，要么反复重跑，要么来问我们 | R | The problem from the user's side. |
| U3 | 失败后先判断这次失败是代码问题还是环境问题 | F | The bot classifies each 失败; 环境问题 here means 基础设施抖动 [U8]. |
| U3 | 是环境问题就自动重跑一次 | F | The bot 重跑 once when the 结论 is 基础设施抖动. "一次" may become an SS (at most one automatic 重跑) once Q4 is answered. |
| U3 | 把判断依据贴在 PR 里 | F | The bot posts the 判断依据 on the PR. |
| U4 | 维护者人工看日志，凭经验认几种常见的报错关键字 | context (today's method) | How the problem is handled today; not a Solution for the new system. |
| U4 | 很费时间，而且只有两三个人会认 | context (cost of today's method) | Why today's method does not scale. |
| U5 | — | — | Replaced by U9; not used. |
| U9 | 判错的代价其实很大 | SS | Accuracy matters because of its cost; no target number is given (Q9). |
| U9 | 如果是代码问题却被当成环境问题重跑了，会浪费一个小时以上的机器时间 | SS | Cost of one 判错 direction: more than one hour of 机器时间. |
| U9 | 还会掩盖真正的失败 | SS | Second cost: the 代码问题导致的失败 is hidden. |
| U6 | 判断依据必须能点回日志的具体行 | SS | Line-level traceability of the 判断依据 into the CI 日志. |
| U6 | 贡献者要能自己核对，不然他们不会信 | R (rationale) | Why traceability matters: the 贡献者 must be *able* to check; a capability, not a step. |
| U7 | 体验最好的情况是贡献者完全不用管 … 不需要来问维护者 | R | Target scenario from the 贡献者's side: no action, no question to a 维护者. |
| U7 | PR 上直接出现一条结论和证据链接 | F | What appears on the PR: one 结论 and 证据链接. Does not say this is the whole 判断依据 (Q5). |
| U8 | 环境问题这个说法太笼统，我们内部叫"基础设施抖动" | term definition | Fixes the canonical term; no R/F/SS/S content. |
| U8 | 专指机器、网络、调度这类和代码无关的失败 | term definition | Scope of the category as far as the Requester stated it (Q1 asks about the rest). |
| U10 | 用户就是两类人：外部贡献者和我们这几个维护者 | context (users) | Answers who the user is. |

No statement is a Solution: the Requester has named no engine, protocol, configuration or architecture. "机器人" in U3 does not make U3 a Solution.

## Glossary delta

Proposed additions to `GLOSSARY.md`, in glossary format, under a new section. Every definition rests on an utterance unless marked `unverified`. Chinese words are the Requester's own.

### Flake triage (CI failure classification)

**Maintainer (维护者)**:
A member of the vLLM-Ascend project who owns its CI and today diagnoses failed CI 任务 by hand, recognising 报错关键字 from experience. Only two or three maintainers can recognise them.
_Avoid_: admin, owner, 我们 (when the group is meant)

**Contributor (贡献者)**:
Someone outside the maintainer group who opens a PR and whose CI 任务 run. A contributor cannot tell a 代码问题 from 基础设施抖动 and today either 反复重跑 or asks a maintainer.
_Avoid_: 外部贡献者 (say 贡献者), developer, author, user

**CI Task (CI 任务)**:
One execution of a continuous-integration job on the self-hosted NPU 机器. Several hundred run every day; each either passes or 失败.
_Avoid_: CI job, pipeline, run

**Self-hosted NPU Machine (自建 NPU 机器)**:
A machine owned by the project, with an NPU, that executes CI 任务. One wasted 重跑 occupies it for more than an hour.
_Avoid_: server, node, runner `unverified`

**Failure (失败)**:
A CI 任务 that did not pass. About two in ten are 基础设施抖动 rather than a 代码问题. A 失败 caused by a 代码问题 is written "代码问题导致的失败", not 真正的失败.
_Avoid_: 真正的失败, error, breakage

**Code Problem (代码问题)**:
A 失败 whose cause lies in the change under test, not in the infrastructure. It must not be 重跑 automatically: the rerun wastes more than an hour of 机器时间 and hides the 失败.
_Avoid_: bug, real failure `unverified`

**Infrastructure Jitter (基础设施抖动)**:
A 失败 caused by the machine, the network or the scheduler, unrelated to the code. It is the kind of 失败 the bot 重跑 automatically.
_Avoid_: 环境问题, 环境抖动, flake, flaky failure

**Misjudgement (判错)**:
A 结论 whose category is wrong. A 代码问题 judged as 基础设施抖动 and 重跑 wastes more than an hour of 机器时间 and hides the 失败. The reverse direction and its cost are `unverified`.
_Avoid_: false positive, false negative `unverified`

**Machine Time (机器时间)**:
The time an NPU 机器 spends executing a CI 任务. It is wasted when a 代码问题 is 重跑.

**CI Log (CI 日志)**:
The text output of a CI 任务's execution, in which the cause of a 失败 is visible down to a specific line.
_Avoid_: log (kept for the avoided word of Run Record), output, 运行记录

**Error Keyword (报错关键字)**:
A text in the CI 日志 that maintainers recognise from experience as the sign of a known cause. Only two or three maintainers know them.
_Avoid_: signature, pattern `unverified`

**Rerun (重跑)**:
Running a CI 任务 again after a 失败. Today contributors rerun repeatedly by hand; the bot reruns once, automatically, and only for 基础设施抖动.
_Avoid_: retry, re-trigger

**Bot (机器人)**:
The system to be built, working name flake-triage-bot. Its behaviours — 判断, 自动重跑, posting the 判断依据 — are Functions; no technical means has been chosen.
_Avoid_: tool, agent, service

**Judgement (判断)**:
The act of classifying a 失败 as a 代码问题 or as 基础设施抖动. Done by maintainers by hand today; the bot is to do it after each 失败.
_Avoid_: detection, classification, diagnosis

**Conclusion (结论)**:
The category the bot reaches for one 失败, which appears on the PR.
_Avoid_: verdict (reserved for a candidate's outcome), result, label

**Judgement Basis (判断依据)**:
What the bot posts on the PR to justify its 结论. It must be able to point back to specific lines of the CI 日志 so that a contributor can check the 结论 without a maintainer. Its exact make-up (whether 证据链接 is all of it or part of it) is `unverified`.
_Avoid_: reason, explanation `unverified`, 证据链接 (when the whole basis is meant)

**Evidence Link (证据链接)**:
A pointer, shown on the PR next to the 结论, to the CI 日志 lines that support it.
_Avoid_: link, reference

**Pull Request (PR)**:
The change a contributor proposes, whose CI 任务 run and on which the bot posts the 结论 and the 判断依据. Platform `unverified`.
_Avoid_: merge request, MR

## Questions for the user

1. **Scope of 基础设施抖动.** You define it as machine, network and scheduler failures unrelated to the code [U8]. Should the bot treat only those three as rerun-worthy, or also other environment causes such as a broken image, a missing dependency or a wrong configuration? Which of these may it 重跑 automatically?
2. **Third outcome.** Is every failed CI 任务 either a 代码问题 or 基础设施抖动? When the bot cannot tell, what should it do: post "cannot tell", 重跑 anyway, or call a 维护者?
3. **The other 判错.** U9 describes a 代码问题 wrongly judged as 基础设施抖动. What about 基础设施抖动 wrongly judged as a 代码问题: does it happen today, what does it cost the contributor, and is it acceptable?
4. **重跑 limit and unit.** Is 自动重跑一次 a hard limit of one? If the rerun fails again with 基础设施抖动, should the bot rerun again or stop and post on the PR? And what exactly is rerun: only the failed CI 任务, or every CI 任务 of the PR?
5. **Content of the 判断依据.** You require it to point back to specific CI 日志 lines [U6] and say a 结论 and 证据链接 appear on the PR [U7]. Is the 证据链接 the whole 判断依据, or one part of it? Should it contain anything else, such as which 报错关键字 matched or a short explanation?
6. **Form on the PR.** On which platform are your PRs? In what form should the 结论 appear so that a contributor need do nothing [U7]: a PR comment, a check status, both, or something else?
7. **Trigger.** Should the bot judge every failed CI 任务 on every PR automatically, or only some (for example only on a first failure, or only when a label is set)?
8. **"Flake".** The topic is named flake-triage-bot, but you never said "flake". Is a flake the same as 基础设施抖动, and which word do you want the team to use?
9. **Acceptable 判错 cost.** U9 gives the cost of one 判错 (more than an hour of 机器时间, plus a hidden failure). Is there an acceptable rate — per day or per hundred 失败 — below which the bot is good enough, or must it never 重跑 a 代码问题?
