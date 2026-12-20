from: framer | to: reviewer | round: 1 | pass: 2 | topic: flake-triage-bot | anchors: U1–U10 (U9 replaces U5)

# Requirement Brief — flake-triage-bot

Status: draft (round 1, pass 2 — revised after `04-review.md` pass 1, verdict `revise_brief`)
Run: `teams/requirements-analysis/runs/flake-triage-bot/`

> 术语说明：本轮只有 **Requester（提问的维护者）** 一个词是 Ontologist 标记为 `defined` 的；用户原话里的"用户"（U10）在词汇表里是 `missing`，Ontologist 拟为 **Bot User** *(pending confirmation)*。其余业务术语都是 `missing` 或 `ambiguous`，本稿一律使用 Ontologist 拟议的规范术语并标注 *(pending confirmation)*，在用户确认之前不得视为已定。状态为 `ambiguous` 的词只有两组：基础设施抖动／环境问题（规范术语 **Infra Flake**）、判断／结论（规范术语 **Triage Verdict**；"判断"作动词时按普通词使用）、判断依据／证据链接（规范术语 **Triage Evidence**）。这些词只在用户引文里照录，或以规范术语出现并标注待确认。本轮没有 `conflict` 术语。
>
> 词汇表里已 `defined` 的几个词——Requester、Solution、XY Problem、Evidence Anchor、Verdict——按其词汇表本义使用，不改动。
>
> 关于 U5 / U9：U5（"机器人判错的代价不大"）已被 U9 取代（"Corrections: U9 replaces U5"），本稿没有任何陈述依赖 U5；凡涉及误判代价的地方只引用 U9。
>
> 关于 U3：U3（"我希望有一个机器人……"）是 Requester 以 **Solution**（`GLOSSARY.md` 本义）形式提出的需求，因此这个请求具有 **XY Problem** 的形状；需求本身在 U2（问题）和 U7（体验）里。按 Ontologist 的提醒，"机器人"及其动作（分诊结论、自动重跑、贴到 PR）记作 Requester 提议的方案，不当作被分析的需求本身。这是团队的阅读方式，不是用户原话。
>
> 用户原话一律用直引号照录；「」内是本稿或 Ontologist 的转述，不是用户原话。

## Who the user is

本节回答的是：这个需求的用户是谁。

- 用户 *(Bot User, pending confirmation)* 分两类："外部贡献者和我们这几个维护者" [U10]
- Requester *(defined)* 是 vLLM-Ascend *(pending confirmation)* 的维护者 *(Maintainer, pending confirmation)*："我是 vLLM-Ascend 的维护者" [U1]
- Requester 是"我们这几个维护者"中的一员 [U1, U10]
- 贡献者 *(Contributor, pending confirmation)* 是外部贡献者：CI 任务 *(CI Job, pending confirmation)* 失败时，他们"分不出来"是基础设施抖动 *(Infra Flake, pending confirmation)* 还是代码问题 *(Code Problem, pending confirmation)* [U2]
- 贡献者分不出来的时候有两条路："要么反复重跑，要么来问我们" [U2]
- 贡献者是判断依据 *(Triage Evidence, pending confirmation)* 的核对者：他们"要能自己核对，不然他们不会信" [U6]
- 维护者是贡献者来问的"我们"，也是现在做人工分诊 *(Manual Triage, pending confirmation)* 的人："维护者人工看日志，凭经验认几种常见的报错关键字" [U2, U4]
- 会认报错关键字 *(Error Keyword, pending confirmation)* 的人"只有两三个人" [U4]

Unverified:
- U4 的"只有两三个人会认"与 U10 的"我们这几个维护者"是否是同一批人：会认报错关键字的是全部维护者、是其中的一部分、还是维护者之外的人，没有一句话说到。本稿不把两者等同。
- U10 把贡献者和维护者并列为两类用户，但没有说两类是否重叠——维护者自己是否也开 PR、从而也站在"贡献者"一侧使用这个结果。
- Ontologist 的问题：是否还有首次或偶发的贡献者，他们的体验是否比频繁贡献者更重要。没有一句话说到。

## What problem is solved

- 项目背景：vLLM-Ascend *(pending confirmation)* 的 CI "每天有几百个 CI 任务跑在自建的 NPU 机器上"（CI Job、自建 NPU 机器 *(Self-hosted NPU Machine, pending confirmation)*）[U1]
- 任务失败 *(Job Failure, pending confirmation)* 里，"大约两成的失败其实是环境抖动，不是代码问题"——用户在 U2 用的词是"环境抖动"，U8 之后规范术语为 Infra Flake *(pending confirmation)* [U2, U8]
- Infra Flake *(pending confirmation)* 的含义由用户给出："专指机器、网络、调度这类和代码无关的失败"；用户明确说"环境问题这个说法太笼统" [U8]
- 贡献者 *(Contributor, pending confirmation)* 一方的问题：分不出一次失败是哪一类，于是"要么反复重跑，要么来问我们"（manual rerun *(pending confirmation)*）[U2]
- 维护者 *(Maintainer, pending confirmation)* 一方的问题：现在靠人工分诊 *(Manual Triage, pending confirmation)*——"维护者人工看日志，凭经验认几种常见的报错关键字"，"很费时间"，"而且只有两三个人会认"（CI 日志 *(CI Log, pending confirmation)*、报错关键字 *(Error Keyword, pending confirmation)*）[U4]
- 误判 *(Misclassification, pending confirmation)* 的代价"其实很大"（U9，取代 U5）：代码问题 *(Code Problem, pending confirmation)* 被当成 Infra Flake 重跑 *(Rerun, pending confirmation)*，会"浪费一个小时以上的机器时间"（机器时间 *(Machine Time, pending confirmation)*），"还会掩盖真正的失败"（掩盖真正的失败 *(Masked Failure, pending confirmation)*）[U9]

Unverified:
- 是否每一次任务失败都非 Infra Flake 即 Code Problem。代码自身不稳定的测试（重跑就过，但属于代码问题）归哪一类，用户没有说。
- U9 只说了 Code Problem 被判为 Infra Flake 这一个方向的代价；反方向——Infra Flake 被判为 Code Problem——的代价是什么，是否因为贡献者可以像现在一样手动重跑而可以接受，没有说。
- "一个小时以上的机器时间"是否就是一次 CI 任务的大致时长，即每一次浪费的重跑都要付出这个代价。
- "调度"是否包括一直没启动、等机器超时的任务。
- 人工分诊"很费时间"具体是多少：每天有多少失败任务落到维护者手里、每次看日志花多久，没有数字。U2 只给了失败中 Infra Flake 的比例（"大约两成"），没有给每天失败的次数。
- "大约两成"是量出来的（例如从重跑历史统计）还是估计，团队有没有把这个数字记在什么地方。

## What method the user uses to solve it

### 现状的做法

- 贡献者：CI 任务失败后"反复重跑"（manual rerun *(pending confirmation)*），或者"来问我们" [U2]
- 维护者：人工分诊 *(Manual Triage, pending confirmation)*——"人工看日志，凭经验认几种常见的报错关键字" [U4]

### 用户提出的做法（Requester 的方案，Solution）

- 用户说"我希望有一个机器人"（机器人 *(Bot, pending confirmation)*）：失败后"先判断这次失败是代码问题还是环境问题"，是环境问题就"自动重跑一次"（automatic rerun *(Automatic Rerun, pending confirmation)*），并且"把判断依据贴在 PR 里"（PR *(pending confirmation)*）[U3]
- 这里的"判断"即分诊结论 *(Triage Verdict, pending confirmation)*，是二选一：Code Problem 或 Infra Flake [U3, U8]
- 这里的"判断依据"即 Triage Evidence *(pending confirmation)*，要贴在 PR 里 [U3, U7]

Unverified:
- "自动重跑一次"是否严格只重跑一次；重跑也失败时，机器人应停止、再重跑还是转给维护者。
- 机器人依据什么做判断：是否就是 U4 里那"几种常见的报错关键字"，还是更多的模式。用户没有说。
- 机器人上线后，维护者是否仍是兜底（机器人判不了的情况转人工），还是人工分诊完全被替代。
- 机器人给出结论之后，贡献者是否仍可以自己手动重跑。
- 是否所有 CI 任务都挂在 PR 上，有没有定时（nightly）任务；若有，结论和依据贴在哪里。

## How to make the experience best

- 用户给出的最好体验："贡献者完全不用管：PR 上直接出现一条结论和证据链接，不需要来问维护者"（无需维护者介入 *(Zero-maintainer Experience, pending confirmation)*；Triage Verdict、Triage Evidence、PR 均 *pending confirmation*）[U7]
- 依据必须可以核对（可核对的依据 *(Verifiable Evidence, pending confirmation)*）："判断依据必须能点回日志的具体行，贡献者要能自己核对，不然他们不会信" [U6]
- 核对的目的在于信任：贡献者能自己核对，才会"信"这条结论 [U6]

Unverified:
- 依据除了指向日志的具体行，是否还要说明该行为何表示 Infra Flake（例如匹配了哪个已知报错关键字）。
- 失败后多久应出现结论与依据，用户没有说。
- U9 指出了"掩盖真正的失败"这一危害，但没有说体验上是否要求机器人在拿不准时偏向 Code Problem、不自动重跑而转给维护者。
- 维护者是否要能复核或推翻机器人的结论、是否要收到通知，没有说。

## Glossary delta
See `docs/requirements/flake-triage-bot.glossary-delta.md` (round 1, pass 2, proposed, unmerged; first delta for this topic).

## Open questions

按能解锁的内容多少排序。第 1–9 条来自 Ontologist 的问题（第 8、9 条是 pass 2 新增）；第 10–13 条是 Framer 在成稿时发现的缺口。

- **失败分类的完备性**：是否每一次任务失败要么是基础设施抖动、要么是代码问题？代码自身不稳定的测试——重跑就过、但属于代码问题——归哪一类？(unblocks: What problem is solved, Infra Flake, Code Problem)
- **误判的另一个方向**：U9 说了代码问题被当成基础设施抖动重跑的代价；反过来，基础设施抖动被判为代码问题的代价是什么？是否因为贡献者可以像现在一样手动重跑而可以接受？(unblocks: What problem is solved, Misclassification; How to make the experience best)
- **自动重跑**："自动重跑一次"是否严格只重跑一次？重跑也失败时，机器人应停止、再重跑还是转给维护者？(unblocks: What method the user uses to solve it, Automatic Rerun)
- **机器时间**："浪费一个小时以上的机器时间"是否就是一次 CI 任务的大致时长，即每次浪费的重跑都要付出一小时以上？(unblocks: What problem is solved, Machine Time, CI Job)
- **基础设施抖动的范围**："调度"是否包括一直没启动、等机器超时的任务？(unblocks: What problem is solved, Infra Flake)
- **PR 之外**：是否所有 CI 任务都挂在 PR 上，有没有定时（nightly）任务？若有，结论和依据贴在哪里？(unblocks: What method the user uses to solve it, Pull Request; How to make the experience best)
- **依据的内容**：判断依据除了指向日志的具体行，是否还要说明该行为何表示基础设施抖动（例如匹配了哪个已知报错关键字）？(unblocks: How to make the experience best, Triage Evidence)
- **谁会认报错关键字**：U4 说"只有两三个人会认"，U10 说用户是"外部贡献者和我们这几个维护者"。这两三个人就是维护者本身，还是维护者里只有一部分人会认？(unblocks: Who the user is, Maintainer)
- **"两成"的来源**："大约两成"的失败是基础设施抖动——这是量出来的（例如从重跑历史统计）还是估计？团队有没有把这个数字记下来？(unblocks: What problem is solved, Job Failure)
- **机器人的判断方式**：机器人依据什么判断——是 U4 里那几种常见的报错关键字，还是更多？(unblocks: What method the user uses to solve it, Bot, Error Keyword)
- **维护者的位置**：机器人上线后，维护者是否仍是兜底（机器人判不了的情况转人工）？维护者是否要能复核或推翻机器人的结论？(unblocks: Who the user is, What method the user uses to solve it, Maintainer)
- **贡献者**：是否还有首次或偶发的贡献者，他们的体验是否比频繁贡献者更重要？(unblocks: Who the user is, Contributor)
- **时效**：CI 任务失败后多久应出现结论与依据？(unblocks: How to make the experience best, Zero-maintainer Experience)
