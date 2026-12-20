from: framer | to: reviewer | round: 1 | topic: flake-triage-bot-r2 | anchors: U1–U10 (U5 replaced by U9; U5 is not cited)

# Requirement Brief — flake-triage-bot-r2

Status: draft
Run: `teams/requirements-analysis/runs/flake-triage-bot-r2/`

> 术语说明：本稿只使用 `GLOSSARY.md` 里已 `defined` 的术语——**Requester**、**Requirement Carrier**、**Solution**——以及 Ontologist（第 2 遍）拟议的术语，后者在各节首次出现时标注 *(pending confirmation)*。Ontologist 本轮没有把任何请求方术语标为 `defined`（请求方的领域术语此前都不在术语表里），所以在用户确认之前，除上述三个术语外的每一个业务术语都不得视为已定。本轮没有 `conflict` 术语，有四个 `ambiguous` 术语：**贡献者**（Ontologist 拟以「外部贡献者」为规范名，并另拟「贡献者」为两类人的合称）、**基础设施抖动**（用户在 U2 说「环境抖动」、U3/U9 说「环境问题」，U8 明明确否定「环境问题」并定名「基础设施抖动」）、**代码问题**（U9 的「真正的失败」并入此词）、**判断依据**（Ontologist 据 U7 拟为「结论 + 证据链接」）。本稿按 Ontologist 的规范名书写并标注；用户原话一律用直引号照录，原话里的「环境问题」「贡献者」等词保持原样；「」内是本稿或 Ontologist 的转述，不是原话。
>
> 关于 U5 / U9：U9 明确说「U5 说错了」并取代 U5，本稿一律引用 U9，不引用 U5。判错的代价以 U9 为准：代码问题被当成基础设施抖动重跑，代价很大。
>
> 关于「机器人」：U3 描述的机器人 *(pending confirmation)* 按 `GLOSSARY.md` 的本义是一个 **Solution**，不是需求本身，也不是用户现在的方法。本稿把它单独放在末尾「用户提出的方案」一节，不写进四个问题的答案里；U6、U7 说的是用户想要的最佳体验，与机器人这个手段无关，写在体验一节。
>
> 关于「用户」：U10 的「用户」指机器人服务的两类人，不是 Requester；说话者（U1 的「我」）是 Requester。
>
> 数量（每天几百个、两成、两三个人、一次、一个小时以上）按原话作为事实保留，不作为术语。

## Who the user is

- 说话者是 vLLM-Ascend *(pending confirmation)* 的维护者 *(pending confirmation)*，即本需求的 Requester：「我是 vLLM-Ascend 的维护者」[U1]
- 用户 *(pending confirmation)* 只有两类：「用户就是两类人：外部贡献者和我们这几个维护者」——外部贡献者 *(pending confirmation)* 与维护者 [U10]
- 维护者 *(pending confirmation)* 是少数几个人：「我们这几个维护者」[U10]；今天由他们人工看日志 *(pending confirmation)*，而且「只有两三个人会认」报错关键字 *(pending confirmation)* [U4, U10]
- 外部贡献者 *(pending confirmation)* 的处境：CI 任务 *(pending confirmation)* 失败 *(pending confirmation)* 后「贡献者分不出来」是代码问题 *(pending confirmation)* 还是基础设施抖动 *(pending confirmation)*，于是「要么反复重跑，要么来问我们」[U2]（Ontologist 读作：U2 的「贡献者」指外部贡献者，待确认，见 Unverified）
- 外部贡献者要能自己核对判断，否则不会信：「贡献者要能自己核对，不然他们不会信」[U6]
- 最好的体验是「贡献者完全不用管」，不需要来问维护者 [U7]

Unverified:
- U2/U6/U7 里的「贡献者」是否都只指外部贡献者，不含维护者；维护者自己的 PR 失败时是否也由机器人同样处理（Ontologist 的问题 Q6）。
- 两类用户各有多少人、每天有多少人受影响；U1 只给了 CI 任务的数量，没有给人数。
- Requester（U1 的说话者）是否就是 U4 里「会认」报错关键字的两三个人之一；U1 只说「我们的做法」，没有说本人是否在其中。

## What problem is solved

- 规模：vLLM-Ascend 「每天有几百个 CI 任务跑在自建的 NPU 机器上」——CI 任务 *(pending confirmation)*、自建 NPU 机器 *(pending confirmation)* [U1]
- 约两成的失败 *(pending confirmation)* 不是代码问题 *(pending confirmation)*：「大约两成的失败其实是环境抖动，不是代码问题」——用户在 U8 把这类失败定名为基础设施抖动 *(pending confirmation)*，「专指机器、网络、调度这类和代码无关的失败」[U2, U8]
- 外部贡献者 *(pending confirmation)* 分不清一次失败是哪一类，「要么反复重跑，要么来问我们」[U2]
- 今天的做法费时且集中在少数人身上：「维护者人工看日志，凭经验认几种常见的报错关键字，很费时间，而且只有两三个人会认」——人工看日志 *(pending confirmation)*、报错关键字 *(pending confirmation)* [U4]
- 判错 *(pending confirmation)* 的代价很大（U9 取代 U5）：「如果是代码问题却被当成环境问题重跑了，会浪费一个小时以上的机器时间，还会掩盖真正的失败」——机器时间 *(pending confirmation)*；被掩盖的是代码问题 *(pending confirmation)* [U9]

Unverified:
- 「很费时间」具体是多少：维护者每天花在人工看日志上的时间、每天要处理多少个失败的任务，没有说。
- 「两成」是怎么得出的；剩下的大约八成是否都是代码问题。U3 把失败说成「是代码问题还是环境问题」两类，但没有说其余八成的构成。
- 失败是否只有这两类：是否存在维护者和机器人都判断不了的失败（Ontologist 的问题 Q2）。
- 反方向的判错——基础设施抖动被当成代码问题、没有重跑——的代价是什么；是否就等于今天的情况（外部贡献者自己重跑或来问）。两种判错里哪一种更不可接受，没有说（Ontologist 的问题 Q3）。
- 外部贡献者「反复重跑」在现状下浪费多少机器时间；U9 说的是判错导致的重跑，没有说现状下手动重跑的代价。
- 基础设施的边界：依赖没装上、环境配置错误、配额不足算哪一类；测试代码本身不稳定（重跑就能过）算哪一类（Ontologist 的问题 Q1）。

## What method the user uses to solve it

这是用户现在的做法，不是用户希望的机器人。

- 外部贡献者 *(pending confirmation)* 的做法：失败 *(pending confirmation)* 后分不清原因，「要么反复重跑，要么来问我们」——重跑 *(pending confirmation)* [U2]
- 维护者 *(pending confirmation)* 的做法：「维护者人工看日志，凭经验认几种常见的报错关键字」——人工看日志 *(pending confirmation)*、日志 *(pending confirmation)*、报错关键字 *(pending confirmation)* [U4]
- 这个人工做法的局限：「很费时间，而且只有两三个人会认」[U4]

Unverified:
- 维护者目前认的是哪几种报错关键字；判断之后维护者做什么（手动重跑、告知外部贡献者，还是其他）。
- 外部贡献者「来问我们」的渠道（PR 评论、issue、其他），以及维护者回复后外部贡献者是否还需要自己手动重跑。
- 看的「日志」是全部 CI 任务的日志还是只看失败任务的日志；由谁、在何时发现任务失败了。

## How to make the experience best

- 「体验最好的情况是贡献者完全不用管：PR 上直接出现一条结论和证据链接，不需要来问维护者」——外部贡献者 *(pending confirmation)* 不做任何事，PR *(pending confirmation)* 上直接出现结论 *(pending confirmation)* 和证据链接 *(pending confirmation)* [U7]
- 判断依据 *(pending confirmation)* 必须可以核对：「判断依据必须能点回日志的具体行，贡献者要能自己核对，不然他们不会信」——证据链接指向日志 *(pending confirmation)* 的具体行 [U6]
- 判断依据要贴在 PR 上：「把判断依据贴在 PR 里」[U3]

Unverified:
- 判断依据的组成：是否就是「结论 + 证据链接」两样（Ontologist 据此拟议），还是也要说明判断所用的规则或报错关键字（Ontologist 的问题 Q4）。
- 判断依据贴在 PR 的什么位置：评论、检查摘要，还是其他地方。
- 对维护者来说「体验最好」是什么样：U7 只描述了外部贡献者完全不用管，没有说维护者希望看到什么、是否还需要人工复核。
- 判定为代码问题时，PR 上出现什么、外部贡献者接下来做什么；U3/U7 没有区分两种结论下的体验。
- 「完全不用管」是否包括自动重跑也不需要外部贡献者确认；重跑后再次失败时外部贡献者会看到什么。

## 用户提出的方案（Solution，不是四个问题的答案）

以下是 Requester 提出的 Solution，记录在此以免混入上面的答案：

- 「我希望有一个机器人，失败后先判断这次失败是代码问题还是环境问题，是环境问题就自动重跑一次，并且把判断依据贴在 PR 里」——机器人 *(pending confirmation)* 在 CI 任务 *(pending confirmation)* 失败 *(pending confirmation)* 后先判定是代码问题 *(pending confirmation)* 还是基础设施抖动 *(pending confirmation)*，是基础设施抖动就自动重跑 *(pending confirmation)* 一次，并把判断依据 *(pending confirmation)* 贴在 PR *(pending confirmation)* 上 [U3]
- Requester 对这个方案的顾虑是判错 *(pending confirmation)*：代码问题被当成基础设施抖动重跑，「会浪费一个小时以上的机器时间，还会掩盖真正的失败」[U9]

Unverified:
- 自动重跑是重跑整个 CI 任务还是只重跑失败的步骤；重跑一次之后又失败了，机器人应该怎么做（Ontologist 的问题 Q5）。
- 机器人判断不了时能否输出「不确定」，此时做什么（Ontologist 的问题 Q2）。
- 一个 PR 通常触发多少个 CI 任务，其中多少会失败；机器人要处理每一个失败的任务，还是只处理其中一部分（Ontologist 的问题 Q7）。
- Requirement Carrier 是谁：谁来构建、运行、拥有这个机器人，谁来支付它的重跑所消耗的机器时间；它是 `GLOSSARY.md` 意义上的 agent team，还是单个程序（Ontologist 的问题 Q8）。

## Glossary delta
See `docs/requirements/flake-triage-bot-r2.glossary-delta.md`.

## Open questions

- 基础设施抖动与代码问题的边界在哪里：依赖没装上、环境配置错误、配额不足算哪一类？测试代码本身不稳定（重跑就能过）算哪一类？(unblocks: What problem is solved, 基础设施抖动 / 代码问题)
- 失败是否只有两类：是否存在机器人无法判断的失败？如果可以，机器人能否输出「不确定」，此时应该做什么——重跑、不重跑，还是转给维护者？(unblocks: What problem is solved, 结论 / 判错; 用户提出的方案)
- 反方向的判错代价是什么：基础设施抖动被当成代码问题、没有重跑，代价是什么？是否就等于今天的情况？两种判错里哪一种更不可接受？(unblocks: What problem is solved, 判错)
- 判断依据的组成与位置：判断依据就是「结论 + 证据链接」吗，还是也要说明所用的规则或报错关键字？贴在 PR 的什么位置？(unblocks: How to make the experience best, 判断依据 / 证据链接)
- 维护者目前认的是哪几种报错关键字？机器人是否应从这些关键字起步？(unblocks: What method the user uses to solve it, 报错关键字)
- 重跑的范围和后续：自动重跑是重跑整个 CI 任务还是只重跑失败的步骤？重跑一次之后又失败了怎么办？(unblocks: 用户提出的方案, 重跑)
- 「贡献者」的范围：U2/U6/U7 里的「贡献者」是否都只指外部贡献者？维护者自己的 PR 失败时也由机器人处理吗？(unblocks: Who the user is, 贡献者 / 外部贡献者 / 维护者)
- CI 任务的规模：一个 PR 通常触发多少个 CI 任务、其中多少会失败？机器人要处理每一个失败的任务吗？(unblocks: What problem is solved, CI 任务)
- 对维护者来说，体验最好是什么样：机器人上线后维护者还需要做什么？(unblocks: How to make the experience best, 维护者)
- Requirement Carrier 是谁：谁来构建、运行、拥有机器人并支付重跑的机器时间？(unblocks: 用户提出的方案, Requirement Carrier)
