from: framer | to: reviewer | round: 1 | topic: docs-search | anchors: U1–U10 (U8 replaces U3; U3 is never cited)

# Requirement Brief — docs-search

Status: draft
Run: `teams/requirements-analysis/runs/docs-search/`

> 术语说明：本稿只把 `GLOSSARY.md` 已定义的 **Requester、Requirement、Function、System Specification、Solution、Requirement Carrier、XY Problem** 当作已定术语。业务术语全部来自 `02-term-review.md`（round 1，pass 2）的拟议定义，首次出现时标注 *(pending confirmation)*，用户确认前不得视为已定；本轮没有 `conflict` 状态的术语。Ontologist 标为 `unverified` 的五个拟议术语——**Current Version**、**Offline Version**、**Top of the Results**、**Ten Seconds**、**Current Page Response Time**——只在首次出现时带 *(pending confirmation)* 引入，其余地方一律照录用户原话（「当前版本」「已经下线的旧版本页面」「排在前面」「十秒内」「现在的页面」），不改写成已定术语。「正确版本」只出现在 U5 的引文里，不当术语使用。
>
> 开场白 U1 是一个 **Solution**。其中提到的技术手段只出现在下面的引用和标签里，正文不再出现；如何实现由 Requirement Carrier 决定（除非用户把它作为固定约束，见 Q6）。
>
> 用户原话用「」照录；「」之外是本稿或 Ontologist 的转述。

## Requirement — the user's scenario
谁在用、遇到了什么；用户的一连串动作和最终达成的结果。

- 这个需求的用户是**开发者（Developer）** *(pending confirmation)*——用文档站（**Docs Site**） *(pending confirmation)* 的「社区开发者」[U2, U4]。提出需求的一方是 Requester（「我们文档站」），并以「对我来说成功就是」给出了自己的成功标志 [U1, U5]。
- 文档站同时发布多个**版本（Version）** *(pending confirmation)* 的页面：开发者会「搜到旧版本的页面」，搜索结果里有「已经下线的旧版本页面」，并且用户希望「能按版本筛选」[U2, U7, U10]。
- 开发者遇到的问题（Requester 的转述）：在文档站「找不到想要的内容」，只能跑去站外的**搜索引擎（External Search Engine）** *(pending confirmation)* 搜，而且经常搜到**旧版本（Old Version）** *(pending confirmation)* 的页面 [U2]。
- 现状（Requester 的描述）：现在的**站内搜索（Site Search）** *(pending confirmation)* 按**整词匹配（Whole-word Match）** *(pending confirmation)* 匹配**正文（Page Body）**和**标题（Page Title）** *(pending confirmation)*，但**中文分词（Chinese Word Segmentation）** *(pending confirmation)* 做得不对，所以一句话里的一部分搜不到；标题也是同样的问题 [U8]。
- 开发者的动作序列：遇到问题时打开文档站 → 在**搜索框（Search Box）** *(pending confirmation)* 里输入**搜索词（Query）** *(pending confirmation)*（一句话或几个词）→ 希望在**搜索结果（Search Results）** *(pending confirmation)* 的**第一页（First Page）** *(pending confirmation)* 看到和「当前版本」（**Current Version**） *(pending confirmation)* 对应的**解决页面（Answer Page）** *(pending confirmation)* → 点进去 → 问题解决 [U4]。
- 结果：开发者点进解决页面后「就能解决」遇到的问题 [U4]。

### Unverified
- 「当前版本」指的是哪个版本（开发者正在使用的版本、文档站上选中的版本，还是最新发布的版本）；版本是产品还是文档的版本；没有选择版本时是否只搜该版本、能否切换到其他版本——用户没有说（Q1）。
- 「已经下线的旧版本页面」（**Offline Version**） *(pending confirmation)* 中「下线」的含义；是否存在未下线的旧版本、其页面能否「排在前面」——用户没有说（Q2）。
- U8 的「中文分词做得不对」是已确认的原因，还是 Requester 对现状的判断——用户没有说（Q6）。
- Requester 本人是否也是使用站内搜索的开发者；文档站的使用者是否只有社区开发者——用户没有说（Q8）。
- 开发者跑去站外搜索引擎、搜到旧版本页面这件事，是否在本需求要改变的范围内——用户没有说（Q7）。

### Opening utterance
- 「我们文档站需要部署一套 Elasticsearch 集群，最好是三个节点，加中文分词插件。」[U1] — read as: **Solution**。
- 它背后的 Requirement：开发者在文档站的站内搜索里找不到想要的内容，只能去站外搜，还经常搜到旧版本的页面 [U2]；现在的站内搜索按整词匹配正文和标题、中文分词做得不对，一句话里的一部分搜不到 [U8]；开发者希望输入一句话或几个词后，第一页就能看到和当前版本对应的解决页面，点进去就能解决 [U4]。按 `GLOSSARY.md`，这是 XY Problem 的情形（团队的标签，不是用户的话）。

### Experience once the problem is solved
- 「输入问题后十秒内不用翻页就能找到正确版本的页面」（**Ten Seconds**） *(pending confirmation)*——这是 Requester 说的「成功」[U5]。
- 第一页就能看到和「当前版本」对应的解决页面，点进去就能解决 [U4]。
- 搜索结果不会把「已经下线的旧版本页面」「排在前面」（**Top of the Results**） *(pending confirmation)* [U7]。
- 「最好」搜索结果里能直接显示**命中的那段正文（Hit Excerpt）** *(pending confirmation)*，这样开发者不用逐个点开就能判断是不是自己要的 [U9]。
- 「最好」能**按版本筛选（Version Filter）** *(pending confirmation)*，默认只搜「当前版本」[U10]。

### Unverified
- 「十秒」从什么时候算起（开始输入还是输入完毕）、到什么时候算止（在结果里看到页面，还是已经点进去）——用户没有说（Q4）。
- 「排在前面」是第一个位置、前几条还是整个第一页；「第一页」显示多少条结果——用户没有说（Q3）。
- U9、U10 的「最好」是否意味着这两项不是必须达到的——用户只说了「最好」，没有进一步说。

## Function — the system as a black box
本节的「系统」是文档站的**站内搜索（Site Search）** *(pending confirmation)*：用户说现在的「搜索框」就是指它（U8「现在的搜索框是按整词匹配正文」），它匹配页面的标题和正文 [U8]。

- 对于开发者在搜索框里输入的搜索词（一句话或几个词）[U4]，系统给出搜索结果，开发者要的、和「当前版本」对应的解决页面出现在第一页 [U4]；这样开发者能点进去解决遇到的问题 [U4]。
- 同一输出上的要求：给出的搜索结果不把「已经下线的旧版本页面」「排在前面」[U7]。
- 对于开发者输入的搜索词 [U4]，系统在搜索结果里直接显示命中的那段正文 [U9]；这样开发者不用逐个点开就能判断是不是自己要的 [U9]。（用户说的是「最好」[U9]。）
- 对于开发者按版本筛选时选定的版本——默认是「当前版本」[U10]，系统只给出该版本的搜索结果 [U10]；目的：U10 本身没有说，U4 中开发者希望在第一页看到和「当前版本」对应的解决页面 [U4]（本稿据此推测，待用户确认，Q1）。（用户说的是「最好」[U10]。）

### Unverified
- 版本筛选的目的——U10 没有说出目的，上面按 U4 推测（Q1）。
- 开发者能否选择「当前版本」以外的版本，还是只能搜「当前版本」——用户没有说（Q1）。
- 站内搜索要覆盖哪些页面内容——用户只说了标题和正文 [U8]，没有提到其他内容。

## System specification — non-functional, from the user's side
- 性能：**搜索接口（Search API）** *(pending confirmation)*「不能比现在的页面慢」（**Current Page Response Time**） *(pending confirmation)* [U6]。
- 负载：文档站每天大概有两千次搜索（**Daily Search Volume**） *(pending confirmation)* [U6]；高峰（**Peak**） *(pending confirmation)* 集中在工作日上午 [U6]。

### Unverified
- 「现在的页面」指今天的搜索结果页还是任意文档页面；它现在响应要多久——用户没有说（Q5）。
- 工作日上午高峰时每分钟的搜索次数——用户没有给（Q5）。
- 「十秒内」[U5] 是 Requester 的任务成功标志（见下节），用户没有把它作为对搜索接口的时间限制来说；是否要折算成系统层面的上限——用户没有说（Q4）。
- 安全、可用性、搜索结果与文档内容更新的时效、不同浏览器／设备上的表现——用户没有提到，需要与用户对齐。

## Criterion of task success
- Requester 的标志（**Task Success Criterion**） *(pending confirmation)*：「对我来说成功就是：输入问题后十秒内不用翻页就能找到正确版本的页面」[U5]。
- 对应的动作序列（U4）：在第一页**看到**和「当前版本」对应的解决页面 → **点进去** → 问题**解决** [U4]。

### Unverified
- 「十秒」的起止点（Q4）。
- U5 的「找到」是否就是 U4 的「看到 … 点进去 … 就能解决」，还是只指在结果里看到（Q4）。
- U2 的问题（开发者跑去站外搜索引擎、搜到旧版本页面）消失，是否也算 Requester 的成功标志——用户没有把它说成标志。

## Glossary delta
See `docs/requirements/docs-search.glossary-delta.md` (proposed; merged only after the user confirms).

## Open questions
- Q1. 「当前版本」（U4、U10）和「正确版本」（U5）指哪个版本：开发者正在使用的、文档站上选中的，还是最新发布的版本？版本是产品的版本还是文档的版本？开发者没有选择版本时是否只搜该版本，能否切换到其他版本？(unblocks: Requirement, Function, Criterion; Current Version, Version, Version Filter, Answer Page)
- Q2. 「已经下线的旧版本页面」（U7）中「下线」是什么意思：页面已从站点移除，还是仍在线但标为过时？是否存在未下线的旧版本，其页面能否排在前面？(unblocks: Requirement, Function, Experience; Offline Version, Old Version)
- Q3. 「排在前面」（U7）和「第一页」（U4、U5）是多少条：第一条、前几条，还是整个第一页？现在一页显示多少条结果？(unblocks: Experience, Function; Top of the Results, First Page)
- Q4. 「十秒内找到正确版本的页面」（U5）从何时算起、到何时算止？「找到」是否等同于 U4 的「第一页就能看到 … 点进去就能解决」？(unblocks: Criterion, Experience, System specification; Ten Seconds, Task Success Criterion)
- Q5. 「不能比现在的页面慢」（U6）中「现在的页面」是哪个页面，现在响应要多久？工作日上午高峰大约每分钟多少次搜索？(unblocks: System specification; Current Page Response Time, Search API, Peak)
- Q6. U1 的 Elasticsearch 集群、三个节点和中文分词插件，是 Requirement Carrier 必须遵守的固定决定，还是您看到的一种解决办法？「中文分词做得不对」（U8）是已确认的原因还是您的判断？(unblocks: Opening utterance 的标签, Requirement; Chinese Word Segmentation)
- Q7. U2 说开发者去搜索引擎、经常搜到旧版本页面：站外搜索引擎的行为是您想改变的，还是本需求只关乎文档站内的站内搜索？(unblocks: Requirement; External Search Engine)
- Q8. U2 说文档站是给「社区开发者」用的：所有访问者都是社区开发者，还是有其他类型的使用者（如内部团队成员、评估者）的搜索需求不同？您本人是否也是使用站内搜索的开发者？(unblocks: Requirement; Developer, Requester)
