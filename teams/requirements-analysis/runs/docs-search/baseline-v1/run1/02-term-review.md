from: ontologist | to: framer, interviewer | round: 1 | pass: 1

Input: `01-interview-notes.md` (U3 replaced by U8; U3 is cited only where U8 restates it). Glossary: `GLOSSARY.md` (agent-team vocabulary + Requirements-analysis section). None of the docs-search domain terms exist in the glossary yet; the only glossary terms the user touches are Solution, Function and the success-criterion concept.

## Term review

| term | category | anchors | status | proposed definition | question for user |
|---|---|---|---|---|---|
| 社区开发者 / 开发者 (Community Developer) | user | U2, U4, U11 | missing | The user of the docs site: a developer who uses the project's documentation to solve a problem, and who selects a version on the site. _Avoid_: 用户, 访客 | Do all developers search the same docs site, or do internal/contributor docs sit on a separate site? |
| 文档站 (Docs Site) | shared | U1, U2, U4, U11 | missing | The public documentation web site that serves versioned doc pages to community developers and hosts the site search. _Avoid_: 站内 (as a noun), 网站 | — |
| 站内搜索 / 搜索框 (Site Search) | shared | U2, U4, U8 | ambiguous | The Function of the docs site that takes the developer's text and returns matching doc pages. "搜索框" names only the input widget. Canonical: 站内搜索; _Avoid_: 搜索框 (when the function is meant), 搜索功能 | — |
| 搜索引擎 (External Search Engine) | problem | U2 | missing | A search engine outside the docs site (e.g. a web search engine) that developers fall back to when site search fails, which often leads to out-of-date pages. _Avoid_: 站外搜索, Google | — |
| 标题 (Title) | problem | U8 | missing | The title of a doc page. Must be matched with the same Chinese segmentation as the body. | — |
| 正文 (Body) | problem | U3, U8, U9 | missing | The main text of a doc page, excluding the title. U8: currently matched only as whole words, so a phrase inside a Chinese sentence is not found. | — |
| 整词匹配 (Whole-word Match) | problem | U8 | missing | The current matching mode: a query must equal a complete word; a substring of a Chinese sentence does not match. Describes the current behaviour only. | — |
| 中文分词 (Chinese Word Segmentation) | problem | U1, U8 | missing | Splitting Chinese text into words so that a query can match a part of a sentence. U8 says the current segmentation is wrong; U1 proposes a segmentation plugin as the Solution. | Which queries failed? Two or three real examples of "一句话里的一部分搜不到" would anchor the acceptance test. |
| 文档页面 / 页面 (Doc Page) | problem | U2, U4, U5, U12, U13 | missing | One page of documentation, belonging to exactly one version. U13: an ordinary doc page takes about two seconds to open. Canonical: 文档页面; _Avoid_: 页面 (alone), 现在的页面 | — |
| 目标页面 / 解决页面 (Target Page) | shared | U4, U5, U14 | missing | The doc page of the current version that solves the developer's problem; the page the developer would click. _Avoid_: 正确页面, 正确版本的页面 | — |
| 版本 (Version) | shared | U2, U4, U7, U10, U11, U12 | missing | A released version of the product that a doc page belongs to and that the developer can select on the docs site. | Is the version list the same as the product's release list, or are there doc-only versions (e.g. "dev", "next")? |
| 当前版本 (Current Version) | method | U4, U10, U11, U12 | missing | The version the developer has selected on the docs site; when nothing is selected, the latest released version (U11). | — |
| 最新发布版本 (Latest Released Version) | method | U11 | missing | The most recently released version; the default Current Version. | — |
| 旧版本 / 旧版本的页面 (Old Version) | problem | U2, U7, U12 | missing | Any version other than the Current Version, and the doc pages belonging to it. _Avoid_: 过期页面, 老版本 | If the developer selects an older version, are pages of the *newer* version also "旧版本" for that search, or should they be hidden? |
| 下线 (Offline / Withdrawn Version) | problem | U7, U12 | missing | A version that has been withdrawn from the docs site. Its pages must not appear in search results. `unverified`: U12 implies this, but U7 only says they must not be ranked in front. | Should pages of a withdrawn version appear at all, even at the bottom of the list — or never? |
| 搜索输入 / 一句话或几个词 (Query) | method | U4, U5 | missing | The text a developer types into the site search: a sentence fragment or a few words, usually a description of the problem. _Avoid_: 关键词 (unless the developer really enters single keywords) | — |
| 版本筛选 (Version Filter) | method | U10, U12, U15 | ambiguous | Restricting or ordering search results by version. U10: by default search only the Current Version. U12: pages of other non-withdrawn versions may appear, after Current Version pages. These two readings are not the same. Canonical: 版本筛选; _Avoid_: 按版本筛选, 版本过滤 | In the default search, should other versions' pages be hidden (U10) or shown after the current version's pages (U12)? |
| Elasticsearch 集群 + 中文分词插件 | method (Solution) | U1 | defined | Glossary **Solution** applies: this is the Requester's proposed "how" (three-node cluster plus a Chinese segmentation plugin), not a Requirement. The analysis must not take it as the requirement (XY Problem). | If a cheaper setup met the ten-second and two-second targets, would you drop the three-node requirement? |
| 第一页 / 第一屏 (First Screen) | experience | U4, U5, U14 | missing | The first screen of search results, without scrolling or paging; the Target Page must be visible there. Canonical: 第一屏; _Avoid_: 第一页, 首页 | — |
| 排在前面 (Top Five) | experience | U7, U12 | missing | The first five results of a search. | — |
| 十秒 (Ten-second Search-to-target Time) | experience | U5, U14 | missing | The System Specification for the search experience: from submitting the search to the Target Page being visible on the First Screen, not including reading the page. | — |
| 搜索接口 / 搜索结果出来 (Search Response) | experience | U6, U13 | ambiguous | U6 measures "搜索接口" (the API) against a doc page load; U13 measures "搜索结果出来" (results appearing on screen). Canonical: 搜索响应时间 (time until results are shown to the developer). _Avoid_: 搜索接口 (for the user-facing time), 接口耗时 | Does the two-second limit apply to the results appearing on the developer's screen, or to the backend API returning? |
| 普通的文档页面 / 现在的页面 (Ordinary Doc Page Load Time) | experience | U6, U13 | missing | The reference latency for search: an ordinary doc page opens in about two seconds; search must not be slower. _Avoid_: 现在的页面, 普通页面 | — |
| 两千次搜索 / 高峰 (Daily Search Volume, Peak) | experience | U6 | missing | System Specification load: about 2,000 searches per day, concentrated on weekday mornings; latency targets must hold at peak. | What is the per-minute or per-second figure at the morning peak, if known? |
| 成功 / 十秒内找到 (Task Success Criterion) | experience | U5, U14 | missing | The criterion from the developer's side by which one search is judged a success: within ten seconds, without paging, the Target Page of the Current Version is visible on the First Screen. (Glossary names this as part of the Requirements Analysis Document but has no entry.) | — |
| 最好的两项 (Optional Improvements) | experience | U9, U10, U15 | missing | The two "最好" items — Hit Excerpt and Version Filter — are optional, not part of the success criterion; Hit Excerpt is the more important one (U15). | If only one of the two can ship in the first release, is Hit Excerpt the one? |
| 命中段落 (Hit Excerpt) | experience | U9, U15 | missing | The paragraph of body text that matched the query, shown in the result so the developer can judge the page without opening it. _Avoid_: 摘要, snippet, 高亮 | Should the excerpt show the query words highlighted, or is the plain paragraph enough? |

Notes for the framer:
- U1 is a Solution. The Requirement is in U4, the success criterion in U5/U14, the System Specification in U6/U13.
- U7 and U12 together define ranking: withdrawn-version pages never first; current-version pages before other versions' pages; "front" = top five.
- U10 vs U12 is the one real contradiction in the notes; it must be settled before the Function is framed.

## Glossary delta

Add a new section `## Docs search` to `GLOSSARY.md`.

**Community Developer (社区开发者)**:
The user of the docs site: a developer who uses the project's documentation to solve a problem and who selects a version on the site.
_Avoid_: 用户, 访客

**Docs Site (文档站)**:
The public documentation web site that serves versioned doc pages to community developers and hosts the site search.
_Avoid_: 站内 (as a noun), 网站

**Site Search (站内搜索)**:
The Function of the docs site: it takes the developer's Query and returns matching Doc Pages, ranked by version.
_Avoid_: 搜索框 (when the function is meant), 搜索功能

**External Search Engine (搜索引擎)**:
A search engine outside the docs site that developers fall back to when Site Search fails, which often leads to Old Version pages.
_Avoid_: 站外搜索, Google

**Doc Page (文档页面)**:
One page of documentation, belonging to exactly one Version.
_Avoid_: 页面 (alone), 现在的页面

**Target Page (目标页面)**:
The Doc Page of the Current Version that solves the developer's problem.
_Avoid_: 解决页面, 正确页面, 正确版本的页面

**Title (标题)**:
The title of a Doc Page.

**Body (正文)**:
The main text of a Doc Page, excluding the Title.

**Hit Excerpt (命中段落)**:
The paragraph of Body text that matched the Query, shown in a search result so the developer can judge the page without opening it.
_Avoid_: 摘要, snippet, 高亮

**Query (搜索输入)**:
The text a developer types into the Site Search: a sentence fragment or a few words describing the problem.
_Avoid_: 关键词, 搜索词

**Version (版本)**:
A released version of the product that a Doc Page belongs to and that the developer can select on the docs site.

**Current Version (当前版本)**:
The Version the developer has selected on the docs site; when nothing is selected, the Latest Released Version.

**Latest Released Version (最新发布版本)**:
The most recently released Version; the default Current Version.

**Old Version (旧版本)**:
Any Version other than the Current Version, and the Doc Pages belonging to it.
_Avoid_: 过期页面, 老版本

**Withdrawn Version (下线)**:
A Version that has been removed from the docs site. Its Doc Pages do not appear in Site Search results. `unverified`
_Avoid_: 已下线版本, 下线页面

**Version Filter (版本筛选)**:
Restricting or ordering Site Search results by Version, with the Current Version as the default. `unverified` — U10 (search only the Current Version by default) and U12 (other versions' pages appear after the Current Version's) disagree.
_Avoid_: 按版本筛选, 版本过滤

**First Screen (第一屏)**:
The first screen of Site Search results, reached without scrolling or paging.
_Avoid_: 第一页, 首页

**Top Five (排在前面)**:
The first five results of a Site Search.

**Search Response Time (搜索响应时间)**:
The time from submitting a Query until results are shown to the developer. It must not exceed the Ordinary Doc Page Load Time.
_Avoid_: 搜索接口耗时, 接口时间

**Ordinary Doc Page Load Time (普通文档页面加载时间)**:
The time an ordinary Doc Page takes to open, about two seconds; the reference for Search Response Time.
_Avoid_: 现在的页面, 页面加载

**Daily Search Volume (每日搜索量)**:
The number of Site Searches per day, about 2,000, concentrated on weekday mornings; latency targets must hold at the morning peak.

**Ten-second Search-to-target Time (十秒)**:
The System Specification of a successful search: from submitting the Query until the Target Page is visible on the First Screen, excluding reading the page.

**Task Success Criterion (任务成功判据)**:
The criterion from the user's side by which one execution of a Requirement is judged a success. For docs search: within ten seconds, without paging, the Target Page of the Current Version is visible on the First Screen.
_Avoid_: 验收标准, 成功定义

**Optional Improvement (可选改进)**:
A Requester wish introduced with "最好", ranked below the Task Success Criterion. For docs search: Hit Excerpt (higher) and Version Filter (lower).
_Avoid_: 最好能, nice-to-have, 加分项

## Questions for the user

1. **Default version behaviour (U10 vs U12)**: when the developer has not changed the version filter, should the search return only Current Version pages, or also other versions' pages placed after the Current Version's pages?
2. **Withdrawn versions (U7, U12)**: should pages of a withdrawn version be excluded from results entirely, or merely never ranked in the top five?
3. **"Old version" relative to what (U12)**: if the developer selects an older version, do pages of newer versions count as "old" and get pushed back, or hidden?
4. **Two-second limit (U6 vs U13)**: does the limit apply to the results appearing on the developer's screen, or to the backend search API returning?
5. **Peak load (U6)**: what is the search rate at the weekday-morning peak (per minute or per second), if known?
6. **Elasticsearch cluster (U1)**: if a smaller setup met the ten-second and two-second targets, would the three-node cluster still be required, or is it open as a Solution?
7. **Segmentation failures (U8)**: can you give two or three real queries that failed to match a phrase inside a Chinese sentence, to use as acceptance examples?
8. **Hit excerpt (U9)**: should the excerpt highlight the matched words, or is the plain paragraph enough?
9. **Release scope (U15)**: if only one of Hit Excerpt and Version Filter can ship first, is it Hit Excerpt?
