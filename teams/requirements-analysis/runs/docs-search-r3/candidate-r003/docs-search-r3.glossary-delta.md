from: framer | to: reviewer | round: 1 | topic: docs-search-r3 | anchors: U1–U15 (U8 replaces U3)

# Glossary delta — docs-search-r3

Status: **proposed (pending confirmation)** — round 1. 本文件里的任何条目都还没有并入 `GLOSSARY.md`；每一条只有在用户确认之后才成为术语表条目。
Source: `teams/requirements-analysis/runs/docs-search-r3/02-term-review.md`（Ontologist, round 1）
Brief: `teams/requirements-analysis/runs/docs-search-r3/03-brief-draft.md`

说明：
- `GLOSSARY.md` 里没有任何文档站领域的术语，所以下面每一条都是新的、**提议的**；Ontologist 本轮没有发现任何 `conflict` 术语。各条目后括号内是 Ontologist 给出的状态。
- 用户在话语里自己给出含义的词：**当前版本** [U11]、**排在前面**（"结果的前五条"）[U12]、**第一页**（"结果的第一屏"）[U14]；含义不必另行确认，术语名仍是提议名。
- **下线** 的定义是 *(unverified)*：没有一句话说它附在整个版本上还是单个页面上（Q6）。在用户确认之前不得当作已定。
- **版本** 的"对应产品的一次发布"、**最新发布版本** 的"就是最新的一次发布"是 *(unverified)*（Q4、Q5）。
- 不收录：U1 的 Elasticsearch 集群 / 三个节点 / 中文分词插件是 Solution（技术手段），不是业务术语，只出现在简报开头话语的引文和标注里。U8 对现状的描述（整词匹配、中文分词做得不对）是问题描述，不是被要求的行为。U6 的"搜索接口"是 Solution 一侧的词，只用来锚定简报 System specification 里的响应时间陈述（Q3）。
- 更正：U3 已被 U8 取代。没有任何条目以 U3 为锚点。

## User

**开发者 (Developer)** *(pending confirmation; ambiguous — 规范名；"社区开发者"指同一种人)*:
用产品做开发、阅读文档站的人；站内搜索的使用者。 [U2, U4, U9, U11]
_Avoid_: 社区开发者, 用户, 访客, 读者

## Shared

**文档站 (Docs Site)** *(pending confirmation; missing)*:
本需求所说的文档网站：开发者在上面阅读文档页面并进行搜索。 [U1, U2, U4, U11, U13]
_Avoid_: 文档网站, 站点, 网站

**站内搜索 (Site Search)** *(pending confirmation; missing)*:
文档站的一项功能：接收开发者输入的搜索词，返回文档页面。 [U2, U4, U6, U7, U9, U10, U12]
_Avoid_: 搜索功能, 站内搜索框（指功能时）, 搜索引擎（指站内搜索时）

**外部搜索引擎 (External Search Engine)** *(pending confirmation; ambiguous — 规范名，对应 U2 的"搜索引擎"）*:
文档站之外的搜索引擎；开发者在站内找不到想要的内容时转而去那里搜，可能因此搜到文档站的旧版本页面。 [U2]
_Avoid_: 搜索引擎（不加限定）, 谷歌, 百度

**搜索框 (Search Box)** *(pending confirmation; missing)*:
文档站上供开发者输入搜索词的输入框。 [U4, U8]
_Avoid_: 搜索栏, 搜索入口

**搜索词 (Search Terms)** *(pending confirmation; missing)*:
开发者在搜索框里输入的文字：一句话或几个词（U4），也就是需求提出人所说的"问题"（U5）。 [U4, U5]
_Avoid_: 关键词, query, 输入内容, 问题（指文字时）

**搜索结果 (Search Results)** *(pending confirmation; missing)*:
一次搜索返回的、排好顺序的文档页面列表，按屏显示。 [U7, U9, U12, U13, U14]
_Avoid_: 结果列表, 命中列表, 返回结果, 搜索页面

**文档页面 (Documentation Page)** *(pending confirmation; missing — 规范名；U13 的"普通的文档页面"）*:
文档站上的一个页面。打开一个普通的文档页面大约需要两秒，是搜索结果出来所需时间的参照。 [U13]
_Avoid_: 页面（不加限定）, 现在的页面, 普通页面, 文章, 文档, 网页

**旧版本页面 (Old-version Page)** *(pending confirmation; ambiguous — 规范名)*:
不属于当前版本的文档页面。能否出现在搜索结果里，取决于它是否已下线，以及开发者是否做了版本筛选。 [U2, U7, U12]
_Avoid_: 旧版本的页面, 旧版本文档, 过期页面, 老版本页面

**下线 (Retired)** *(pending confirmation; missing; unverified — 待 Q6)*:
文档站不再提供的版本或文档页面的状态。已下线的旧版本页面不得排在前面（U7）；没有下线的旧版本页面可以出现在当前版本页面之后（U12）。它附在整个版本上还是单个页面上，尚未确认。 [U7, U12]
_Avoid_: 已删除, 下架, 失效, 废弃

**版本 (Version)** *(pending confirmation; missing; unverified — 待 Q4)*:
文档所描述的产品的一个发布版本；每个文档页面属于其中一个版本。"对应产品的一次发布"这一点尚未确认。 [U2, U4, U10, U11, U12]
_Avoid_: 文档版本, 版本号, vXX

**当前版本 (Current Version)** *(pending confirmation; missing — 含义由用户在 U11 给出)*:
开发者在文档站上选中的版本；没有选的时候，是最新发布版本。 [U4, U10, U11, U12]
_Avoid_: 当前选中的版本, 默认版本, 本版本

**最新发布版本 (Latest Released Version)** *(pending confirmation; missing; unverified — 待 Q5)*:
开发者没有选中版本时作为当前版本的那个版本。它是否就是最新的一次发布，尚未确认。 [U11]
_Avoid_: 最新版本, 最新版, 最新发行版

**版本筛选 (Version Filter)** *(pending confirmation; missing)*:
开发者做出的一种选择：只在指定的版本里搜索。不做筛选时只搜当前版本；做了筛选后，没有下线的旧版本页面可以出现在当前版本页面之后。 [U10, U12, U15]
_Avoid_: 版本选择器, 切换版本, 版本过滤

**目标页面 (Target Page)** *(pending confirmation; ambiguous — 规范名；"解决页面"、"正确版本的页面"、"想要的内容"都指它）*:
解决开发者问题、并且属于当前版本的文档页面。 [U2, U4, U5, U14]
_Avoid_: 解决页面, 正确版本的页面, 想要的内容, 命中页面

**第一页 (First Page)** *(pending confirmation; ambiguous — 规范名；含义由用户在 U14 给出)*:
搜索结果的第一屏，不需要翻页就能看到。 [U4, U5, U14]
_Avoid_: 第一屏, 首页, 首屏, 第一页结果

**排在前面 (Rank Ahead)** *(pending confirmation; missing — 含义由用户在 U12 给出)*:
位于第一页搜索结果的前五条之内。 [U7, U12]
_Avoid_: 靠前, 置顶, 排名高, 优先展示

**命中段落 (Matched Passage)** *(pending confirmation; missing)*:
正文中与搜索词匹配的那一段，直接显示在搜索结果里，让开发者不用逐个点开就能判断是不是自己要的。 [U9, U15]
_Avoid_: 摘要, snippet, 片段, 高亮内容
