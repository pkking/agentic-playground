from: framer | to: reviewer | round: 1 | topic: docs-search | anchors: U1–U15

# Glossary delta — docs-search

Status: **proposed (pending confirmation)** — round 1. 本文件里的任何条目都还没有并入 `GLOSSARY.md`；每一条只有在用户确认之后才成为术语表条目。
Source: `teams/requirements-analysis/runs/docs-search/02-term-review.md`（Ontologist, round 1）
Brief: `teams/requirements-analysis/runs/docs-search/03-brief-draft.md`

说明：
- `GLOSSARY.md`（agent-team / requirements-analysis 词汇）里没有任何文档站领域的术语，所以下面每一条都是新的、**提议的**；Ontologist 本轮没有发现任何 `conflict`。
- 用户在话语里自己给出含义的词：**当前版本** [U11]、**前五条**（"排在前面"）[U12]、**第一页** [U14]；它们的定义不需要另行确认，名字仍是提议名。
- 其余条目的定义是 Ontologist 根据话语提出的，待用户确认。各条目后面括号里是 Ontologist 的状态。
- 不收录：U1 的 Elasticsearch 集群 / 三个节点 / 中文分词插件，以及 U8 对今天匹配方式及其原因的描述，都是 Solution（今天的技术手段或提议的技术手段），不是本需求的业务术语；它们只出现在简报开头话语的引用和标注里。U6 的"搜索接口"同样是对技术手段的称呼，只用来锚定 System specification 里的响应时间陈述。
- 更正：U3 已被 U8 取代。没有任何条目以 U3 为锚点。
- 锚点是 `teams/requirements-analysis/runs/docs-search/01-interview-notes.md` 里的话语编号。

## 使用文档站的人

**开发者 (Developer)** *(pending confirmation; ambiguous — 规范名，"社区开发者"是同一种人)*:
遇到问题时打开文档站、查找内容来解决问题的人。"社区"只说明这个人在团队之外。本需求里所说的"用户"都指开发者。 [U2, U4, U11]
_Avoid_: 社区开发者, 用户, User

**文档站 (Docs Site)** *(pending confirmation; missing)*:
发布出去、供开发者查阅内容的文档网站。它是本次要改动的东西，搜索功能是其中的一部分。 [U1, U2, U4, U11, U13]
_Avoid_: 站点, 官网, docs

## 文档站上的内容

**文档页面 (Doc Page)** *(pending confirmation; missing)*:
文档站上的一个页面。它有一个标题和一个正文，并且恰好属于一个版本。 [U2, U4, U5, U7, U12, U13]
_Avoid_: 文档, 文章, page, 页面（单独使用时）

**标题 / 正文 (Title / Body)** *(pending confirmation; missing)*:
文档页面的两段可搜索的文字。搜索要能在两段里都找到词 [U8]；命中段落是从正文里截出来的 [U9]。 [U8, U9]
_Avoid_: 内容, 文本, content

**普通文档页面 (Ordinary Doc Page)** *(pending confirmation; missing)*:
不是从搜索结果点开、而是直接打开的文档页面。今天打开一个这样的页面大概需要两秒；它是搜索响应速度的参照。 [U13]
_Avoid_: 现在的页面, 普通页面

**版本 (Version)** *(pending confirmation; missing)*:
文档的一个发布版次（例如 v1.x、v2.x）。每个文档页面都属于某一个版本。 [U2, U4, U7, U10, U11, U12]
_Avoid_: 文档版本, release

**当前版本 (Current Version)** *(pending confirmation; missing — 含义由用户在 U11 给出)*:
开发者在文档站上当前选中的版本；没有选的时候，就是最新发布版本。 [U4, U10, U11, U12]
_Avoid_: 选中版本, 正确版本, 正确的版本

**最新发布版本 (Latest Released Version)** *(pending confirmation; missing)*:
最近发布的那个版本。它是默认的当前版本。 [U11]
_Avoid_: 最新版本, 默认版本

**旧版本页面 (Old-Version Page)** *(pending confirmation; missing)*:
所属版本不是当前版本的文档页面。 [U2, U7, U12]
_Avoid_: 旧版本的页面, 旧文档, 过期页面

**下线 (Taken Offline)** *(pending confirmation; missing)*:
一个版本（以及它的文档页面）不再发布、不再支持的状态。已下线的旧版本页面不能排在搜索结果的前五条 [U7, U12]。已下线的页面是否还能出现在搜索结果里，用户没有说，待确认。 [U7, U12]
_Avoid_: 下架, 过期, deprecated

**目标页面 (Target Page)** *(pending confirmation; ambiguous — 规范名；"解决页面""正确版本的页面"指同一种页面)*:
真正能解决开发者查询背后那个问题的文档页面，并且属于开发者所需要的版本。 [U4, U5, U14]
_Avoid_: 解决页面, 正确版本的页面, 想要的页面, 想要的内容

**命中段落 (Hit Passage)** *(pending confirmation; missing)*:
文档页面正文里与查询相匹配的那一部分。它显示在搜索结果里，让开发者不用点开页面就能判断是不是自己要的。 [U9, U15]
_Avoid_: 摘要, snippet, 命中的正文, 高亮

## 搜索

**搜索功能 (Docs Search)** *(pending confirmation; missing — 规范名；"站内搜索"是同一件事的用户侧说法)*:
文档站的一项功能：接收开发者输入的查询，返回搜索结果，也就是一个排好序的文档页面列表。 [U2, U9]
_Avoid_: 站内搜索, 搜索（指这项功能时）, search box（指这项功能时）

**搜索框 (Search Box)** *(pending confirmation; missing)*:
文档站上开发者输入查询的地方。 [U4, U8]
_Avoid_: 搜索栏, 输入框

**搜索结果 (Search Results)** *(pending confirmation; missing)*:
一次查询返回的、排好序的文档页面列表，按屏 / 页显示。 [U7, U9, U12]
_Avoid_: 结果列表, 命中列表

**版本筛选 (Version Filter)** *(pending confirmation; missing)*:
搜索结果上的一个控件，开发者用它把搜索范围限制到默认版本以外的版本。默认关闭；关闭时只搜当前版本 [U10, U12]。筛选时能选一个版本还是多个版本，用户没有说，待确认。 [U10, U12, U15]
_Avoid_: 版本过滤, 切换版本

**第一页 (First Screen)** *(pending confirmation; missing — 含义由用户在 U14 给出；规范名取用户的"第一页"，按"第一屏"理解)*:
开发者提交查询后显示的第一屏搜索结果，不滚动、不翻页。 [U4, U5, U14]
_Avoid_: 第一屏（作为第二个名字）, 首页, 第一页结果

**前五条 (Top Five)** *(pending confirmation; missing — 含义由用户在 U12 给出；用户的说法是"排在前面"）*:
搜索结果里的头五条。"A 排在 B 前面"指：只要 A 类页面足够多，前五条就都是 A 类页面 [U12]。符合条件的当前版本页面不足五条时怎么办，用户没有说，待确认。 [U7, U12]
_Avoid_: 排在前面, 前几条, top results

## 任务成功标准

**任务成功标准 (Task Success Criterion)** *(pending confirmation; missing)*:
开发者提交查询后，十秒内在第一页看到目标页面，不用翻页；点进去之后的阅读时间不计入 [U5, U14]。十秒是对每一次查询还是对多数查询的要求，用户没有说，待确认。 [U5, U14]
_Avoid_: 成功, SLA, 十秒规则
