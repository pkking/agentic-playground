from: ontologist | to: framer, interviewer | round: 1 | pass: 1 | topic: flake-triage-bot-r2

Input: `01-interview-notes.md` (U5 replaced by U9; U5 is not used as an anchor below). Glossary checked: `GLOSSARY.md` — all of its terms belong to the agent-team domain; none of the user's CI terms are defined there, so most terms below are `missing`. Two near-collisions with glossary words are flagged in the definitions (`日志` vs Run Record, `证据链接` vs Evidence Anchor).

## Term table

| term | anchors | status | proposed definition | question for user |
|---|---|---|---|---|
| 维护者 (Maintainer) | U1, U2, U4, U7, U10 | missing | A member of the vLLM-Ascend project who owns its CI, reads failure logs and answers contributors' questions about failures. Today only two or three of them can recognise the common failures. The Requester is one of them. | — |
| 贡献者 / 外部贡献者 (Contributor / External Contributor) | U2, U6, U7, U10 | ambiguous | Two terms, apparently one kind of person. Canonical: **外部贡献者 (External Contributor)** — a person who submits a change to vLLM-Ascend without being a maintainer and cannot tell whether a CI failure is caused by their own code. Avoid: 贡献者 (alone). | U2 says 贡献者, U10 says 外部贡献者. Are they the same people, and are there contributors who are neither external nor maintainers (e.g. internal non-maintainer staff)? |
| 用户 (User) | U10 | defined | Glossary sense applies: the users of the system under analysis, i.e. the people the bot serves. Per U10 there are exactly two kinds: External Contributor and Maintainer. Not the Requester sense (glossary "Requester" says avoid "User" for that). | — |
| Requester | U1 | defined | The vLLM-Ascend maintainer who brought the request. Distinct from "Maintainer" as a user kind: the Requester is one maintainer; maintainers as users are the two or three who read logs today. | — |
| vLLM-Ascend | U1 | missing | The project the maintainers look after. It has external contributors and runs its CI on self-hosted NPU machines. | — |
| CI 任务 (CI Job) | U1 | missing | One automated test execution of the project on the self-hosted NPU machines. Several hundred run per day. A CI job produces a CI Log and ends in pass or CI Failure. _unverified_: whether every CI job belongs to a PR. | Are all CI jobs triggered by a PR, or are some scheduled (nightly/main-branch jobs)? If some have no PR, where should the bot post its conclusion? |
| 自建 NPU 机器 (Self-hosted NPU Machine) | U1 | missing | The project's own machines with NPUs on which CI jobs run; a rerun occupies one for an hour or more (U9). | — |
| 失败 (CI Failure) | U2, U3, U9 | missing | The outcome of a CI job that did not pass. About two in ten CI Failures are Infrastructure Jitter (U2). A CI Failure is either a Code Problem or Infrastructure Jitter. | — |
| 环境问题 / 环境抖动 / 基础设施抖动 (Infrastructure Jitter) | U2, U3, U8, U9 | ambiguous | Three terms for one thing; U8 names the canonical one. Canonical: **基础设施抖动 (Infrastructure Jitter)** — a CI Failure caused by the machine, the network or the scheduler, i.e. unrelated to code, which goes away when the job is rerun without a code change. Avoid: 环境问题, 环境抖动, flake (until Q1 is answered). | (1) U8 limits it to machine/network/scheduler. Where do environment faults that do *not* go away on rerun belong (wrong image, missing dependency)? (2) The topic name says "flake": a flaky test caused by the test code itself (timing, race) is code-related — is that a Code Problem, or a third category? |
| 代码问题 (Code Problem) | U2, U3, U9 | missing | A CI Failure caused by the code under test (the change or the project itself); it does not go away on rerun. U9's "真正的失败" is this. Avoid: 真正的失败, bug. | — |
| 报错关键字 (Error Keyword) | U4 | missing | A text string in a CI Log that maintainers recognise, from experience, as the sign of a particular kind of CI Failure; the basis of today's manual Failure Triage. Avoid: 报错模式, signature. | — |
| 日志 (CI Log) | U4, U6 | missing | The text output of a CI job, in which the cause of a CI Failure is visible. The bot's Log Evidence must point to specific lines of it. Not the glossary's Run Record (that is an agent-team term). Avoid: 输出, record. | — |
| 重跑 (Rerun) | U2, U3, U9 | missing | Running the same CI job again without any code change. Today External Contributors do it manually and repeatedly (U2); the bot does it automatically once after judging Infrastructure Jitter (U3). Avoid: 重试, retry, re-trigger. | U3 says "重跑一次". Is exactly one rerun a hard rule? If the rerun fails too, does the bot judge again or conclude Code Problem? |
| 机器时间 (Machine Time) | U9 | missing | The time a Self-hosted NPU Machine is occupied by a CI job. A wasted Rerun costs an hour or more of it. | — |
| 判错 (Misjudgment) | U9 (replaces U5) | missing | The bot's Conclusion being wrong. Two directions: (a) a Code Problem judged as Infrastructure Jitter — wastes an hour or more of Machine Time and hides the real failure (U9); (b) Infrastructure Jitter judged as a Code Problem — cost not stated, _unverified_. Avoid: 误判, false positive, false negative. | What is the cost when the bot calls Infrastructure Jitter a Code Problem (direction b)? Contributor gives up, or asks maintainers anyway? |
| 失败分诊 (Failure Triage) | topic name only | missing | The act of deciding whether a CI Failure is a Code Problem or Infrastructure Jitter, and recording the Judgment Basis. Named after the topic "flake-triage-bot"; the user did not say 分诊. Not the glossary's "triage" (an avoided word for Requirements Analysis). Avoid: triage (alone), 判定. | — |
| 机器人 (Triage Bot) | U3 | missing | The Requester's proposed Solution (note for framer: U3 states a Solution; the underlying Requirement is in U2/U7). An automated agent that, after a CI Failure, performs Failure Triage, Reruns once on Infrastructure Jitter, and posts the Judgment Basis on the PR. Avoid: agent, 助手, tool. | — |
| 判断依据 (Judgment Basis) | U3, U6, U7 | ambiguous | U3 names one thing (判断依据); U7 splits it into 结论 and 证据链接; U6 requires it to link to specific log lines. Canonical: **判断依据 (Judgment Basis)** — what the bot posts on the PR: one Conclusion plus the Log Evidence that supports it, which links to specific lines of the CI Log so an External Contributor can check it. Avoid: 解释, reasoning, 判断结果. | Is the Judgment Basis the conclusion *and* the evidence together (as proposed), or only the conclusion text with the evidence being a separate item? |
| 结论 (Conclusion) | U7 | missing | The part of a Judgment Basis that names the CI Failure as Code Problem or Infrastructure Jitter. Avoid: 判断 (alone), 结果. | — |
| 证据链接 (Log Evidence) | U6, U7 | missing | The part of a Judgment Basis that points to specific lines of the CI Log (U6: "点回日志的具体行"; U7: "证据链接"). Not the glossary's Evidence Anchor, which points into a Run Record. Avoid: 证据链接, Evidence Anchor. | — |
| PR | U3, U7 | missing | The GitHub pull request that carries an External Contributor's change. The bot posts its Judgment Basis there as a comment. _unverified_: that every CI job runs for a PR. Avoid: MR. | (same as CI Job question) Are there CI jobs without a PR? |

## Category placement

- **user**: 维护者, 外部贡献者 (canonical for 贡献者), 用户, Requester
- **problem**: CI 任务, 自建 NPU 机器, 失败, 基础设施抖动 (canonical for 环境问题/环境抖动), 代码问题, 报错关键字, 日志, 机器时间, 判错, 重跑 (as done manually today, U2)
- **method**: 机器人, 失败分诊, 结论, 证据链接 → 日志证据, 重跑 (as the bot's automatic action, U3), PR
- **experience**: 判断依据 as it must appear to the contributor (U6: line-level links; U7: appears on the PR without the contributor asking)
- **shared**: 判断依据 (U3 method, U6/U7 experience), 重跑 (U2 problem, U3 method)

## Glossary delta

Proposed new section. Entries marked _unverified_ are not fully supported by an utterance.

### Flake triage (vLLM-Ascend CI)

**vLLM-Ascend**:
The project the maintainers look after. It has external contributors and runs its CI on self-hosted NPU machines.
_Avoid_: the project, vllm-ascend

**Maintainer (维护者)**:
A member of the vLLM-Ascend project who owns its CI, reads failure logs and answers contributors' questions about failures. Today only two or three maintainers can recognise the common failures.
_Avoid_: admin, owner

**External Contributor (外部贡献者)**:
A person who submits a change to vLLM-Ascend without being a maintainer. When a CI job fails, they cannot tell whether the failure is caused by their own code.
_Avoid_: 贡献者 (alone), user, developer

**Self-hosted NPU Machine (自建 NPU 机器)**:
The project's own machines with NPUs on which CI jobs run. A rerun occupies one for an hour or more.
_Avoid_: NPU box, runner

**CI Job (CI 任务)**:
One automated test execution of the project on the self-hosted NPU machines. Several hundred run per day. A CI job produces a CI Log and ends in pass or CI Failure.
_Avoid_: test, pipeline, run

**CI Log (日志)**:
The text output of a CI job, in which the cause of a CI Failure is visible. Log Evidence points to specific lines of it.
_Avoid_: output, record

**CI Failure (失败)**:
The outcome of a CI job that did not pass. Every CI Failure is either a Code Problem or Infrastructure Jitter. About two in ten are Infrastructure Jitter.
_Avoid_: error, breakage

**Infrastructure Jitter (基础设施抖动)**:
A CI Failure caused by the machine, the network or the scheduler rather than by code. It goes away when the CI job is rerun without a code change.
_Avoid_: 环境问题, 环境抖动, flake

**Code Problem (代码问题)**:
A CI Failure caused by the code under test (the change or the project itself). It does not go away on rerun.
_Avoid_: 真正的失败, bug

**Error Keyword (报错关键字)**:
A text string in a CI Log that maintainers recognise, from experience, as the sign of a particular kind of CI Failure. The basis of today's manual Failure Triage.
_Avoid_: 报错模式, signature

**Failure Triage (失败分诊)**:
The act of deciding whether a CI Failure is a Code Problem or Infrastructure Jitter, and recording the Judgment Basis.
_Avoid_: triage (alone), 判定

**Judgment Basis (判断依据)**:
What the Triage Bot posts on the PR: one Conclusion plus the Log Evidence that supports it, so that an External Contributor can check it against the CI Log.
_Avoid_: 解释, reasoning, 判断结果

**Conclusion (结论)**:
The part of a Judgment Basis that names the CI Failure as a Code Problem or as Infrastructure Jitter.
_Avoid_: 判断 (alone), 结果

**Log Evidence (日志证据)**:
The part of a Judgment Basis that points to specific lines of the CI Log. Not the agent-team term Evidence Anchor.
_Avoid_: 证据链接, Evidence Anchor

**Rerun (重跑)**:
Running the same CI job again without any code change. Today External Contributors rerun manually and repeatedly; the Triage Bot reruns automatically once after judging a CI Failure as Infrastructure Jitter.
_Avoid_: 重试, retry, re-trigger

**Machine Time (机器时间)**:
The time a Self-hosted NPU Machine is occupied by a CI job. A wasted Rerun costs an hour or more of Machine Time.
_Avoid_: compute, compute time

**Misjudgment (判错)**:
A Conclusion that is wrong. A Code Problem judged as Infrastructure Jitter wastes an hour or more of Machine Time and hides the real failure; the cost of Infrastructure Jitter judged as a Code Problem is _unverified_.
_Avoid_: 误判, false positive, false negative

**Triage Bot (机器人)**:
The proposed Solution: an automated agent that, after a CI Failure, performs Failure Triage, reruns the CI job once when the Conclusion is Infrastructure Jitter, and posts the Judgment Basis on the PR.
_Avoid_: agent, 助手, tool

**PR**:
The GitHub pull request that carries an External Contributor's change. The Triage Bot posts its Judgment Basis there as a comment. _unverified_: whether every CI job runs for a PR.
_Avoid_: MR

## Questions for the user

1. **Scope of 基础设施抖动.** U8 limits it to machine, network and scheduler faults. Two edge cases: (a) an environment fault that does not go away on rerun (wrong image, missing dependency) — is that still 基础设施抖动, and should the bot rerun it? (b) a flaky test caused by the test code itself (timing, race) — is that a 代码问题, or a third category? (The topic name says "flake", which usually includes (b).)
2. **CI jobs without a PR.** Are all CI jobs triggered by a PR, or are some scheduled on the main branch? If a job has no PR, where should the bot post its 判断依据?
3. **判断依据 — one item or two?** U3 says 判断依据; U7 says "一条结论和证据链接". Is 判断依据 the conclusion *and* the evidence together (as proposed), or just the conclusion, with the evidence as a separate thing?
4. **The other direction of 判错.** U9 describes a 代码问题 wrongly rerun. What happens when 基础设施抖动 is judged a 代码问题 — does the contributor give up, or do they still ask the maintainers? What does it cost?
5. **贡献者 vs 外部贡献者.** Are they the same people? Are there contributors who are neither external nor maintainers?
6. **"重跑一次".** Is exactly one rerun a hard rule? If the rerun fails again, does the bot judge the new failure again, or conclude 代码问题?
