from: ontologist (round 1, pass 2) | recorded by: framer | round: 1 | topic: flake-triage-bot-r2

# Glossary delta — flake-triage-bot-r2

Status: proposed, pending user confirmation (round 1, Ontologist pass 2).
Source: `teams/requirements-analysis/runs/flake-triage-bot-r2/01-interview-notes.md` (U1–U10; U5 replaced by U9, so no definition below uses U5) and `teams/requirements-analysis/runs/flake-triage-bot-r2/02-term-review.md` (round 1, pass 2).

This file records the Ontologist's pass-2 delta verbatim in entry form. None of these entries has been merged into `GLOSSARY.md`. None of the Requester's domain terms existed in the glossary before this round (the glossary only covers Agent Team Improvement and Requirements Analysis), so every domain term below is **proposed** and waits for the user's confirmation. No term is `conflict`. The two glossary terms that apply directly are used in their glossary sense and are not redefined here: **Requester** (the maintainer speaking in U1) and **Requirement Carrier** (named by the glossary, but not yet identified in the utterances — see Q8).

Three Avoid-notes protect existing glossary vocabulary and are not conflicts: *verdict* stays reserved for a candidate's outcome (hence Triage Conclusion), *evidence anchor* stays reserved for agent-team run records (hence Evidence Link), and *run record* stays reserved for agent-team runs (hence CI Log). The glossary lists *triage* as Avoid only for naming the Requirements Analysis activity; the bot's triage (classifying CI failures) is a different thing, so the topic name can stay.

Proposed placement: a new section `## CI flake triage` (vLLM-Ascend) in `GLOSSARY.md`.

## Term status summary (Ontologist, round 1, pass 2)

24 business terms extracted: 18 `missing`, 4 `ambiguous` (贡献者, 基础设施抖动, 代码问题, 判断依据), 0 `conflict`; plus 2 glossary terms that apply as `defined` (Requester, Requirement Carrier).

| term | category | anchors | status |
|---|---|---|---|
| 维护者 (Maintainer) | user | U1, U4, U7, U8, U10 | missing → proposed |
| 外部贡献者 (External Contributor) | user | U2, U6, U7, U10 | missing → proposed |
| 贡献者 (Contributor) | user | U2, U6, U7, U10 | ambiguous → canonical 外部贡献者 when one group is meant; collective term proposed (Q6) |
| 用户 (User) | user | U10 | missing → proposed |
| vLLM-Ascend | shared | U1 | missing → proposed |
| CI 任务 (CI Job) | problem | U1 | missing → proposed |
| 自建 NPU 机器 (Self-hosted NPU Machine) | problem | U1 | missing → proposed |
| 失败 (CI Failure) | problem | U2, U3, U9 | missing → proposed |
| 基础设施抖动 (Infrastructure Jitter) | problem | U2, U3, U8, U9 | ambiguous → canonical 基础设施抖动 (U8 rejects 环境问题) |
| 代码问题 (Code Problem) | problem | U2, U3, U8, U9 | ambiguous → canonical 代码问题 |
| 判错 (Misjudgement) | problem | U9 (U5 withdrawn) | missing → proposed |
| 机器时间 (Machine Time) | problem | U9 | missing → proposed |
| 人工看日志 (Manual Log Reading) | problem | U4 | missing → proposed |
| 报错关键字 (Error Keyword) | problem | U4 | missing → proposed |
| 机器人 (Triage Bot) | method | U3, U9 | missing → proposed; a **Solution** in glossary terms, not the Requirement |
| 重跑 (Rerun) | method | U2, U3, U9 | missing → proposed |
| 日志 (CI Log) | method | U4, U6 | missing → proposed |
| 判断依据 (Triage Rationale) | method | U3, U6, U7 | ambiguous → canonical 判断依据 = 结论 + 证据链接 (Q4) |
| 结论 (Triage Conclusion) | experience | U7 | missing → proposed |
| 证据链接 (Evidence Link) | experience | U6, U7 | missing → proposed |
| PR (Pull Request) | experience | U3, U7 | missing → proposed |
| Requester | shared | U1 | defined (glossary) |
| Requirement Carrier | shared | U3 | defined (glossary); not identified in the utterances (Q8) |

No `conflict` terms in this round. U5 was withdrawn and replaced by U9; no definition rests on U5. The Ontologist marks no entry `unverified`.

## Glossary delta

New section: **CI flake triage** (vLLM-Ascend). Every definition is supported by an utterance.

**维护者 (Maintainer)**:
One of the handful of people who maintain vLLM-Ascend. Today they read CI logs by hand and recognise a few error keywords from experience.
_Avoid_: 管理员, admin, owner

**外部贡献者 (External Contributor)**:
A person from outside the maintainer group who submits code to vLLM-Ascend. When a CI job fails they cannot tell a code problem from infrastructure jitter, so they rerun repeatedly or ask a maintainer.
_Avoid_: 贡献者 (when the external contributor is meant), 用户 (when a person is meant)

**贡献者 (Contributor)**:
Collective term for 外部贡献者 and 维护者 together (U10). Use 外部贡献者 or 维护者 when one of them is meant.
_Avoid_: (as a synonym of 外部贡献者)

**用户 (User)**:
The people the triage bot serves: exactly two kinds, 外部贡献者 and 维护者.
_Avoid_: Requester (the one person who brought the requirement)

**vLLM-Ascend**:
The open-source project the Requester maintains and the triage bot serves.
_Avoid_: (project code names)

**CI 任务 (CI Job)**:
One continuous-integration job of vLLM-Ascend, run on self-hosted NPU machines; several hundred run every day.
_Avoid_: pipeline, workflow, run (when a single job is meant)

**自建 NPU 机器 (Self-hosted NPU Machine)**:
An NPU machine that the vLLM-Ascend maintainers operate themselves and on which CI jobs run.
_Avoid_: runner, 节点

**失败 (CI Failure)**:
The result of a CI job that did not pass. By cause it is either an 基础设施抖动 or a 代码问题.
_Avoid_: 挂了, red, broken, error

**基础设施抖动 (Infrastructure Jitter)**:
A CI failure caused by the machine, the network or the scheduler, unrelated to the code. It is the kind of failure a rerun can resolve.
_Avoid_: 环境问题, 环境抖动, flake (on its own), 抖动 (on its own)

**代码问题 (Code Problem)**:
A CI failure whose cause is in the code rather than in the infrastructure; a rerun does not resolve it.
_Avoid_: 真正的失败, real failure, bad code

**判错 (Misjudgement)**:
The bot's conclusion being wrong: a 代码问题 judged as an 基础设施抖动, or an 基础设施抖动 judged as a 代码问题. The first kind wastes an hour or more of 机器时间 and masks the real failure.
_Avoid_: 误报, false positive (the direction is unclear), 判断失败

**机器时间 (Machine Time)**:
The time a self-hosted NPU machine is occupied by a CI job. A wasted rerun costs an hour or more.
_Avoid_: 机时, compute (on its own)

**人工看日志 (Manual Log Reading)**:
Today's way of classifying a CI failure: a maintainer reads the CI log and recognises a few error keywords from experience. It is slow and only two or three maintainers can do it.
_Avoid_: 人工分诊, manual review

**报错关键字 (Error Keyword)**:
One of a few common error strings in the CI log that maintainers recognise as the sign of a known failure cause; the basis of 人工看日志.
_Avoid_: pattern, signature

**机器人 (Triage Bot)**:
The Solution the Requester proposes: after a CI job fails it decides 基础设施抖动 or 代码问题, reruns once when 基础设施抖动, and posts the 判断依据 on the PR.
_Avoid_: agent, 工具, tool, CI bot (generic)

**重跑 (Rerun)**:
Running the same CI job again on the same code. Manual reruns by the contributor are today's workaround; the bot's automatic rerun happens once, only after an 基础设施抖动 conclusion.
_Avoid_: 重试, retry, 再跑一次

**日志 (CI Log)**:
The output of a CI job, in which the cause of a failure can be located by line.
_Avoid_: run record (the glossary term for an agent-team run), output

**判断依据 (Triage Rationale)**:
What the bot posts on the PR: the 结论 together with the 证据链接 that support it, so the contributor can check it against the CI log without asking a maintainer.
_Avoid_: 证据链接 (as a synonym), explanation, 解释

**结论 (Triage Conclusion)**:
The bot's classification of one CI failure: 基础设施抖动 or 代码问题.
_Avoid_: verdict (reserved by the glossary for a candidate's outcome), label, 标签

**证据链接 (Evidence Link)**:
A link to the specific line(s) of the CI log that support a 结论; one part of the 判断依据.
_Avoid_: evidence anchor (reserved by the glossary for team run records), 证据 (on its own)

**PR (Pull Request)**:
The place where a contributor's change is reviewed and where the bot posts the 判断依据.
_Avoid_: MR (unless the host is GitLab), issue

## Open term questions (carried from `02-term-review.md`)

- Q1. Boundary of 基础设施抖动 vs 代码问题: where do a failed dependency download, a wrong environment configuration, a quota shortfall, and a flaky test whose own code is nondeterministic belong? Is the flaky test a 代码问题 even though a rerun "fixes" it?
- Q2. Is there a third outcome: failures the bot cannot classify? May the 结论 be 「不确定」, and what should happen then?
- Q3. Cost of the reverse 判错 (基础设施抖动 judged as 代码问题, no rerun). Is that just today's situation, and which direction is less acceptable?
- Q4. Shape of the 判断依据: exactly 结论 + 证据链接, or also the rule or keyword that fired? Where on the PR is it posted? Which 报错关键字 do maintainers recognise today?
- Q5. Scope of the 重跑: whole CI job or only the failed step? What if the rerun fails too? Is one rerun always the limit?
- Q6. Who is a 贡献者: does 贡献者 in U2/U6/U7 mean only 外部贡献者? Are maintainers' own PRs handled the same way?
- Q7. Scale: how many CI jobs does one PR trigger, how many fail, and must the bot handle every failed job?
- Q8. Requirement Carrier: who would build, run and own the bot, and who pays for its reruns? An agent team in the glossary's sense, or a single program?
