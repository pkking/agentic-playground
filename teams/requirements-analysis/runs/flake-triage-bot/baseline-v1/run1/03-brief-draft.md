from: framer | to: reviewer | round: 1 | topic: flake-triage-bot | anchors: U1–U10 (U5 replaced by U9)

# Requirement Brief — flake-triage-bot

Status: draft
Run: `teams/requirements-analysis/runs/flake-triage-bot/`

> 术语说明：`GLOSSARY.md` 目前只覆盖 agent team 与需求分析的词汇，Requester 的领域术语一个都还没有定义；Ontologist 本轮没有标记任何 `defined` 的领域术语，也没有 `conflict` 术语。因此本稿里的全部业务术语——**维护者、外部贡献者、用户、vLLM-Ascend、CI 任务、自建 NPU 机器、失败、基础设施抖动、代码问题、判错、掩盖真正的失败、机器时间、报错关键字、日志、机器人、重跑、判断依据、判定结论、证据链接、PR**——都是 Ontologist 拟议、*(pending confirmation)* 的术语，在每节首次出现时标注；用户确认之前不得视为已定。定义见 `docs/requirements/flake-triage-bot.glossary-delta.md`。
>
> 关于规范词：用户说过三个词指同一件事——"环境抖动"（U2）、"环境问题"（U3、U9）、"基础设施抖动"（U8）；U8 明确否定了"环境问题"这个说法。本稿一律写作 **基础设施抖动** *(pending confirmation)*。U9 的"真正的失败"与"代码问题"同义，本稿写作 **代码问题** *(pending confirmation)*。U2/U6/U7 里的"贡献者"指需要被帮助、要来核对判断依据的一方，本稿写作 **外部贡献者** *(pending confirmation)*；Ontologist 的 delta 另把"贡献者"拟为外部贡献者与维护者的合称，待用户确认（见 Open questions）。
>
> 关于 U5：U5（"机器人判错的代价不大"）已被 U9 取代，本稿没有任何陈述依赖 U5。
>
> 关于机器人：机器人 *(pending confirmation)* 是 Requester 提出的 Solution，不是需求本身。本稿把它单独放在末尾「用户提出的方案」一节，不写进四个问题的答案里。
>
> 用户原话一律用直引号照录；「」内是本稿或 Ontologist 的转述，不是原话。

## Who the user is

本节回答的是：flake triage 机器人 *(pending confirmation)* 服务的用户 *(pending confirmation)* 是谁。

- Requester 本人是 vLLM-Ascend *(pending confirmation)* 的维护者 *(pending confirmation)*："我是 vLLM-Ascend 的维护者" [U1]
- 用户只有两类："用户就是两类人：外部贡献者和我们这几个维护者" [U10]
- 外部贡献者 *(pending confirmation)*：CI 任务 *(pending confirmation)* 失败 *(pending confirmation)* 后，"分不出来"是代码问题 *(pending confirmation)* 还是基础设施抖动 *(pending confirmation)*，于是"要么反复重跑，要么来问我们" [U2]
- 外部贡献者要能自己核对机器人的判断："贡献者要能自己核对，不然他们不会信" [U6]
- 维护者：只有几个人，其中"只有两三个人会认"报错关键字 *(pending confirmation)* [U4]；外部贡献者分不清失败原因时会来问他们 [U2]

Unverified:
- 维护者自己的 PR *(pending confirmation)* 失败时，是否也由机器人同样处理。U10 把维护者列为用户之一，但 U2/U6/U7 描述的都是外部贡献者的处境；Ontologist 的 delta 把"贡献者"拟为两类的合称，待确认。
- 外部贡献者与维护者各自有多少人、每天有多少人受影响。U1 只给了 CI 任务的数量（"每天有几百个"），没有给人数。
- Requester（U1 的说话者）是否就是 U4 里"会认"报错关键字的两三个人之一。U1 说"我们的做法是维护者人工看日志"，没有说本人是否在其中。

## What problem is solved

- 规模：vLLM-Ascend "每天有几百个 CI 任务跑在自建的 NPU 机器上" [U1]
- 问题所在："大约两成的失败其实是环境抖动，不是代码问题"——即约两成的失败 *(pending confirmation)* 是基础设施抖动 *(pending confirmation)* [U2]
- 外部贡献者 *(pending confirmation)* 分不清失败是代码问题 *(pending confirmation)* 还是基础设施抖动，只能"反复重跑"或"来问我们" [U2]
- 现有做法费时且集中在少数人身上："维护者人工看日志，凭经验认几种常见的报错关键字，很费时间，而且只有两三个人会认" [U4]
- 判错 *(pending confirmation)* 的代价（U9 取代 U5）：代码问题被当成基础设施抖动而重跑 *(pending confirmation)*，"会浪费一个小时以上的机器时间，还会掩盖真正的失败"——机器时间 *(pending confirmation)*、掩盖真正的失败 *(pending confirmation)* [U9]

Unverified:
- 「很费时间」具体是多少：维护者每天花在人工看日志上的时间、每天要处理多少个失败的任务，没有说。
- 反方向的判错——基础设施抖动被当成代码问题、没有重跑——的代价是什么；是否就等于今天的情况（外部贡献者自己重跑或来问）。两种判错里哪一种更不可接受，没有说。
- 失败是否只有两类：是否存在机器人和维护者都判断不了的失败；"两成"之外的两成是否都是代码问题。Ontologist 的问题：依赖没装上、环境配置错误、配额不足算哪一类；测试代码本身不稳定（重跑就能过）算哪一类。
- 代码问题里是否区分"本次改动引入的"和"原本就有的"。
- 外部贡献者"反复重跑"所浪费的机器时间有多少——U9 说的是判错导致的重跑，没有说现状下手动重跑的代价。

## What method the user uses to solve it

这是用户现在的做法，不是用户希望的机器人。

- 外部贡献者 *(pending confirmation)* 的做法：失败 *(pending confirmation)* 后分不清原因，"要么反复重跑，要么来问我们"——重跑 *(pending confirmation)* 是对同一个 CI 任务 *(pending confirmation)* 再跑一次 [U2]
- 维护者 *(pending confirmation)* 的做法："人工看日志，凭经验认几种常见的报错关键字"——日志 *(pending confirmation)*、报错关键字 *(pending confirmation)* [U4]
- 这个人工做法的局限："很费时间，而且只有两三个人会认" [U4]

Unverified:
- 维护者目前认的是哪几种报错关键字；判断之后维护者做什么（手动重跑、告知外部贡献者、还是其他）。
- 外部贡献者"来问我们"的渠道（PR 评论、issue、其他），以及维护者回复后外部贡献者是否还需要自己手动重跑。
- 看日志的"日志"是全部 CI 任务的日志还是只看失败任务的日志；由谁、在何时发现任务失败了。

## How to make the experience best

- "体验最好的情况是贡献者完全不用管：PR 上直接出现一条结论和证据链接，不需要来问维护者"——即在外部贡献者 *(pending confirmation)* 不做任何事的情况下，PR *(pending confirmation)* 上直接出现判定结论 *(pending confirmation)* 和证据链接 *(pending confirmation)*，两者合起来是判断依据 *(pending confirmation)* [U7]
- 判断依据必须可以核对："判断依据必须能点回日志的具体行，贡献者要能自己核对，不然他们不会信"——证据链接指向日志 *(pending confirmation)* 的具体行 [U6]
- 判断依据出现在 PR 上 [U3, U7]

Unverified:
- 判断依据的组成：是否就是「判定结论 + 证据链接」两样（Ontologist 据此拟议），还是另有所指（例如判断所用的规则本身）。
- 判断依据贴在 PR 的什么位置：评论、检查摘要（check summary），还是其他地方。
- 对维护者来说"体验最好"是什么样：U7 只描述了外部贡献者完全不用管，没有说维护者希望看到什么（例如是否还需要人工复核、是否要能看到机器人判错的情况）。
- 机器人判定为代码问题时，PR 上出现什么、外部贡献者接下来做什么；U3/U7 只描述了有结论和证据链接，没有区分两种判定结论下的体验。
- "完全不用管"是否包括自动重跑也不需要外部贡献者确认；重跑后再次失败时外部贡献者会看到什么。

## 用户提出的方案（不是四个问题的答案）

以下是他提出的 Solution *(pending confirmation)*，记录在此以免混入上面的答案：

- "我希望有一个机器人，失败后先判断这次失败是代码问题还是环境问题，是环境问题就自动重跑一次，并且把判断依据贴在 PR 里"——机器人 *(pending confirmation)* 在 CI 任务 *(pending confirmation)* 失败 *(pending confirmation)* 后先判定是代码问题 *(pending confirmation)* 还是基础设施抖动 *(pending confirmation)*，基础设施抖动时自动重跑 *(pending confirmation)* 一次，并把判断依据 *(pending confirmation)* 贴在 PR *(pending confirmation)* 上 [U3]
- 自动重跑"一次"：U3 明确只重跑一次 [U3]
- 用户对判错的顾虑是针对这个方案说的：代码问题被当成基础设施抖动重跑，"会浪费一个小时以上的机器时间，还会掩盖真正的失败" [U9]

Unverified:
- 自动重跑是重跑整个 CI 任务还是只重跑失败的步骤。
- 重跑一次之后又失败了，机器人应该怎么做。
- 机器人判断不了时能否输出"不确定"，此时做什么。
- 一个 PR 通常触发多少个 CI 任务；机器人要处理每一个失败的任务，还是只处理其中一部分。

## Glossary delta
See `docs/requirements/flake-triage-bot.glossary-delta.md`。

## Open questions

- 基础设施抖动的边界在哪里：依赖没装上、环境配置错误、配额不足这类"环境"原因，算基础设施抖动还是代码问题？测试代码本身不稳定（重跑就能过）算哪一类？(unblocks: What problem is solved, 基础设施抖动 / 代码问题)
- 失败是否只有两类：是否存在机器人无法判断的失败？如果可以，机器人能否输出"不确定"，此时应该做什么——重跑、不重跑，还是转给维护者？(unblocks: What problem is solved, 失败 / 判定结论)
- 判错的两个方向：U9 说明了"代码问题被当成基础设施抖动"的代价；反方向"基础设施抖动被当成代码问题、没有重跑"的代价是什么？两种判错里哪一种更不可接受？(unblocks: What problem is solved, 判错)
- 判断依据的组成：判断依据就是"判定结论 + 证据链接"两样东西吗，还是另有所指？它贴在 PR 的什么位置——评论、检查摘要，还是其他地方？(unblocks: How to make the experience best, 判断依据 / 证据链接)
- 重跑的范围和后续：自动重跑是重跑整个 CI 任务还是只重跑失败的步骤？"重跑一次"之后如果又失败了，机器人应该怎么做？(unblocks: 用户提出的方案, 重跑)
- 贡献者的范围：U10 说用户只有外部贡献者和维护者两类，那么 U2/U6/U7 里的"贡献者"是否都只指外部贡献者？"贡献者"一词是否可以作为两类的合称？维护者自己的 PR 失败时也由机器人处理吗？(unblocks: Who the user is, 贡献者 / 外部贡献者 / 维护者)
- 维护者目前认的是哪几种报错关键字？机器人是否应从这些关键字起步？(unblocks: What method the user uses to solve it, 报错关键字)
- CI 任务的规模：一个 PR 通常触发多少个 CI 任务、其中多少会失败？机器人要处理每一个失败的任务吗？(unblocks: What problem is solved, CI 任务)
- 对维护者来说，体验最好是什么样：机器人上线后维护者还需要做什么？(unblocks: How to make the experience best, 维护者)
