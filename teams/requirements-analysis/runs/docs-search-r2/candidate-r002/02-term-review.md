from: ontologist | to: framer, interviewer | round: 1 | pass: 1 | topic: docs-search-r2

## Term review

Glossary check: `GLOSSARY.md` contains only agent-team and requirements-analysis vocabulary. None of the docs-search domain terms are present, so every domain term below is `missing` unless the user uses it in two ways (`ambiguous`). The analysis vocabulary (Requester, Solution, Requirement, Function, System Specification) is `defined` and applies.

| term | anchors | status | proposed definition | question for user |
|---|---|---|---|---|
| 文档站 (Docs Site) | U1, U2, U4, U11 | missing | The documentation web site the team publishes, read by developers, with a search box and version selection. _unverified_: nothing says how versions are selected or whether old versions are served from the same site. | — |
| 开发者 / 社区开发者 (Developer) | U2, U4, U11 | missing | The reader of the Docs Site: a community developer who hits a problem and searches the site for the page that solves it. "社区开发者" (U2) and "开发者" (U4, U11) are treated as the same role. | Are 社区开发者 and 开发者 the same audience, or are there internal developers too? |
| 站内搜索 (Site Search) | U2, U3, U8 | missing | The search function of the Docs Site: the developer types words or a sentence into the Search Box and gets a ranked list of pages. | — |
| 搜索引擎 (External Search Engine) | U2 | missing | A search engine outside the Docs Site (e.g. a web search engine) that developers fall back to when Site Search fails, often landing on old-version pages. | — |
| 搜索框 (Search Box) | U3, U4, U8 | missing | The text input on the Docs Site where the developer enters the search query. | — |
| 查询 (Query) | U4 | missing | What the developer types into the Search Box: a sentence or a few words describing the problem. | — |
| 标题 (Title) | U3, U8 | missing | The heading of a documentation page. Matched by Site Search. | — |
| 正文 (Body) | U3, U8 | missing | The text content of a documentation page below the title. Matched by Site Search (whole-word today). | — |
| 整词匹配 (Whole-word Match) | U8 | missing | The current matching mode: a query must equal a complete word in the Title or Body; a part of a sentence does not match. | — |
| 中文分词 (Chinese Word Segmentation) | U1, U8 | missing | Splitting Chinese text (query, Title, Body) into words so that a phrase inside a sentence can be matched. Today it is done incorrectly. | — |
| 文档页面 (Page) | U2, U4, U7, U13 | missing | A single documentation page on the Docs Site; "普通的文档页面" opens in about two seconds (U13). Distinguished from 结果首屏 (first screen of results). | — |
| 版本 (Version) | U2, U4, U5, U7, U10, U11, U12 | missing | A released version of the documented product; every Page belongs to one Version. | — |
| 当前版本 (Current Version) | U4, U10, U11, U12 | missing | The Version the developer has selected on the Docs Site; when none is selected, the Latest Released Version (U11). | — |
| 最新发布版本 (Latest Released Version) | U11 | missing | The most recently released Version; the default Current Version. | — |
| 旧版本 (Old Version) | U2, U7, U12 | missing | Any Version other than the Current Version. Its pages may appear in results only if not Offline, and only after Current Version pages (U12). | — |
| 下线 (Offline) | U7, U12 | missing | A Version whose pages are no longer published on the Docs Site. Such pages must not appear in results. _unverified_: the user never says what Offline means in practice. | What exactly does 下线 mean: page removed from the site, hidden from navigation but URL still reachable, or still online but marked deprecated? |
| 目标页面 / 解决页面 (Target Page) | U4, U5 | ambiguous | The Page that actually solves the developer's problem, for the Current Version. Canonical: 目标页面 (U5); 解决页面 (U4) is the same thing. | — |
| 搜索结果 (Search Results) | U7, U9, U13 | missing | The ranked list of Pages returned for a Query. | — |
| 排在前面 / 前五条 (Top Results) | U7, U12 | ambiguous | The first five entries of the Search Results. Canonical: 前五条; 排在前面 (U7) is defined by U12 as the same thing. | — |
| 第一页 / 结果的第一屏 (First Screen) | U5, U14 | ambiguous | The first screenful of Search Results, with no scrolling or paging. Canonical: 结果首屏; 第一页 and 第一屏 are the same thing (U14). | — |
| 命中段落 (Hit Excerpt) | U9 | missing | The paragraph of the Body that matched the Query, shown directly in the Search Results so the developer can judge relevance without opening the Page. Higher priority than Version Filter (U15). | — |
| 版本筛选 (Version Filter) | U10 | missing | Restricting Search Results to one Version, by default the Current Version only. Lower priority than Hit Excerpt (U15). | — |
| 搜索接口 (Search API) | U6 | missing | The back-end call that produces Search Results; must not be slower than today's pages (U6, U13: about two seconds). _unverified_: whether the two-second budget applies to the API call alone or to the results appearing on screen. | Is the ~2 s limit for the Search API response or for the results appearing on screen? |
| 搜索量 (Search Volume) | U6 | missing | Number of searches per day on the Docs Site, about 2,000, peaking on weekday mornings. | — |
| 任务成功 (Task Success) | U5, U14 | missing | The developer sees the Target Page for the Current Version on the First Screen within ten seconds of submitting the Query, without paging; clicking through and reading are not counted. | — |
| Elasticsearch 集群 / 中文分词插件 | U1 | defined (glossary: Solution) | A Solution the Requester proposes, not part of the Requirement. Note for framer: U1 is a Solution-first statement (glossary: XY Problem); the Requirement appears in U2–U5. | — |

## Glossary delta

**Docs Site**:
The documentation web site the team publishes, read by developers, with a search box and version selection.
_Avoid_: documentation site, docs portal

**Developer**:
The reader of the Docs Site: a community developer who hits a problem and searches the site for the Target Page.
_Avoid_: 社区开发者 (as a separate role), user (when the reader is meant)

**Site Search**:
The search function of the Docs Site: the developer types a Query into the Search Box and gets Search Results.
_Avoid_: 站内检索, search functionality

**External Search Engine**:
A search engine outside the Docs Site that developers fall back to when Site Search fails.
_Avoid_: 搜索引擎 (when the site's own search is meant)

**Search Box**:
The text input on the Docs Site where the developer enters the Query.
_Avoid_: 搜索栏, search field

**Query**:
What the developer types into the Search Box: a sentence or a few words describing the problem.
_Avoid_: 关键词, search text, 搜索词

**Title**:
The heading of a documentation Page; matched by Site Search.
_Avoid_: heading, page name

**Body**:
The text content of a documentation Page below the Title; matched by Site Search.
_Avoid_: content, 文章内容

**Whole-word Match**:
The current matching mode: a Query must equal a complete word in the Title or Body; a part of a sentence does not match.
_Avoid_: exact match, full-word match

**Chinese Word Segmentation**:
Splitting Chinese text (Query, Title, Body) into words so that a phrase inside a sentence can be matched.
_Avoid_: 分词 (alone), tokenizer, Chinese analyzer

**Page**:
A single documentation page on the Docs Site, belonging to one Version.
_Avoid_: 文档 (when a page is meant), article

**Version**:
A released version of the documented product; every Page belongs to one Version.
_Avoid_: 文档版本, release

**Current Version**:
The Version the developer has selected on the Docs Site; when none is selected, the Latest Released Version.
_Avoid_: 所选版本, selected version

**Latest Released Version**:
The most recently released Version; the default Current Version.
_Avoid_: newest version, default version

**Old Version**:
Any Version other than the Current Version.
_Avoid_: 历史版本, previous version

**Offline**:
A Version whose pages are no longer published on the Docs Site; such pages must not appear in Search Results. _unverified_
_Avoid_: deprecated, removed, retired

**Target Page**:
The Page that actually solves the developer's problem, for the Current Version.
_Avoid_: 解决页面, correct page, right page

**Search Results**:
The ranked list of Pages returned for a Query.
_Avoid_: 结果列表, hits

**Top Results**:
The first five entries of the Search Results.
_Avoid_: 排在前面, top 5, first results

**First Screen**:
The first screenful of Search Results, with no scrolling or paging.
_Avoid_: 第一页, 第一屏, first page

**Hit Excerpt**:
The paragraph of the Body that matched the Query, shown in the Search Results so the developer can judge relevance without opening the Page.
_Avoid_: 命中片段, snippet, highlight, 摘要

**Version Filter**:
Restricting Search Results to one Version, by default the Current Version only.
_Avoid_: 按版本过滤, version selector

**Search API**:
The back-end call that produces Search Results.
_Avoid_: 搜索服务, search endpoint

**Task Success**:
The developer sees the Target Page for the Current Version on the First Screen within ten seconds of submitting the Query, without paging; clicking through and reading are not counted.
_Avoid_: 成功标准, acceptance criteria, success metric

## Questions for the user

1. U10 says "默认只搜当前版本", but U12 says pages of Old Versions that are not Offline may appear after Current Version pages. Which is it: does the default search return only Current Version pages, or Current Version pages first and then Old Version pages?
2. U7 says Offline Old Version pages must not be "排在前面", while U12 implies Offline pages do not appear at all. Should Offline pages ever appear in results? And what does 下线 mean in practice (page removed, hidden from navigation, or marked deprecated)?
3. Is the ~2 s limit (U6, U13) for the Search API response or for the results appearing on screen?
4. Are 社区开发者 (U2) and 开发者 (U4, U11) the same audience, or do internal developers also use the Docs Site?
5. How does a developer "选中" a Version on the Docs Site (U11)? Is the selection per visit, per session, or persisted?
6. U1 proposes an Elasticsearch cluster with a Chinese segmentation plugin. Is that a fixed decision, or is it open whether the Requirement (U5) can be met another way?
