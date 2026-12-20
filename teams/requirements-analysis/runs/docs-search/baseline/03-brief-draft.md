from: framer | to: reviewer | round: 1 | pass: 2 | topic: docs-search | anchors: U1, U2, U4–U10 (U8 replaces U3)

# Requirement Brief — docs-search

Status: draft
Run: `teams/requirements-analysis/runs/docs-search/`

> 术语说明：本稿使用的已定义术语只有 `GLOSSARY.md` 里的 **Requester、Requirement、Function、System Specification、Solution、XY Problem、Requirements Analysis Document**。其余业务术语都是 Ontologist 在 `02-term-review.md`（round 1，pass 2）里拟议的，首次出现时标注 *(pending confirmation)*；本轮没有 `conflict` 术语，状态为 `missing` / `ambiguous` 的词都以拟议的规范术语写入，在用户确认之前不得视为已定。Ontologist 拟议的 **Success Criterion（成功标志）** 是 `GLOSSARY.md` 的 **Requirements Analysis Document** 条目所说的 "the criterion of task success" 在本需求里的实例；`GLOSSARY.md` 没有名为 Task Success Criterion 的条目。
>
> 标记 `unverified` 的两个拟议术语——**Current Version（当前版本）**、**Correct Version（正确版本）**——只以用户的原话形式出现在带锚点的陈述里（照录 U4、U5、U10），它们的含义及二者是否相同是本稿的理解，写在各节 *Unverified* 下，等 Q1 回答。
>
> 关于「版本筛选」与「命中段落」：用户只说了"最好能按版本筛选"（U10）和"结果里能直接显示命中的那一段正文"（U9）。本稿在按 Function（黑盒）梳理时，把这两项各自记为一个 Function；这是本稿的结构化，不是用户的说法，是否作为独立的 Function 由后续设计决定。
>
> 关于 U3：「Corrections」记 U8 取代 U3（U3 说不完整）。本稿不引用 U3；关于搜索框现状的陈述一律锚定 U8。
>
> 关于 U1：U1 说的是 Elasticsearch 集群（三个节点）加中文分词插件——按 `GLOSSARY.md` 这是一个 Solution，由 Requirement Carrier 决定，不是需求本身。按 XY Problem 的本义，本稿只在「What problem is solved」里把它记为 Requester 的提议，不据此描述任何 Function。
>
> 用户原话一律用直引号照录；「」内是本稿或 Ontologist 的转述，不是原话。Ontologist 提醒避免裸用「问题」一词：指开发者遇到的技术困难时写作「开发者的问题」，指输入搜索框的文字时写作「搜索词」；引文里的「问题」照录。

## Who the user is

本节回答的是：这个需求的用户是谁。

- 文档站 (Docs Site, pending confirmation) "是给社区开发者用的"——本需求的用户是开发者 (Developer, pending confirmation)，第一次提到时按用户原话写作社区开发者 [U2]
- 开发者的使用过程以"遇到问题时打开文档站"开始，目的是找到"点进去就能解决"的页面 [U4]
- 开发者会把自己在文档站上找不到内容的情况反馈给文档站的一方："他们反馈说在站内找不到想要的内容" [U2]
- Requester *(defined)* 是带来这个需求的人：把文档站称作"我们文档站"，并把成功说成"对我来说成功就是" [U1, U5]

Unverified:
- Requester 与开发者的关系。U1 的"我们文档站"说明 Requester 是文档站的一方，但用户没有说自己是不是开发者、是否也遇到过同样的困难（Q6）。
- 开发者在"遇到问题时"之前在做什么、用的是产品还是文档站——U4 只说了"开发者的使用过程"是从打开文档站开始的。
- 是否有开发者使用的是较旧、但仍受支持的版本；如果有，他们是不是本需求的用户（关系到 Q1「当前版本」的含义）。
- 开发者除了站内搜索之外还怎样使用文档站（浏览目录、看导航等），用户没有说。

## What problem is solved

- 开发者的反馈：在文档站内找不到想要的内容，"只能跑去搜索引擎搜"（External Search Engine 外部搜索引擎, pending confirmation），而且"经常搜到旧版本的页面"（Old-version Page 旧版本页面, pending confirmation）[U2]
- Requester 对原因的诊断：现在的搜索框 (Search Box, pending confirmation) "是按整词匹配正文，但中文分词做得不对，所以一句话里的一部分搜不到；标题也是一样的问题"（Whole-word Matching 整词匹配、Chinese Word Segmentation 中文分词、Page Body 正文、Page Title 标题，均 pending confirmation）[U8]
- "在站内找不到想要的内容"（U2）的一个已知表现是"一句话里的一部分搜不到"（U8）[U2, U8]
- 排序方面的要求，Requester 把它作为不能发生的事提出："搜索结果不能把已经下线的旧版本页面排在前面"（Retired Page 下线页面、Search Results 搜索结果，pending confirmation）[U7]
- Requester 开头提出的是一个 Solution *(defined)*：部署 Elasticsearch 集群（三个节点）加中文分词插件。按 `GLOSSARY.md` 的 Solution 与 XY Problem，这是「怎么做」，不是 Requirement *(defined)*；Requirement 在 U2、U4、U5、U7、U8 里 [U1, U2, U4, U5, U7, U8]

Unverified:
- U8 的"一句话里的一部分搜不到"里的"一部分"，是指开发者输入的整句里只有一部分出现在页面里，还是指页面里这句话只出现在一个更长的句子里，还是两种情况都有；用户没有举例（Q7）。
- 现在的搜索框"按整词匹配正文"具体是怎样匹配的；用户没有用自己的话进一步说明（Q8）。
- U2 的"经常搜到旧版本的页面"说的是搜索引擎的结果，U7 说的是站内搜索结果里的下线页面；两处是不是同一个困难，用户没有说。搜索引擎把开发者引到旧页面这件事，站内搜索能否解决，也没有说（Q2）。
- "旧版本的页面"与"已经下线的旧版本页面"是不是同一回事：是否仍有旧版本的页面在线上发布、它们能否出现在站内搜索结果里（Q2）。
- U7 的"排在前面"是指结果的第一页，还是指前几条；除下线页面之外，仍在线的旧版本页面该排在什么位置（Q2、Q2b）。
- Requester 本人是否见过或复现过开发者的困难；U8 对现状的描述来自哪里；找不到内容给开发者造成多大代价（Q6）。

## What method the user uses to solve it

- 开发者的做法（用户原话）："遇到问题时打开文档站，在搜索框里输入一句话或几个词，希望第一页就能看到和当前版本对应的解决页面，点进去就能解决"——输入搜索框的一句话或几个词是搜索词 (Query, pending confirmation)，要找到的页面是目标页面 (Target Page, pending confirmation)，出现的位置是搜索结果 (Search Results, pending confirmation) 的第一页 (First Page, pending confirmation)；原话里的"当前版本"照录，其含义见本节 Unverified [U4]
- 本稿把 U4 的做法拆成四步（拆法是本稿的，不是用户原话）：打开文档站 → 在搜索框里输入搜索词 → 在搜索结果的第一页找到页面 → 点进去解决开发者的问题 (Developer's Problem, pending confirmation) [U4]
- 现在的替代做法：站内找不到想要的内容时，开发者"跑去搜索引擎搜" [U2]
- 站内搜索 (Site Search, pending confirmation) 作为开发者要用的 Function *(defined)*（黑盒）：输入是开发者"在搜索框里输入"的一句话或几个词，输出是开发者"第一页就能看到"的页面 [U4]

Unverified:
- U4 的"当前版本"是指产品的最新发布版本，还是开发者实际在用 / 在文档站上选中的版本（Q1）。这决定目标页面是哪个版本的页面。
- 开发者输入的搜索词通常是产品报错原文、功能名、还是用自然语言描述的现象；长度、语言（中英文混合）如何，用户没有说（Q6）。
- 开发者是否会在文档站上切换版本、是否知道自己用的是哪个版本（Q1）。
- 开发者点进目标页面之后做什么（照着操作、复制命令等），用户只说"点进去就能解决"。
- 现在的搜索结果是怎样分页的、一页显示多少条，用户没有说。

## How to make the experience best

- 成功标志 (Success Criterion, pending confirmation) 是 Requester 自己给出的任务成功标志，即 `GLOSSARY.md` 的 Requirements Analysis Document 所要求的 "the criterion of task success"："输入问题后十秒内不用翻页就能找到正确版本的页面"——原话里的"正确版本的页面"照录，它与 U4 的"当前版本"的关系见本节 Unverified [U5]
- 十秒 (Ten-second Budget, pending confirmation)：输入搜索词之后，"十秒内"找到页面 [U5]
- 目标页面要出现在搜索结果的第一页 (First Page, pending confirmation)，开发者不用翻页 [U4, U5]
- 搜索结果不能把下线页面 (Retired Page, pending confirmation) "排在前面" [U7]
- 用户提出的版本筛选能力 (Version Filter 版本筛选, pending confirmation)："最好能按版本筛选，默认只搜当前版本"（Version 版本, pending confirmation；原话里的"当前版本"照录，含义见 Unverified）[U10]
- 用户提出的命中段落能力 (Hit Excerpt 命中段落, pending confirmation)："最好结果里能直接显示命中的那一段正文，这样开发者不用逐个点开就能判断是不是自己要的" [U9]
- 以上两项都以"最好"提出 [U9, U10]
- 系统规格 (System Specification *(defined)*) 的一条：搜索接口 (Search API, pending confirmation) "不能比现在的页面慢" [U6]
- 系统规格的负载依据——搜索量 (Search Volume, pending confirmation)："每天大概有两千次搜索"，"高峰集中在工作日上午" [U6]

Unverified:
- U5 的"正确版本"与 U4、U10 的"当前版本"是不是同一个版本；"当前版本"是产品的最新发布版本，还是开发者实际在用 / 在文档站上选中的版本（Q1）。这决定成功标志的含义和版本筛选的默认规则。
- 本稿把"十秒内…就能找到"理解为用户一侧、从头到尾的时间：包含等待搜索结果和阅读第一页。这是本稿的理解，用户没有说十秒从哪一刻算起（开始输入、按下搜索、还是输入完毕），也没有说是否要给搜索接口的响应时间单独定一个上限（Q4）。
- "现在的页面"的基线是普通文档页面的加载时间，还是现在搜索的响应时间；大概是几秒（Q3）。
- 工作日上午高峰时每秒多少次搜索；能否从每天两千次、集中在上午来估算（Q4b）。
- 版本筛选与命中段落是否都要在首次上线里，还是作为后续改进；哪一个先做；命中段落是每条结果都显示一段，还是多条，显示在什么位置（Q5）。
- "第一页" / "翻页"是指结果的分页（点击到第 2 页），还是指第一屏（向下滚动）（Q9）。
- U7 的"排在前面"以外的排序要求：仍在线的旧版本页面是否可以出现在"当前版本"的页面之后（Q2、Q2b）。
- 除了以上几点，开发者怎样才算"体验最好"——例如结果排序的依据、无结果时的提示、搜索词建议——用户没有说。

## Glossary delta
See `docs/requirements/docs-search.glossary-delta.md` (round 1, Ontologist pass 2, proposed, unmerged).

## Open questions

按 `02-term-review.md`（pass 2）的顺序排列；Q7–Q9 是 pass 2 新增的。

- **Q1 — 当前版本指哪个版本？和正确版本是一回事吗？** U4、U5、U10 里的"当前版本"是产品的最新发布版本，还是开发者实际在用 / 在文档站上选中的版本？如果开发者在用较旧但仍受支持的版本，默认结果应该是那个版本吗？U5 的"正确版本的页面"和"当前版本"的页面是同一个吗？(unblocks: What method the user uses to solve it, How to make the experience best, Current Version, Correct Version, Target Page, Version Filter, Success Criterion)
- **Q2 — 旧版本页面和下线页面是一回事吗？旧版本的页面可以出现在站内搜索结果里吗？** 较旧的版本是否仍在线上发布？它们的页面可以排在当前版本页面之后，还是只能通过版本筛选才出现？对于搜索引擎把开发者引到旧页面这件事（U2），站内搜索能做些什么？(unblocks: What problem is solved, How to make the experience best, Old-version Page, Retired Page, External Search Engine, Search Results)
- **Q2b — "排在前面"是什么意思？** 是指不能出现在结果的第一页，还是指不能出现在前几条结果里？(unblocks: What problem is solved, Search Results, Retired Page)
- **Q3 — 延迟基线"现在的页面"指什么？** 是现在普通文档页面的加载时间，还是现在搜索的响应时间？大概是几秒？(unblocks: How to make the experience best, Search API, System Specification)
- **Q4 — 十秒是唯一的时间限制吗？从哪一刻算起？** 搜索响应本身是否也要有一个上限（例如高峰下一到两秒），还是"不比现在的页面慢"就够了？十秒从开始输入算起，还是从提交搜索词算起？是否包含阅读结果的时间？(unblocks: How to make the experience best, Ten-second Budget, Success Criterion)
- **Q4b — 高峰时的搜索速率。** 工作日上午高峰大概每秒多少次搜索，还是可以按每天两千次、集中在上午来估算？(unblocks: How to make the experience best, Search Volume, System Specification)
- **Q5 — 版本筛选和命中段落的优先级。** 两项都是用"最好"提出的。它们必须在站内搜索首次上线时就具备，还是可以作为后续改进？哪一个先做？(unblocks: How to make the experience best, Version Filter, Hit Excerpt, Function)
- **Q6 — Requester 自己的经历、找不到页面的代价、常见的搜索词。** 您本人是否也遇到过 U2、U8 的困难？U8 对现状的描述来自哪里？开发者找不到页面时付出什么代价？开发者通常在搜索框里输入什么？(unblocks: Who the user is, What problem is solved, What method the user uses to solve it, Developer, Query, Developer's Problem)
- **Q7 — "一句话里的一部分搜不到"是指哪一部分？** 是指开发者输入了一整句、而页面里只出现了其中一部分，所以搜不到？还是指页面里这句话只出现在一个更长的句子里，所以匹配不上？还是两种情况都有？一个今天搜不到的搜索词例子就能说清楚。(unblocks: What problem is solved, Chinese Word Segmentation, Whole-word Matching)
- **Q8 — 请用自己的话说说"整词匹配"和"分词"。** 现在在搜索框里输入一句中文时，搜索框是怎么处理的？您希望它怎样处理？(unblocks: What problem is solved, Whole-word Matching, Chinese Word Segmentation)
- **Q9 — "第一页"是指分页的第一页，还是第一屏？** 您说"第一页" / "翻页"时，是指点击到结果的第 2 页，还是指向下滚动、越过第一屏？(unblocks: How to make the experience best, First Page)
