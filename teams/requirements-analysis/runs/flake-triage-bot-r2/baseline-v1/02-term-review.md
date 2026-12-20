from: ontologist | to: framer, interviewer | round: 1 | pass: 2 | topic: flake-triage-bot-r2

Input: `01-interview-notes.md` (U1–U10; U9 replaces U5, so every cost statement below uses U9 and ignores U5). Glossary checked: `GLOSSARY.md` (Agent Team Improvement + Requirements Analysis sections).

Summary: 24 business terms extracted. The glossary only covers agent-team improvement and requirements-analysis vocabulary, so none of the Requester's CI-domain words is defined yet: 18 `missing`, 4 `ambiguous` (贡献者, 基础设施抖动, 代码问题, 判断依据), 0 `conflict`. Two glossary terms apply directly to the framing: the speaker is the **Requester** (U1) and U3 states a **Solution** ("我希望有一个机器人"), which is the XY-problem shape the framer must unwrap. Two near-collisions with glossary words are handled by reserving the English words: the user's 证据链接 is not an *Evidence Anchor* (that term is for agent-team run records), and the user's 结论 is not a *Verdict* (reserved for a candidate's outcome).

## Term table

| term | category | anchors | status | proposed definition | question for user |
|---|---|---|---|---|---|
| 维护者 (Maintainer) | user | U1, U4, U7, U8, U10 | missing | One of the handful of people who maintain vLLM-Ascend. Today they read CI logs by hand and recognise a few error keywords from experience; only two or three of them can do it (U4). | Q6 |
| 外部贡献者 (External Contributor) | user | U2, U6, U7, U10 | missing | A person from outside the maintainer group who submits code to vLLM-Ascend. When a CI job fails they cannot tell a code problem from infrastructure jitter, so they rerun repeatedly or ask a maintainer (U2). | — |
| 贡献者 (Contributor) | user | U2, U6, U7, U10 | ambiguous | U10 names exactly two kinds of user, 外部贡献者 and 维护者, but 贡献者 in U2/U6/U7 always means the party that cannot tell the failure kind and must verify the rationale, i.e. the external contributor. Canonical term: **外部贡献者**. | Q6 |
| 用户 (User) | user | U10 | missing | The people the bot serves: exactly two kinds, 外部贡献者 and 维护者 (U10). Not the glossary's Requester, who is one particular maintainer (U1). | — |
| vLLM-Ascend | shared | U1 | missing | The open-source project the Requester maintains and the bot would serve. | — |
| CI 任务 (CI Job) | problem | U1 | missing | One continuous-integration job of vLLM-Ascend, run on self-hosted NPU machines; several hundred run every day. A failed CI job is what the bot reacts to. | Q7 |
| 自建 NPU 机器 (Self-hosted NPU Machine) | problem | U1 | missing | An NPU machine the maintainers operate themselves, on which CI jobs run; its time is what a wasted rerun consumes (U9). | — |
| 失败 (CI Failure) | problem | U2, U3, U9 | missing | The result of a CI job that did not pass. The user speaks of exactly two causes: 基础设施抖动 and 代码问题. About two in ten failures are the former (U2). | Q2 |
| 基础设施抖动 (Infrastructure Jitter) | problem | U2, U3, U8, U9 | ambiguous | Three words are used for one thing: 环境抖动 (U2), 环境问题 (U3, U9) and 基础设施抖动 (U8). U8 rejects 环境问题 as too vague and fixes the internal name: a failure caused by the machine, the network or the scheduler, unrelated to the code. Canonical term: **基础设施抖动**. | Q1 |
| 代码问题 (Code Problem) | problem | U2, U3, U8, U9 | ambiguous | A CI failure whose cause is in the code, as opposed to 基础设施抖动 (U8: "和代码无关"). U9 calls it 真正的失败. A rerun does not resolve it and masks it. Canonical term: **代码问题**. | Q1, Q3 |
| 判错 (Misjudgement) | problem | U9 (replaces U5) | missing | The bot classifying a failure as the wrong kind. The direction the user worries about is a 代码问题 judged as 基础设施抖动: it wastes an hour or more of machine time and masks the real failure (U9). U5's "cost is small" is withdrawn. | Q3 |
| 机器时间 (Machine Time) | problem | U9 | missing | The time a self-hosted NPU machine is occupied by a CI job; the unit of cost of a wasted rerun (an hour or more, U9). | — |
| 人工看日志 (Manual Log Reading) | problem | U4 | missing | Today's method: a maintainer reads the CI log and recognises a few common error keywords from experience. It is slow and only two or three people can do it (U4). | Q4 |
| 报错关键字 (Error Keyword) | problem | U4 | missing | One of a few common error strings in the CI log that maintainers recognise as the sign of a known failure cause; the basis of manual log reading (U4). | Q4 |
| 机器人 (Triage Bot) | method | U3, U9 | missing | The Solution the Requester proposes: after a CI job fails, it decides 代码问题 or 基础设施抖动, reruns once in the latter case, and posts the 判断依据 on the PR (U3). It is a Solution, not the Requirement. | Q5 |
| 重跑 (Rerun) | method | U2, U3, U9 | missing | Running the same CI job again on the same code. Manual reruns by the contributor are today's workaround (U2); the bot's automatic rerun happens once, only after an 基础设施抖动 judgement (U3). | Q5 |
| 日志 (CI Log) | method | U4, U6 | missing | The output of a CI job, in which the cause of a failure can be located by line (U6). Distinct from the glossary's Run Record, which is about an agent-team run. | — |
| 判断依据 (Triage Rationale) | method | U3, U6, U7 | ambiguous | What the bot posts on the PR: the basis for its judgement, which must link back to specific lines of the CI log so the contributor can check it without a maintainer (U6). U7 describes it as "一条结论和证据链接", so 判断依据 = 结论 + 证据链接. Canonical term: **判断依据**; 证据链接 is a part of it, not a synonym. | Q4 |
| 结论 (Triage Conclusion) | experience | U7 | missing | The one-line outcome the bot posts on the PR: 代码问题 or 基础设施抖动 (and, implicitly, whether it reran). English avoids *Verdict*, which the glossary reserves for a candidate's outcome. | Q2 |
| 证据链接 (Evidence Link) | experience | U6, U7 | missing | A link from the PR comment to the specific line(s) of the CI log that support the 结论; the part of the 判断依据 the contributor opens to verify (U6). English avoids *Evidence Anchor*, which the glossary reserves for agent-team run records. | Q4 |
| PR (Pull Request) | experience | U3, U7 | missing | The place where a contributor's change is reviewed and where the bot posts the 结论 and 证据链接, so the contributor never has to ask a maintainer (U7). | — |
| Requester | shared | U1 | defined | Glossary meaning applies: the vLLM-Ascend maintainer speaking in U1, who brought the requirement phrased as a Solution. | — |
| Requirement Carrier | shared | U3 | defined | Glossary meaning applies, but the utterances do not say who it is: who would build, run and pay for the bot and its reruns. | Q8 |

Notes for the framer:
- U3 is a Solution (a bot). The Requirement behind it is in U2 and U7: a contributor should not have to rerun blindly or ask a maintainer to learn why a CI job failed.
- U9 supersedes U5. Any threshold or trade-off in the brief must treat a false rerun as expensive (≥1 hour of machine time plus a masked real failure), not as cheap.
- The glossary lists *triage* as an Avoid word only for the Requirements Analysis activity itself. The bot's triage (classifying CI failures) is a different thing and is not a conflict; the topic name can stay.

## Category placement

- **user**: 维护者, 外部贡献者, 贡献者 (→ 外部贡献者), 用户
- **problem**: CI 任务, 自建 NPU 机器, 失败, 基础设施抖动, 代码问题, 判错, 机器时间, 人工看日志, 报错关键字
- **method**: 机器人, 重跑, 日志, 判断依据
- **experience**: 结论, 证据链接, PR
- **shared**: vLLM-Ascend, Requester, Requirement Carrier

## Glossary delta

New section: **CI flake triage** (vLLM-Ascend). Every definition is supported by an utterance; none is `unverified`.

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

## Questions for the user

1. **Q1 Boundary of 基础设施抖动 vs 代码问题.** U8 defines 基础设施抖动 as machine, network and scheduler failures unrelated to code. Where do these belong: a dependency that failed to download, a wrong environment configuration, a quota shortfall, and a flaky test whose own code is nondeterministic (it passes on rerun)? Is the flaky test a 代码问题 even though a rerun "fixes" it?
2. **Q2 Is there a third outcome?** Are there failures the bot cannot classify? May the 结论 be "不确定", and if so what should happen: rerun, do nothing, or hand over to a maintainer?
3. **Q3 Cost of the other misjudgement.** U9 prices the case "代码问题 judged as 基础设施抖动" at an hour or more of machine time plus a masked real failure. What does the reverse case cost, 基础设施抖动 judged as 代码问题 with no rerun? Is that just today's situation, and which of the two is less acceptable?
4. **Q4 Shape of the 判断依据.** Is the 判断依据 exactly "结论 + 证据链接", or does it also name the rule or keyword that fired? Where on the PR is it posted (comment, check summary)? And which error keywords do the maintainers recognise today; should the bot start from them?
5. **Q5 Scope of the rerun.** Does the bot rerun the whole CI job or only the failed step? If the rerun fails too, what should it do? Is one rerun always the limit?
6. **Q6 Who is a 贡献者.** U10 says the users are 外部贡献者 and 维护者. Does 贡献者 in U2/U6/U7 mean only 外部贡献者? Are the maintainers' own PRs handled by the bot in the same way?
7. **Q7 Scale.** How many CI jobs does one PR trigger, how many of them fail, and must the bot handle every failed job or only some (for example a subset of jobs)?
8. **Q8 Requirement Carrier.** Who would build, run and own the bot, and who pays for its reruns? Is it an agent team in the glossary's sense (several roles) or a single program?
