from: framer | to: reviewer | round: 1 | topic: docs-search-r4 | anchors: U1–U15 (U8 replaces U3)

# Glossary delta — docs-search-r4

Status: **proposed (pending confirmation)** — round 1. 本文件里的任何条目都还没有并入 `GLOSSARY.md`；每一条只有在用户确认之后才成为术语表条目。
Source: `teams/requirements-analysis/runs/docs-search-r4/02-term-review.md`（Ontologist, round 1, pass 2）
Brief: `teams/requirements-analysis/runs/docs-search-r4/03-brief-draft.md`

说明：
- `GLOSSARY.md`（agent-team / requirements-analysis 词汇）里没有任何文档站领域的术语，所以下面每一条都是新的、**提议的**；Ontologist 本轮没有发现任何 `conflict` 术语。各条目后括号内是 Ontologist 给出的状态。
- 用户在话语里自己给出含义的词：**当前版本** [U11]、**排在前面**（"结果的前五条"）[U12]、**第一页**（"结果的第一屏"）[U14]；含义不必另行确认，术语名仍是提议名。
- 定义带 *(unverified)* 的条目：**标题 / 正文**（被要求的行为本身）、**版本**（是否对应产品发布）、**最新发布版本**（是否就是最新一次发布）、**下线**（作用于整个版本还是单个页面）、**目标页面**（筛选到旧版本时能否是旧版本页面）。在用户确认之前，这些部分不得当作已定。
- 不收录：U1 的 Elasticsearch 集群 / 三个节点 / 中文分词插件是 Solution（技术手段），不是业务术语，只出现在简报开头话语的引文和标注里。U8 的"整词匹配""中文分词"是对现状及其原因的描述，同样不入表。U6 的"搜索接口"是对技术手段的称呼，只用来锚定简报 System specification 里的响应时间陈述（Q3）。
- 更正：U3 已被 U8 取代。没有任何条目以 U3 为锚点。
- 锚点是 `teams/requirements-analysis/runs/docs-search-r4/01-interview-notes.md` 里的话语编号；Q 编号见简报的 Open questions。

## User

**开发者 (Developer)** *(pending confirmation; ambiguous — 规范名，"社区开发者"是同一种人)*:
用产品做开发、使用文档站的人；搜索的使用者。 [U2, U4, U9, U11]
_Avoid_: 社区开发者, 用户, 访客, 读者
_Open_ (Q1): 社区开发者是搜索的唯一使用者吗？

## Problem

**文档站 (Docs Site)** *(pending confirmation; missing)*:
本需求所说的文档网站：开发者在上面阅读文档页面并进行搜索。 [U1, U2, U4, U11, U13]
_Avoid_: 文档网站, 站点, 网站

**外部搜索引擎 (External Search Engine)** *(pending confirmation; ambiguous — 规范名，对应 U2 的"搜索引擎")*:
文档站之外的搜索引擎；开发者在站内找不到想要的内容时转而去那里搜，可能因此搜到旧版本页面。U1 里的 Elasticsearch 也被称为"搜索引擎"，但那是技术手段（Solution），不是本条目。 [U2]
_Avoid_: 搜索引擎（不加限定）, 谷歌, 百度
_Open_ (Q2): 它是需要胜过的对手，还是只是问题的证据？

**旧版本页面 (Old-version Page)** *(pending confirmation; missing)*:
所属版本不是当前版本的文档页面。能否出现在搜索结果里，取决于它是否已下线，以及开发者是否做了版本筛选。 [U2, U7, U12]
_Avoid_: 旧版本的页面, 旧版本文档, 过期页面, 老版本页面

**下线 (Retired)** *(pending confirmation; missing — 作用范围 unverified)*:
文档站不再提供。已下线的旧版本页面不得排在前面 [U7]；没有下线的旧版本页面在开发者做了版本筛选之后可以出现在当前版本页面之后 [U12]。"下线"作用于整个版本还是单个页面，*(unverified)*。 [U7, U12]
_Avoid_: 已删除, 下架, 失效, 废弃
_Open_ (Q8): 整个版本还是单个页面？当前版本的页面会不会下线？

## Method

**搜索 (Search)** *(pending confirmation; ambiguous — 规范名，对应"搜索 / 搜索功能 / 搜索接口")*:
文档站对开发者输入的搜索词所做的事：返回文档页面。"搜索接口"（U6）听起来是技术词，但它被要求的行为（结果不比文档页面慢）是开发者一侧的，U13 证实了这一点。 [U6, U9, U10, U12, U14]
_Avoid_: 搜索功能, 搜索接口, 站内搜索框（指功能时）, 搜索引擎（指文档站自己的搜索时）
_Open_ (Q3): "搜索接口不能比现在的页面慢"是开发者看到结果的时间吗？

**搜索框 (Search Box)** *(pending confirmation; missing)*:
文档站上供开发者输入搜索词的输入处。 [U4, U8]
_Avoid_: 搜索栏, 搜索入口

**搜索词 (Search Text)** *(pending confirmation; ambiguous — 规范名，对应"一句话或几个词"以及被输入的"问题")*:
开发者在搜索框里输入的一句话或几个词。"问题"在 U4 里有两义：开发者遇到的麻烦和输入的文字；本表只把输入的文字叫搜索词。 [U4, U5]
_Avoid_: 问题（指输入的文字时）, 关键词, query, 输入内容
_Open_ (Q4): 可以这样命名吗？

**版本 (Version)** *(pending confirmation; missing — 是否对应产品发布 unverified)*:
文档所描述的产品的一个发布版本；每个文档页面属于其中一个版本。版本等于产品的一次发布这一点 *(unverified)*。 [U2, U4, U10, U11, U12]
_Avoid_: 文档版本, 版本号
_Open_ (Q6): 版本对应产品的一次发布吗？文档站已有版本选择器吗？

**当前版本 (Current Version)** *(pending confirmation; missing — 含义由用户在 U11 给出)*:
开发者在文档站上选中的版本；没有选的时候，是最新发布版本。 [U4, U5, U10, U11, U12]
_Avoid_: 选中的版本, 默认版本, 本版本

**最新发布版本 (Latest Released Version)** *(pending confirmation; missing — 是否就是最新一次发布 unverified)*:
开发者没有选择版本时充当当前版本的那个版本。它是否就是最新的一次发布，*(unverified)*。 [U11]
_Avoid_: 最新版本, 最新版
_Open_ (Q7): 预发布版本或 LTS 会被当作默认吗？

**版本筛选 (Version Filter)** *(pending confirmation; missing)*:
开发者为搜索特定版本而做的选择。没有做筛选时只搜索当前版本；做了筛选之后，没有下线的旧版本页面可以出现在当前版本页面之后。 [U10, U12, U15]
_Avoid_: 按版本筛选, 版本选择器, 切换版本, 版本过滤
_Open_ (Q9): 能同时选多个版本吗？只选旧版本时当前版本页面仍排在前面吗？

**排在前面 (Rank Ahead)** *(pending confirmation; missing — 含义由用户在 U12 给出)*:
位于搜索结果的前五条之内。 [U7, U12]
_Avoid_: 靠前, 置顶, 排名高, 优先展示
_Open_ (Q10): 当前版本页面不足五条时，旧版本页面能补进前五条吗？

**目标页面 (Target Page)** *(pending confirmation; ambiguous — 规范名，对应"目标页面 / 解决页面 / 正确版本的页面")*:
解决开发者的问题的文档页面，其版本与版本筛选相符——没有做筛选时就是当前版本。筛选到旧版本时目标页面可否是旧版本页面，*(unverified)*。 [U4, U5, U14]
_Avoid_: 解决页面, 正确版本的页面, 想要的内容, 命中页面
_Open_ (Q11): 三个说法是同一个页面吗？

## Experience

**第一页 (First Page)** *(pending confirmation; ambiguous — 规范名，对应"第一页 / 第一屏")*:
搜索结果的第一屏，不需要翻页就能看到。 [U4, U5, U14]
_Avoid_: 第一屏, 首页, 首屏, 第一页结果

**命中段落 (Matched Passage)** *(pending confirmation; missing)*:
正文里与搜索词相符的那一部分，显示在搜索结果里，使开发者不用打开页面就能判断它是不是自己要的。 [U9, U15]
_Avoid_: 命中的那一段正文, 摘要, snippet, 片段
_Open_ (Q13): 要高亮匹配到的词吗？一段多长？

**最好 (Nice-to-have)** *(pending confirmation; missing)*:
需求提出人想要、但排在必有的功能之后的功能。两项"最好"里，命中段落排在版本筛选之前。 [U9, U10, U15]
_Avoid_: 可选功能, 加分项, 低优先级

**成功 (Task Success)** *(pending confirmation; missing — 需求提出人的标准)*:
需求提出人对任务成功的标准：输入搜索词之后，从提交搜索起十秒内在第一页找到目标页面，不用翻页，不计点进去阅读的时间。 [U5, U14]
_Avoid_: 成功标准, 验收标准, 达成
_Open_ (Q12): 十秒是成功的标准、两秒是搜索自身的上限吗？

**文档页面 (Documentation Page)** *(pending confirmation; ambiguous — 规范名，对应"文档页面 / 现在的页面 / 普通的文档页面")*:
文档站上的一个页面。普通的文档页面打开大约需要两秒，是搜索结果出现速度的参照。单独说"页面"时可能指文档页面、目标页面或结果页，所以要说明是哪一种。 [U6, U13]
_Avoid_: 现在的页面, 普通的文档页面, 页面（不加限定）, 文章, 网页

**高峰 (Peak)** *(pending confirmation; missing)*:
文档站搜索负载最重的时间——工作日上午；全天大约两千次搜索。 [U6]
_Avoid_: 高峰期, 高峰时段, 忙时

## Shared

**标题 / 正文 (Title / Body)** *(pending confirmation; missing — 被要求的行为 unverified)*:
文档页面的两个部分，搜索要能在两者里匹配；一句话的一部分在两者里都应能被找到——这一行为本身 *(unverified)*，因为 U8 只说了今天做不到（Q5）。 [U8, U9]
_Avoid_: 文章标题, 内容, 正文内容
_Open_ (Q5): "一句话的一部分或几个词能在标题和正文里被搜到"就是要的行为吗，与实现方式无关？

## Not entered in the glossary
Elasticsearch 集群, 节点, 中文分词插件（U1 — Solution 的词汇，只出现在简报开头话语的引文里）；整词匹配, 中文分词（U8 — 对现状的描述）；搜索接口（U6 — 技术手段的称呼，只用于锚定简报 System specification 里的陈述）。
