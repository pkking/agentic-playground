from: framer | to: reviewer | round: 1 | topic: docs-search | anchors: U1–U15 (U3 replaced by U8; U3 is not cited)

# Requirement Brief — docs-search

Status: draft
Run: `teams/requirements-analysis/runs/docs-search/`

> 术语说明：本稿只使用 `GLOSSARY.md` 里已 `defined` 的术语——**Solution**、**Function**、**Requester**、**Requirement**、**System Specification**、**XY Problem**——以及 Ontologist 拟议、标记为 *(pending confirmation)* 的术语。拟议术语在每节首次出现时标注；在用户确认之前不得视为已定。本轮没有 `conflict` 术语，但有两个 `ambiguous` 术语（**站内搜索 / Site Search**、**版本筛选 / Version Filter**）和一个测量点待定的术语（**搜索响应时间 / Search Response Time**）：本稿按 Ontologist 的规范名使用并标注，凡用户原话有歧义的地方只在 `Unverified` 里列出，不写成答案。
>
> 关于 U1：用户第一句话说的「部署一套 Elasticsearch 集群，最好是三个节点，加中文分词插件」是 Requester 提出的 **Solution**（按 `GLOSSARY.md` 本义），不是用户的方法，也不是需求本身。按 XY Problem 的提醒，本稿不把 U1 写成任何一节的答案；它只说明「中文分词」是用户自己认定的问题方向 [U1, U8]。
>
> 关于 U3 / U8：U8 明确说「U3 说不完整」并取代了 U3，本稿一律引用 U8，不引用 U3。
>
> 用户原话一律用直引号照录；「」内是本稿或 Ontologist 的转述，不是原话。

## Who the user is

- 用户是社区开发者 (Community Developer, pending confirmation)：文档站 (Docs Site, pending confirmation)「是给社区开发者用的」[U2]
- 开发者用文档站解决遇到的问题：「遇到问题时打开文档站」，找到页面后「点进去就能解决」[U4]
- 开发者会在文档站上选版本 (Version, pending confirmation)；选中的就是当前版本 (Current Version, pending confirmation)，没选的时候默认是最新发布版本 (Latest Released Version, pending confirmation) [U11]
- 开发者会向文档站的负责方反馈站内搜索 (Site Search, pending confirmation) 的问题——U2 的「他们反馈说」[U2]

Unverified:
- 所有开发者是否都用同一个文档站，还是内部文档 / 贡献者文档在另一个站点上；用户没有说（Ontologist 的问题）。
- 说话者（U1 里的「我们文档站」）是文档站的维护方，是否就是本需求的 Requester (defined)；用户没有说明自己的角色。
- 开发者除了社区开发者之外是否还有其他类别（例如贡献者、内部员工）；用户只提到「社区开发者」。

## What problem is solved

- 开发者在文档站上「找不到想要的内容」，只能跑去搜索引擎 (External Search Engine, pending confirmation) 搜，而且「经常搜到旧版本的页面」——旧版本 (Old Version, pending confirmation) [U2]
- 现在的站内搜索是按整词匹配 (Whole-word Match, pending confirmation) 正文 (Body, pending confirmation)，但中文分词 (Chinese Word Segmentation, pending confirmation)「做得不对」，所以「一句话里的一部分搜不到」[U8]
- 标题 (Title, pending confirmation) 的匹配也有同样的问题 [U8]
- 用户因此提出要加中文分词插件——这是用户对问题方向的判断，具体插件属于 Solution [U1]

Unverified:
- 具体哪些查询没有命中（「一句话里的一部分搜不到」的两三个真实例子），用户没有给出；Ontologist 指出这些例子是验收测试的锚点。
- 「找不到想要的内容」里，有多少是分词造成的、多少是排序造成的（结果在后面几页）；用户把两者都说了（U2、U8），但没有分开。

## What method the user uses to solve it

- 开发者的使用过程是：「遇到问题时打开文档站，在搜索框里输入一句话或几个词」——这就是搜索输入 (Query, pending confirmation) [U4]
- 开发者「希望第一页就能看到和当前版本对应的解决页面」——即第一屏 (First Screen, pending confirmation) 上的目标页面 (Target Page, pending confirmation) [U4]
- 看到目标页面后，「点进去就能解决」——问题是在文档页面 (Doc Page, pending confirmation) 里解决的，不是在搜索结果里解决的 [U4]
- 开发者通过在文档站上选版本来限定自己看的文档；没选时看最新发布版本 [U11]

Unverified:
- 开发者在站内搜索失败后是否总是去搜索引擎，还是也会用别的办法（例如直接问人、看源码）；用户只说了搜索引擎这一种。
- 开发者的搜索输入通常是一句话还是几个词；U4 两种都说了，没有说哪种更常见。

## How to make the experience best

任务成功判据 (Task Success Criterion, pending confirmation)：
- 「输入问题后十秒内不用翻页就能找到正确版本的页面」——十秒 (Ten-second Search-to-target Time, pending confirmation) 内、不翻页、在第一屏上看到当前版本的目标页面 [U5]
- 十秒「是从提交搜索到在第一页看到目标页面，不含点进去阅读」；「第一页就是结果的第一屏」[U14]

结果的排序：
- 「搜索结果不能把已经下线的旧版本页面排在前面」——下线 (Withdrawn Version, pending confirmation, unverified)、排在前面 (Top Five, pending confirmation) [U7]
- 「排在前面指结果的前五条」[U12]
- 「旧版本的页面只要没有下线就可以出现，但要在当前版本的页面后面」[U12]

速度（System Specification, defined）：
- 「搜索接口不能比现在的页面慢」；普通的文档页面「打开大概两秒；搜索结果出来不能比它慢」——普通文档页面加载时间 (Ordinary Doc Page Load Time, pending confirmation)、搜索响应时间 (Search Response Time, pending confirmation, ambiguous) [U6, U13]
- 文档站「每天大概有两千次搜索，高峰集中在工作日上午」——每日搜索量 (Daily Search Volume, pending confirmation)；上述速度要求是用户在此负载背景下提出的 [U6]

可选改进 (Optional Improvement, pending confirmation)——用户用「最好」引出的两项：
- 命中段落 (Hit Excerpt, pending confirmation)：「结果里能直接显示命中的那一段正文，这样开发者不用逐个点开就能判断是不是自己要的」[U9]
- 版本筛选 (Version Filter, pending confirmation, ambiguous)：「最好能按版本筛选，默认只搜当前版本」[U10]
- 两项之中「命中段落更重要，版本筛选可以放到后面」[U15]

Unverified:
- 版本筛选的默认行为。U10 说「默认只搜当前版本」（其他版本不出现），U12 说「旧版本的页面只要没有下线就可以出现，但要在当前版本的页面后面」（其他版本出现在后面）。两句不一致，在用户确认之前本稿不取其一。
- 已下线版本的页面是否可以出现在结果里。U7 只说不能「排在前面」，U12 只说「只要没有下线就可以出现」；两者合起来暗示下线版本的页面完全不出现，但用户没有明说。因此 Withdrawn Version 的定义标 `unverified`。
- 「旧版本」相对于什么。U12 的「旧版本」是相对于当前版本说的；如果开发者选了一个较旧的版本，比它新的版本的页面算不算「旧版本」、是排在后面还是隐藏，用户没有说。
- 两秒的限制量的是哪一个时间点。U6 说的是「搜索接口」，U13 说的是「搜索结果出来」；Ontologist 拟以「结果在开发者屏幕上出现」为准（搜索响应时间），待确认。
- 工作日上午高峰的每分钟 / 每秒搜索量，用户没有说。
- 命中段落是否要把命中的词高亮，还是只显示那一段正文即可；用户没有说。
- 如果两项可选改进只能先上线一项，是否就是命中段落；U15 说它「更重要」，但没有说只能上线一项的情形。
- 十秒、两秒这两个数字是否需要在高峰时段也成立；U6 把负载和速度放在同一句里说，但没有明说两者挂钩。

## Glossary delta
See `docs/requirements/docs-search.glossary-delta.md`.

## Open questions
- 开发者没有改版本筛选时，站内搜索默认只返回当前版本的页面（U10），还是也返回其他未下线版本的页面、排在当前版本页面之后（U12）？ (unblocks: How to make the experience best, What method the user uses to solve it; Version Filter)
- 已经下线的版本的页面，是完全不出现在搜索结果里，还是只是不排在前五条？ (unblocks: How to make the experience best; Withdrawn Version, Top Five)
- 如果开发者选了一个较旧的版本，比它新的版本的页面算「旧版本」吗——是排在后面，还是隐藏？ (unblocks: How to make the experience best; Old Version, Current Version)
- 「不能比现在的页面慢」的两秒，是指结果在开发者屏幕上出现的时间，还是后端搜索接口返回的时间？ (unblocks: How to make the experience best; Search Response Time)
- 工作日上午高峰时，每分钟或每秒大概有多少次搜索（如果知道）？ (unblocks: How to make the experience best; Daily Search Volume)
- 十秒和两秒的要求，是否要在上午高峰时也成立？ (unblocks: How to make the experience best; Task Success Criterion, Search Response Time)
- 能否给出两三个真实的、没能搜到「一句话里的一部分」的查询，用作验收例子？ (unblocks: What problem is solved; Chinese Word Segmentation)
- 如果规模更小的部署也能满足十秒和两秒的目标，三个节点的 Elasticsearch 集群是否仍然是必须的，还是只是一个可选的 Solution？ (unblocks: What method the user uses to solve it; Solution)
- 命中段落需要把命中的词高亮吗，还是只显示那一段正文就够？ (unblocks: How to make the experience best; Hit Excerpt)
- 如果命中段落和版本筛选只能先上线一项，是命中段落吗？ (unblocks: How to make the experience best; Optional Improvement)
- 所有开发者都用同一个文档站吗，还是内部 / 贡献者文档在另一个站点上？ (unblocks: Who the user is; Community Developer, Docs Site)
