from: ontologist | to: framer, interviewer | round: 1 | pass: 2

## Term review

Glossary checked: `GLOSSARY.md` (agent-team improvement + requirements-analysis meta terms). None of the user's domain terms appear there, so there are no `conflict` entries; every domain term is either `missing` or `ambiguous`. The only glossary concept that applies is **Solution**: U1 (Elasticsearch cluster, three nodes, Chinese-analysis plugin) is a Solution, not a Requirement — flagged for the framer as an XY Problem risk, not redefined here.

Categories: `user` · `problem` · `method` · `experience` · `shared`

| term | anchors | status | category | proposed definition | question for user |
|---|---|---|---|---|---|
| 文档站 | U1 U2 U4 U11 | missing | shared | The product documentation site the user's team publishes, read by community developers, with one page set per version. | — |
| 社区开发者 / 开发者 | U2 U4 U11 | ambiguous | user | Canonical: **社区开发者**. The external developer who reads the documentation site to solve a problem with the product; "开发者" in U4/U11 is the same person, not a member of the user's team. | — |
| 文档页面 / 普通的文档页面 / 现在的页面 | U13 | missing | shared | A single page of the documentation site as it is today (not a search result). Used only as the latency reference: about two seconds to open. | — |
| 目标页面 / 正确版本的页面 / 解决页面 / 想要的内容 | U2 U4 U5 | ambiguous | shared | Canonical: **目标页面**. The documentation page, in the current version, whose content resolves the problem the developer searched for. "解决页面", "正确版本的页面" and "想要的内容" all denote this one thing. | — |
| 站内搜索 / 搜索功能 / 搜索接口 | U2 U6 U9 | ambiguous | method | Canonical: **站内搜索**. The search function inside the documentation site: the developer types text in the search box and gets a ranked list of documentation pages. "搜索接口" (U6) is the backend call behind it; U13/U14 make clear the latency constraint is on the results appearing, so the constraint belongs to 站内搜索 as a whole, not only to the interface. | Q1 |
| 搜索框 | U3 U4 U8 | missing | method | The text input on the documentation site where the developer enters a query (a sentence or a few words). | — |
| 标题 | U3 U8 | missing | problem | The title field of a documentation page; one of the two fields the search box matches against. | — |
| 正文 | U3 U8 U9 | missing | problem | The body text of a documentation page; the second field the search box matches against, and the field from which a hit excerpt is taken. | — |
| 整词匹配 | U8 | missing | problem | The current matching mode: a query matches only when a whole word in the title or body equals it, so a query that is part of a longer word (or part of a Chinese sentence) finds nothing. | — |
| 中文分词 | U1 U8 | missing | problem | Splitting Chinese text into words so that queries can be matched against parts of a sentence. The user states the current site does this incorrectly, which is the cause of missed hits in both title and body. | — |
| 中文分词插件 | U1 | missing | method | An add-on for the search engine that performs 中文分词. Named by the user as part of the Solution. | — |
| Elasticsearch 集群 | U1 | missing | method | The search engine the user proposes to deploy (preferred: three nodes). A Solution named by the Requester; not a requirement. | Q5 |
| 版本 | U2 U4 U7 U10 U11 U12 | missing | shared | A published release of the product that has its own set of documentation pages; the documentation site lets the developer select one. | — |
| 当前版本 | U4 U10 U11 U12 | missing | experience | The version the developer has currently selected on the documentation site; when nothing is selected, the latest released version. | — |
| 最新发布版本 | U11 | missing | shared | The most recently published version; the default for 当前版本 when the developer has not selected one. | — |
| 旧版本 | U2 U7 U12 | missing | shared | Any version other than 当前版本. Pages of an old version may be either 下线 or still online. | — |
| 下线 | U7 U12 | missing | shared | Status of an old version whose pages are no longer published/maintained on the documentation site. Pages of a 下线 version must not rank ahead of current-version pages (U7) and are excluded after version filtering (U12). | Q2 |
| 版本筛选 | U10 U12 U15 | ambiguous | experience | Restricting search results to versions other than, or in addition to, 当前版本. Not yet clear whether this is the same control as the version selector that defines 当前版本 (U11) or a separate filter on the results page. | Q3 |
| 排在前面 / 前五条 | U7 U12 | ambiguous | experience | Canonical: **前五条**. The first five results of the search result list; "排在前面" (U7) means exactly this (U12). | — |
| 第一页 / 第一屏 | U5 U14 | ambiguous | experience | Canonical: **第一页**. The first screen of search results, visible without scrolling or paging; "第一页" and "第一屏" are the same thing (U14). | — |
| 命中段落 | U9 U15 | ambiguous | experience | Canonical: **命中段落**. The excerpt of a page's 正文 that matched the query, shown directly in the result list so the developer can judge relevance without opening the page. "命中的那一段正文" (U9) is the same thing. Higher priority than 版本筛选 (U15). | — |
| 结果出来时间 | U6 U13 U14 | missing | experience | _Name unverified_ — the user says "搜索结果出来". The time from submitting the search to the results being visible in the first page. Must not be slower than opening a normal documentation page (about two seconds, U13). | Q4 |
| 找到目标页面时间 | U5 U14 | missing | experience | _Name unverified_ — the user says "十秒内…找到". The time from submitting the search to the developer seeing the 目标页面 on the 第一页, excluding clicking into and reading it. Must be at most ten seconds. | Q4 |

Notes for the framer:
- U1 is a Solution (Elasticsearch, three nodes, plugin). U2, U3/U8, U4 carry the Requirement; keep U1 out of the Requirement/Function and route it to the Solution section.
- U8 replaces U3: the problem is not "body is not matched" but "body is matched by whole word with incorrect Chinese segmentation".
- Two distinct time constraints exist (≈2 s for results to appear, ≤10 s to find the target page). Do not merge them.

## Glossary delta

### user

**社区开发者**:
The external developer who reads the documentation site to solve a problem with the product. Not a member of the team that maintains the site.
_Avoid_: 开发者 (when the reader is meant), 用户

### problem

**标题**:
The title field of a documentation page, one of the two fields the 站内搜索 matches against.

**正文**:
The body text of a documentation page, the second field the 站内搜索 matches against and the source of a 命中段落.

**整词匹配**:
The current matching mode of the 站内搜索: a query matches only when it equals a whole word in the 标题 or 正文, so a query that is part of a longer word or sentence finds nothing.
_Avoid_: 全词匹配

**中文分词**:
Splitting Chinese text into words so that a query can match a part of a sentence. The user states the documentation site currently does this incorrectly, causing missed hits in 标题 and 正文.

### method

**文档站**:
The documentation site the team publishes for 社区开发者, with one page set per 版本.
_Avoid_: 文档网站, 官网

**文档页面**:
A single page of the 文档站 as it is today, not a search result. Reference for latency: about two seconds to open.

**站内搜索**:
The search function inside the 文档站: the 社区开发者 types a query into the 搜索框 and receives a ranked list of documentation pages.
_Avoid_: 搜索功能, 搜索接口 (when the whole function is meant)

**搜索框**:
The text input on the 文档站 where the 社区开发者 enters a query (a sentence or a few words).
_Avoid_: 搜索栏

**中文分词插件**:
An add-on to the search engine that performs 中文分词. Part of the Solution proposed in U1.

**Elasticsearch 集群**:
The search engine proposed by the Requester in U1 (preferred: three nodes). A Solution; the Requirement does not depend on it.
_Avoid_: ES, 搜索引擎 (when this specific product is meant)

### shared

**版本**:
A published release of the product that has its own set of documentation pages; the 文档站 lets the 社区开发者 select one.
_Avoid_: 文档版本, 产品版本 (when not needed to disambiguate)

**当前版本**:
The 版本 the 社区开发者 has selected on the 文档站; when none is selected, the 最新发布版本.
_Avoid_: 当前文档版本, 选中的版本

**最新发布版本**:
The most recently published 版本; the default for 当前版本.
_Avoid_: 最新版本

**旧版本**:
Any 版本 other than 当前版本. Its pages are either 下线 or still online.
_Avoid_: 老版本, 历史版本

**下线**:
Status of a 旧版本 whose pages are no longer published on the 文档站. Pages of a 下线 版本 must not appear in the 前五条, and are excluded once 版本筛选 is applied.
_Avoid_: 下架, 废弃版本, deprecated

**目标页面**:
The 文档页面, in the 当前版本, whose content resolves the problem the 社区开发者 searched for.
_Avoid_: 解决页面, 正确版本的页面, 想要的内容

### experience

**第一页**:
The first screen of 站内搜索 results, visible without scrolling or paging.
_Avoid_: 第一屏, 首屏

**前五条**:
The first five entries of the 站内搜索 result list.
_Avoid_: 排在前面, 前几条, top 5

**命中段落**:
The excerpt of a 文档页面's 正文 that matched the query, shown in the result list so the 社区开发者 can judge relevance without opening the page. Higher priority than 版本筛选 (U15).
_Avoid_: 命中的那一段正文, 摘要, snippet

**版本筛选**:
Restricting 站内搜索 results to selected 版本s other than 当前版本. Unverified: whether this is the same control as the 版本 selector or a separate filter on the results page (Q3).
_Avoid_: 按版本筛选 (as a noun), 版本过滤

**结果出来时间** (unverified name):
The time from submitting a 站内搜索 to the results being visible on the 第一页. Must not exceed the time to open a normal 文档页面 (about two seconds).
_Avoid_: 搜索延迟, 接口耗时 (when the user-visible time is meant)

**找到目标页面时间** (unverified name):
The time from submitting a 站内搜索 to the 社区开发者 seeing the 目标页面 on the 第一页, excluding clicking into and reading it. At most ten seconds.
_Avoid_: 搜索耗时

## Questions for the user

- Q1 (站内搜索, U6 vs U13/U14): U6 says the "搜索接口" must not be slower than a page; U13/U14 say the "结果出来" must not be slower. Is the constraint on the user-visible results (recommended, matches U13), or literally on the backend interface response time?
- Q2 (下线, U7 vs U12): Should pages of a 下线 version be excluded from results entirely, or may they still appear — just never in the 前五条? U7 only forbids them being ranked ahead; U12 implies they disappear after 版本筛选.
- Q3 (版本筛选 / 当前版本, U10 U11 U12): Is "按版本筛选" the same control as the version selector that defines 当前版本, or a separate filter on the results page? If separate, after filtering to an 旧版本, is 当前版本 still the site-selected version (so those old-version pages rank behind, per U12)?
- Q4 (结果出来时间 / 找到目标页面时间, U5 U13 U14): Two time limits are stated — about two seconds for results to appear and ten seconds to find the 目标页面. Are both required, with two seconds the limit for results appearing and ten seconds the overall limit for spotting the target on the 第一页?
- Q5 (Elasticsearch 集群, U1): Is Elasticsearch fixed as the Solution, or is the Requirement "Chinese-segmented search over title and body with version awareness" and the engine open? This decides whether U1 goes into the System Specification or stays a Solution for the Requirement Carrier.
