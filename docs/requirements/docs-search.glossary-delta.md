# Glossary delta — docs-search

Status: proposed, pending user confirmation (round 1, Ontologist pass 2).
Source: `teams/requirements-analysis/runs/docs-search/02-term-review.md` (round 1).
First delta for this topic. None of these entries has been merged into `GLOSSARY.md`. The only `GLOSSARY.md` terms used as defined are **Requester**, **User** and **Solution**; they are not changed here. Every entry below is new to the glossary (`missing` or `ambiguous` in the Ontologist's table) and appears under its proposed canonical name; every entry waits for the user's confirmation. There are no `conflict` entries in this round.

Provenance notes:
- U3 was replaced by U8; no definition rests on U3. The problem is not "body is not matched" but "body is matched by whole word with incorrect Chinese segmentation".
- U1 (Elasticsearch cluster, three nodes, Chinese-analysis plugin) is the Requester's Solution, not a requirement. Its words are kept as entries (**Elasticsearch Cluster**, **Chinese Segmentation Plugin**) so the brief can name the Solution, and the Requirement does not depend on them (Ontologist Q5).
- U6 ("搜索接口") is read with U13/U14 as a constraint on **Site Search** as the user sees it, not on a backend interface alone (Ontologist Q1).
- Two time terms have unverified names (**Results Appear Time**, **Time To Find The Target Page**); they are marked `unverified name`. **Version Filter** is marked `unverified` for one part of its definition (Q3).
- Anchors are utterance numbers in `01-interview-notes.md`.

## Glossary delta

### user

**Community Developer (社区开发者)**:
The external developer who reads the documentation site to solve a problem with the product. Not a member of the team that maintains the site.
_Avoid_: 开发者 (when the reader is meant), 用户

### problem

**Title (标题)**:
The title field of a documentation page, one of the two fields the Site Search matches against. [U3→U8]
_Avoid_: 文档标题, 页面标题 (when the field is meant)

**Body (正文)**:
The body text of a documentation page, the second field the Site Search matches against and the source of a Hit Excerpt.
_Avoid_: 内容, 文本, 正文内容

**Whole-word Match (整词匹配)**:
The current matching mode of the Site Search: a query matches only when it equals a whole word in the Title or Body, so a query that is part of a longer word or sentence finds nothing.
_Avoid_: 全词匹配

**Chinese Word Segmentation (中文分词)**:
Splitting Chinese text into words so that a query can match a part of a sentence. The user states the documentation site currently does this incorrectly, causing missed hits in Title and Body.
_Avoid_: 中文分析, 分词 (when the segmentation of Chinese is meant)

### method

**Docs Site (文档站)**:
The documentation site the team publishes for Community Developers, with one page set per Version.
_Avoid_: 文档网站, 官网

**Docs Page (文档页面)**:
A single page of the Docs Site as it is today, not a search result. Reference for latency: about two seconds to open.
_Avoid_: 现在的页面, 普通页面 (when the latency reference is meant)

**Site Search (站内搜索)**:
The search function inside the Docs Site: the Community Developer types a query into the Search Box and receives a ranked list of documentation pages. "搜索接口" (U6) is the backend call behind it; the latency constraint in U6/U13/U14 belongs to Site Search as the user sees it, not only to the interface (Q1).
_Avoid_: 搜索功能, 搜索接口 (when the whole function is meant)

**Search Box (搜索框)**:
The text input on the Docs Site where the Community Developer enters a query (a sentence or a few words).
_Avoid_: 搜索栏, 搜索输入框

**Chinese Segmentation Plugin (中文分词插件)**:
An add-on to the search engine that performs Chinese Word Segmentation. Part of the Solution proposed in U1.
_Avoid_: 分词器 (when the plugin is meant)

**Elasticsearch Cluster (Elasticsearch 集群)**:
The search engine proposed by the Requester in U1 (preferred: three nodes). A Solution; the Requirement does not depend on it (Q5).
_Avoid_: ES, 搜索引擎 (when this specific product is meant)

### shared

**Version (版本)**:
A published release of the product that has its own set of documentation pages; the Docs Site lets the Community Developer select one.
_Avoid_: 文档版本, 产品版本 (when not needed to disambiguate)

**Current Version (当前版本)**:
The Version the Community Developer has selected on the Docs Site; when none is selected, the Latest Released Version.
_Avoid_: 当前文档版本, 选中的版本

**Latest Released Version (最新发布版本)**:
The most recently published Version; the default for Current Version.
_Avoid_: 最新版本

**Old Version (旧版本)**:
Any Version other than Current Version. Its pages are either Retired or still online.
_Avoid_: 老版本, 历史版本

**Retired (下线)**:
Status of an Old Version whose pages are no longer published on the Docs Site. Pages of a Retired Version must not appear in the Top Five (U7), and are excluded once Version Filter is applied (U12). Whether they may appear at all without Version Filter is unverified (Q2).
_Avoid_: 下架, 废弃版本, deprecated

**Target Page (目标页面)**:
The Docs Page, in the Current Version, whose content resolves the problem the Community Developer searched for.
_Avoid_: 解决页面, 正确版本的页面, 想要的内容

### experience

**First Page (第一页)**:
The first screen of Site Search results, visible without scrolling or paging.
_Avoid_: 第一屏, 首屏

**Top Five (前五条)**:
The first five entries of the Site Search result list. "排在前面" (U7) means exactly this (U12).
_Avoid_: 排在前面, 前几条, top 5

**Hit Excerpt (命中段落)**:
The excerpt of a Docs Page's Body that matched the query, shown in the result list so the Community Developer can judge relevance without opening the page. Higher priority than Version Filter (U15).
_Avoid_: 命中的那一段正文, 摘要, snippet

**Version Filter (版本筛选)**:
Restricting Site Search results to selected Versions other than Current Version. `unverified`: whether this is the same control as the Version selector that defines Current Version (U11) or a separate filter on the results page (Q3).
_Avoid_: 按版本筛选 (as a noun), 版本过滤

**Results Appear Time (结果出现时间)** `unverified name`:
The time from submitting a Site Search to the results being visible on the First Page. Must not exceed the time to open a normal Docs Page (about two seconds).
_Avoid_: 搜索延迟, 接口耗时 (when the user-visible time is meant)

**Time To Find The Target Page (找到目标页面时间)** `unverified name`:
The time from submitting a Site Search to the Community Developer seeing the Target Page on the First Page, excluding clicking into and reading it. At most ten seconds.
_Avoid_: 搜索耗时

## Questions carried to the brief

- Q1 (Site Search, U6 vs U13/U14): is the latency constraint on the user-visible results or on the backend interface?
- Q2 (Retired, U7 vs U12): are Retired pages excluded entirely, or only kept out of the Top Five?
- Q3 (Version Filter / Current Version, U10 U11 U12): same control as the Version selector, or a separate filter?
- Q4 (Results Appear Time / Time To Find The Target Page, U5 U13 U14): are both time limits required, and are these the right names?
- Q5 (Elasticsearch Cluster, U1): is Elasticsearch fixed as the Solution, or is the engine open?
