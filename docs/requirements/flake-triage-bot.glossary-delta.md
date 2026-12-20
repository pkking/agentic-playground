from: framer | to: reviewer | round: 1 | topic: flake-triage-bot | anchors: U1–U10

# Glossary delta — flake-triage-bot

Status: **proposed (pending confirmation)** — round 1. Nothing here is merged into `GLOSSARY.md`; every entry becomes a glossary term only after the user confirms it.
Source: `teams/requirements-analysis/runs/flake-triage-bot/02-term-review.md` (Ontologist, round 1, pass 2)
Brief: `teams/requirements-analysis/runs/flake-triage-bot/03-brief-draft.md`
Written by: framer, round 1 — this file records the Ontologist's delta from `02-term-review.md` in entry form, using the Ontologist's canonical names and category order.

`GLOSSARY.md` (agent-team / requirements-analysis vocabulary) contains no CI vocabulary, so every domain term below is new and **proposed**. The Ontologist found no term in `conflict` with an existing glossary entry. One identity is settled by the user in an utterance: the Requester says in U8 that 环境问题 is too vague and that the internal term is **基础设施抖动**; that entry's *name* needs no confirmation, only its *scope* is open (see its _Open_ line). Everything else is *pending confirmation*. Entries marked _unverified_ have no utterance for that part of the definition.

Reserved words, not reused here: the glossary's **Verdict** is a candidate's adopt/reject outcome; the bot's result is a **Conclusion (结论)**, not a verdict. **Triage** is an avoided word for Requirements Analysis; the Requester never said "triage" (it appears only in the topic name) and never said "flake" (see the _Open_ line under Infrastructure Jitter). **Log** is an avoided word for Run Record, so the Requester's 日志 is named **CI Log (CI 日志)**, a different concept.

Correction respected: U5 ("机器人判错的代价不大") was replaced by U9 in the same round. No entry rests on U5; the cost of a misjudgement is anchored to U9 only, and is written as the cost the Requester stated, not as a prohibition.

Anchors are utterance numbers in `teams/requirements-analysis/runs/flake-triage-bot/01-interview-notes.md`.

### Flake triage (CI failure classification)

#### user

**Maintainer (维护者)** *(pending confirmation, missing)*:
A member of the vLLM-Ascend project who owns its CI and today diagnoses failed CI 任务 by hand, recognising 报错关键字 from experience. The Requester is one. Only two or three maintainers can recognise them; there are "这几个". [U1, U2, U4, U7, U10]
_Avoid_: admin, owner, 我们 (when the group is meant)

**Contributor (贡献者)** *(pending confirmation, ambiguous — canonical for 贡献者 / 外部贡献者)*:
Someone outside the maintainer group who opens a PR and whose CI 任务 run. A contributor cannot tell a 代码问题 from 基础设施抖动 and today either 反复重跑 or asks a 维护者. Canonical: 贡献者 (the Requester's usual word); U10's 外部贡献者 is the same group, since U10 says these are the only two user classes. [U2, U6, U7, U10]
_Avoid_: 外部贡献者 (say 贡献者), developer, author, user

#### shared

**CI Task (CI 任务)** *(pending confirmation, missing)*:
One execution of a continuous-integration job on the 自建 NPU 机器. Several hundred run every day; each either passes or 失败. Whether one PR has one or several CI 任务 is _unverified_. [U1]
_Avoid_: CI job, pipeline, run

**Self-hosted NPU Machine (自建 NPU 机器)** *(pending confirmation, missing)*:
A machine owned by the project, with an NPU, that executes CI 任务. Machine condition is one cause of 基础设施抖动; one wasted 重跑 occupies it for more than an hour. [U1, U8, U9]
_Avoid_: server, node; _unverified_: runner

**Rerun (重跑)** *(pending confirmation, missing)*:
Running a CI 任务 again after a 失败. 反复重跑 is done by the 贡献者 by hand and is part of the problem; 自动重跑一次 is done by the bot, once, and only for 基础设施抖动. Same action, different actor. Whether "一次" is a hard limit, and whether only the failed CI 任务 or more is rerun, is _unverified_. [U2, U3, U9]
_Avoid_: retry, re-trigger
_Open_: Is "一次" a hard limit? What if the rerun fails again with 基础设施抖动? What exactly is rerun?

**Pull Request (PR)** *(pending confirmation, missing)*:
The change a 贡献者 proposes, whose CI 任务 run and on which the bot posts the 结论 and the 判断依据. Platform and the form of the post (comment, check status, …) are _unverified_. [U3, U7]
_Avoid_: merge request, MR

#### problem

**Failure (失败)** *(pending confirmation, ambiguous — canonical for 失败 / 真正的失败)*:
A CI 任务 that did not pass. About two in ten are 基础设施抖动 rather than a 代码问题. For the narrow sense, a 失败 caused by a 代码问题, write "代码问题导致的失败", not 真正的失败. That every 失败 has exactly one of the two causes is what the Requester's words imply but never state (_unverified_). [U2, U3, U9]
_Avoid_: 真正的失败, error, breakage
_Open_: Is every 失败 either a 代码问题 or 基础设施抖动? What should the bot output when it cannot tell?

**Code Problem (代码问题)** *(pending confirmation, missing)*:
A 失败 whose cause lies in the change under test, not in the infrastructure. When a 代码问题 is judged as 基础设施抖动 and 重跑, this wastes more than an hour of 机器时间 and hides the 失败 — the cost the Requester stated. [U2, U3, U9]
_Avoid_: bug, real failure _unverified_

**Infrastructure Jitter (基础设施抖动)** *(name fixed by user in U8; scope pending)*:
A 失败 caused by the machine, the network or the scheduler, unrelated to the code. The Requester's internal term (U8), given as the precise replacement for 环境问题; 环境抖动 [U2] and 环境问题 [U3, U9] mean the same thing. It is the kind of 失败 the bot 重跑 automatically. [U2, U3, U8, U9]
_Avoid_: 环境问题, 环境抖动, flake, flaky failure
_Open_: Does it cover only machine, network and scheduling, or also image, dependency or configuration problems — and which of these may be rerun automatically? Is a "flake" the same thing?

**Misjudgement (判错)** *(pending confirmation, missing)*:
A 结论 whose category is wrong. One direction is described: a 代码问题 judged as 基础设施抖动 and 重跑, which wastes more than an hour of 机器时间 and hides the 代码问题导致的失败. The Requester says the cost of 判错 is large. The other direction (基础设施抖动 judged as a 代码问题), its cost and whether it is acceptable are _unverified_. [U9]
_Avoid_: false positive, false negative _unverified_
_Open_: What does the reverse direction cost, and is it acceptable?

**Machine Time (机器时间)** *(pending confirmation, missing)*:
The time an NPU 机器 spends executing a CI 任务. It is wasted when a 代码问题 is 重跑: more than one hour per case. No daily budget or acceptable waste is stated (_unverified_). [U9]

#### method

**CI Log (CI 日志)** *(pending confirmation, missing)*:
The text output of a CI 任务's execution. 维护者 read it by hand today; the cause of a 失败 is visible in it down to a specific line. Named CI 日志 to keep it apart from the glossary's Run Record. [U4, U6]
_Avoid_: log (kept for the avoided word of Run Record), output, 运行记录

**Error Keyword (报错关键字)** *(pending confirmation, missing)*:
A text in the CI 日志 that 维护者 recognise from experience as the sign of a known cause; "几种常见的" exist, known to two or three people. It describes today's manual method; it is not a chosen means for the bot. [U4]
_Avoid_: signature, pattern _unverified_

**Bot (机器人)** *(pending confirmation, missing)*:
The system to be built, working name flake-triage-bot. The Requester names it as a robot; what it does — 判断, 自动重跑, posting the 判断依据 — are Functions. No engine, protocol, configuration or architecture has been named, so nothing in U1–U10 is a Solution. [U3]
_Avoid_: tool, agent, service, triage bot (as a term)

**Judgement (判断)** *(pending confirmation, missing)*:
The act of classifying a 失败 as a 代码问题 or as 基础设施抖动. Done by 维护者 by hand today; the bot is to do it after each 失败. [U3, U4]
_Avoid_: detection, classification, diagnosis

**Conclusion (结论)** *(pending confirmation, missing)*:
The category the bot reaches for one 失败; one 结论 appears on the PR. Not the glossary's Verdict. [U7]
_Avoid_: verdict (reserved for a candidate's outcome), result, label

#### experience

**Judgement Basis (判断依据)** *(pending confirmation, ambiguous — canonical for 判断依据 / 证据链接 when the whole basis is meant)*:
What the bot posts on the PR to justify its 结论. Three facts are stated separately: it is posted on the PR [U3]; it must be able to point back to specific lines of the CI 日志 [U6]; a 结论 and 证据链接 appear on the PR [U7]. Whether 证据链接 is the 判断依据 as a whole or one part of it, and whether the basis contains anything besides log-line pointers (for example which 报错关键字 matched), is _unverified_. [U3, U6, U7]
_Avoid_: reason, explanation _unverified_, 证据链接 (when the whole basis is meant)
_Open_: Is the 证据链接 the whole 判断依据 or one part of it? Should it contain anything else?

**Evidence Link (证据链接)** *(pending confirmation, missing)*:
A pointer, shown on the PR next to the 结论, to the CI 日志 lines that support it. Whether it is the whole 判断依据 or one part of it is _unverified_. [U6, U7]
_Avoid_: link, reference

**Check (核对)** *(pending confirmation, missing)*:
The 贡献者's ability to verify a 结论 themselves against the CI 日志 lines the 判断依据 points to; without it they will not trust the 结论. A capability the PR content must give, not an action the 贡献者 must take — the Requester wants them to do nothing. [U6, U7]
_Avoid_: review, verification (when the contributor's own check is meant)
