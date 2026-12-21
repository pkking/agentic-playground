from: ontologist | to: framer, interviewer | round: 1 | pass: 1 | topic: docs-search-r2

Input: `01-interview-notes.md` (U1–U15, U8 replaces U3). Glossary checked: `GLOSSARY.md` (Agent Team Improvement + Requirements Analysis sections).

Summary: 26 business terms extracted. 0 `conflict` with the glossary (the glossary's requirement vocabulary is English and does not overlap the user's Chinese domain words; the user says 开发者, not 用户, so the glossary's _Avoid_ on "User" is respected). 1 `ambiguous` pair that must be settled before framing (目标页面, 问题, 第一屏, 搜索接口). U1 is a **Solution** in the glossary's sense (Elasticsearch 集群 + 中文分词插件) and is flagged as an XY-problem risk for the framer.

## Term review

| term | category | anchors | status | proposed definition | question for user |
|---|---|---|---|---|---|
| 文档站 (docs site) | shared | U1, U2, U4, U11 | missing | The documentation website the team publishes for community developers. It hosts the doc pages, the version selector and the search box. | — |
| 社区开发者 (community developer) | user | U2, U4, U11 | missing | The external developer who uses the docs site: hits a problem, opens the docs site, types a query, and wants the page for their version on the first screen. | — |
| 搜索引擎 (external search engine) | problem | U2 | missing | A web search engine outside the docs site that developers fall back to when site search fails; its results often lead to old-version pages. | — |
| 搜索框 (search box) | problem | U3, U4, U8 | missing | The text input on the docs site where the developer enters a query. Today it matches titles and body text by whole word only. | — |
| 站内搜索 / 搜索 (site search) | method | U2, U5, U6, U8, U9, U10 | missing | The search function of the docs site. One **搜索** = one submission of a query by a developer (the unit counted in "两千次/天"). | — |
| 搜索词 (query) | method | U4, U8, U14 | missing | The text the developer types into the search box: "一句话或几个词". | Q6 |
| 问题 (developer's problem) | problem | U2, U4, U5 | ambiguous | The trouble the developer is trying to solve, which motivates the search. **Not** the text typed into the search box (that is 搜索词). U5 "输入问题" uses 问题 for the typed text. | Q6 |
| 标题 (title) | problem | U3, U8 | missing | The heading of a doc page. Today it is matched by whole word, like the body text. | — |
| 正文 (body text) | problem | U3, U8, U9 | missing | The text content of a doc page below its title. | — |
| 整词匹配 (whole-word matching) | problem | U8 | missing | The current matching mode of the search box: a query matches only against whole words (as segmented) in title or body text. Named by the user as the reason a part of a sentence cannot be found. | Q3 |
| 中文分词 (Chinese word segmentation) | problem | U1, U8 | missing | Splitting Chinese text into words for matching. The user says the docs site's current segmentation is wrong, so part of a sentence cannot be found (U8). The 插件 in U1 is a Solution, not part of this term. | Q3 |
| 文档页面 (doc page) | method | U7, U11, U12, U13 | missing | One page of the documentation, belonging to exactly one version. "普通的文档页面" opens in about two seconds (U13). | — |
| 页面 (page, bare) | — | U4, U5, U7, U12, U13 | ambiguous | Used bare for three things: 文档页面 (U13), 目标页面 (U4, U5, U14), old-version pages (U7, U12). Canonical: always qualify as 文档页面 or 目标页面. | — |
| 版本 (version) | method | U2, U4, U5, U7, U10, U11, U12 | missing | A published release of the documentation; every doc page belongs to one version. | — |
| 最新发布版本 (latest released version) | method | U11 | missing | The most recently published version. It is the default 当前版本 when the developer has not selected one. | — |
| 当前版本 (current version) | method | U4, U10, U11, U12 | missing | The version the developer has selected on the docs site; when nothing is selected, the 最新发布版本 (U11). | — |
| 旧版本 (old version) | problem | U2, U7, U12 | missing | A version other than the 当前版本. Its pages may appear in results, but only behind all 当前版本 pages, and only if not 下线 (U12). **unverified**: the user did not say whether "old" is relative to 当前版本 or to 最新发布版本. | Q1 |
| 下线 (taken offline) | problem | U7, U12 | missing | The state of a version (or of its pages) that has been withdrawn from publication. 下线 pages must not appear in search results. **unverified**: whether 下线 is a property of a version or of individual pages, and whether 下线 pages are still reachable by URL. | Q2 |
| 目标页面 (target page) | shared | U2, U4, U5, U14 | ambiguous | The doc page, in the 当前版本, that resolves the developer's 问题. The user says 想要的内容 (U2), 解决页面 (U4), 正确版本的页面 (U4, U5), 目标页面 (U14) for the same thing. Canonical: 目标页面. | — |
| 搜索结果 (search results) | experience | U6, U7, U9, U12, U13 | missing | The ranked list of doc pages the docs site shows for a 搜索词. | — |
| 排在前面 (at the front) | experience | U7, U12 | missing | The first five entries of the 搜索结果 (U12). | Q5 |
| 第一屏 (first screen) | experience | U5, U14 | ambiguous | The first screenful of 搜索结果, visible without scrolling or paging; the user equates it with 第一页 ("第一页就是结果的第一屏", U14; "不用翻页", U5). Canonical: 第一屏; 第一页 is to be avoided because it suggests pagination. | Q5 |
| 命中段落 (matched passage) | experience | U9, U15 | missing | The portion of a page's 正文 that matched the 搜索词, shown inside the 搜索结果 so the developer can judge a page without opening it. Higher priority than 版本筛选 (U15). | — |
| 版本筛选 (version filter) | experience | U10, U15 | missing | Restricting the 搜索 to one version. Default: only the 当前版本 is searched (U10). Lower priority than 命中段落 (U15). | Q8 |
| 搜索接口 / 搜索结果出来 (search response) | experience | U6, U13 | ambiguous | The event the latency limit applies to. U6 measures the 搜索接口 (the API); U13 measures "搜索结果出来" (results appearing). Both are bounded by "不能比普通的文档页面慢" (≈2 s, U13). **unverified**: which of the two is measured. | Q4 |
| 十秒 (ten seconds) | experience | U5, U14 | missing | The time budget for task success, measured from submitting the 搜索词 to seeing the 目标页面 on the 第一屏; reading time after clicking is excluded (U14). | — |
| 高峰 (peak) | experience | U6 | missing | The period of concentrated search volume: weekday mornings (U6). | — |
| 任务成功 (task success) | shared | U5, U14 | missing | The developer's success criterion: after typing the 搜索词, the 目标页面 is visible on the 第一屏 within 十秒, without paging. | — |
| Elasticsearch 集群 (Elasticsearch cluster) | solution (out of scope) | U1 | missing | A **Solution** in the glossary's sense, decided by the Requirement Carrier. Not a requirement term; recommend the glossary does not define it and the framer keeps it out of the Function and System Specification. | Q7 |

Notes for the framer:
- U1 is a Solution-first utterance (XY-problem risk). The Requirement is in U2–U5; the cluster, its node count and the plugin belong to the Solution.
- U15 gives a priority inside the "最好" items: 命中段落 > 版本筛选.
- U12 resolves the apparent tension between U7 and U10: old-version pages that are not 下线 may appear, but never before 当前版本 pages, and never in the front five when a 当前版本 page exists. Q8 asks whether ranking is strictly version-first.

## Glossary delta

Proposed additions (glossary format). Entries marked **unverified** rest on no utterance for the uncertain part and must not be merged before the user answers.

**Docs Site (文档站)**:
The documentation website the team publishes for community developers; it hosts the doc pages, the version selector and the search box.
_Avoid_: 文档网站, 站点, site

**Community Developer (社区开发者)**:
The external developer who uses the docs site: they hit a problem, open the docs site, enter a query, and want the page for their version on the first screen.
_Avoid_: 用户 (when the developer is meant), 读者, user

**Site Search (站内搜索)**:
The search function of the docs site. One site search is one submission of a query by a developer; this is the unit in which search volume is counted.
_Avoid_: 搜索功能, search request, 查询 (when the count is meant)

**Search Box (搜索框)**:
The text input on the docs site where the developer enters a query.
_Avoid_: 搜索栏, 搜索输入框

**Query (搜索词)**:
The text the developer types into the search box: a sentence or a few words.
_Avoid_: 问题 (when the typed text is meant), 关键词, 搜索内容, query text

**Developer's Problem (开发者的问题)**:
The trouble that motivates a search. Distinct from the Query, which is only the text typed.
_Avoid_: 需求, user need

**Doc Page (文档页面)**:
One page of the documentation, belonging to exactly one version.
_Avoid_: 页面 (unqualified), 文档, web page

**Target Page (目标页面)**:
The doc page, in the current version, that resolves the developer's problem.
_Avoid_: 想要的内容, 解决页面, 正确版本的页面, 命中的页面, correct page

**Title (标题)**:
The heading of a doc page.
_Avoid_: page name

**Body Text (正文)**:
The text content of a doc page below its title.
_Avoid_: 内容 (when body text is meant), 文本, content

**Whole-word Matching (整词匹配)**:
The current matching mode of the search box: a query matches only whole words in the title or body text.
_Avoid_: 全词匹配, exact match

**Chinese Word Segmentation (中文分词)**:
Splitting Chinese text into words so that titles and body text can be matched. The docs site's current segmentation is wrong (U8).
_Avoid_: 分词插件 (that is a Solution), tokenizer, analyzer

**Version (版本)**:
A published release of the documentation; every doc page belongs to one version.
_Avoid_: 文档版本, release, v号

**Latest Released Version (最新发布版本)**:
The most recently published version. It is the default current version when the developer has not selected one.
_Avoid_: 最新版本, 最新版, latest

**Current Version (当前版本)**:
The version the developer has selected on the docs site; when nothing is selected, the latest released version.
_Avoid_: 选中的版本, 所选版本, 当前文档版本, selected version

**Old Version (旧版本)** — **unverified** (Q1):
A version other than the current version. Its pages may appear in search results only behind all current-version pages, and only if they are not taken offline.
_Avoid_: 历史版本, 过期版本, previous version

**Taken Offline (下线)** — **unverified** (Q2):
The state of a version, or of its pages, that has been withdrawn from publication. Pages that are taken offline never appear in search results.
_Avoid_: 废弃, 过期, 停用, 归档, deprecated, retired

**Search Results (搜索结果)**:
The ranked list of doc pages the docs site shows for a query.
_Avoid_: 结果列表, 搜索结果页, hits

**At the Front (排在前面)**:
The first five entries of the search results.
_Avoid_: 前几条, 靠前, top results

**First Screen (第一屏)**:
The first screenful of search results, visible without scrolling or paging.
_Avoid_: 第一页, 首屏, first page, above the fold

**Matched Passage (命中段落)**:
The portion of a page's body text that matched the query, shown in the search results so the developer can judge a page without opening it.
_Avoid_: 摘要, snippet, 命中片段, 高亮, highlight

**Version Filter (版本筛选)**:
Restricting a search to one version. By default only the current version is searched.
_Avoid_: 版本过滤, 按版本搜索, version selector (that is the UI for choosing the current version)

**Search Response (搜索结果出来)** — **unverified** (Q4):
The moment the search results are shown to the developer, bounded by the opening time of an ordinary doc page (about two seconds).
_Avoid_: 搜索接口 (unless Q4 confirms the API is the measured thing), response time

**Task Success (任务成功)**:
After entering a query, the target page is visible on the first screen within ten seconds, without paging. Time spent reading after clicking does not count.
_Avoid_: 成功 (unqualified), 找到结果

**Peak (高峰)**:
The period of concentrated search volume on the docs site: weekday mornings.
_Avoid_: 高峰期, 峰值, peak hours

No entry is proposed for **Elasticsearch 集群**: it is a Solution and belongs to the Requirement Carrier, per the glossary's _Solution_ entry.

## Questions for the user

1. **旧版本 relative to what?** U11 lets a developer select any version as 当前版本. If they select an older one, are pages of the newest release "旧版本页面"? Or is 旧版本 fixed as "every version except the 最新发布版本"?
2. **下线的粒度.** Is 下线 a status of a whole version, or can single pages be taken offline? Are 下线 pages still reachable by direct URL? And should they be excluded from results entirely (U12) or merely never 排在前面 (U7)?
3. **整词匹配 failure example.** In U8, is "一句话里的一部分" a part of the typed 搜索词, or a part of the sentence in the page 正文? Please give one real query that fails today and the page it should have found.
4. **What is measured for latency?** U6 says the 搜索接口 must not be slower than a normal page; U13 says "搜索结果出来" must not be slower. Is the limit (≈2 s) on the API response, or on the results being visible on screen?
5. **第一屏 and 前五条.** Can five results be shown on one screen on the devices developers use? Is any scrolling or paging acceptable within the "第一页"?
6. **Two meanings of 问题.** U5 says "输入问题". Do you mean the typed text is the search query (搜索词), and the developer's problem is what they are trying to fix? Confirm the two are different things.
7. **Is the Elasticsearch cluster decided?** Is the three-node cluster with the Chinese segmentation plugin a fixed decision (a constraint for the Requirement Carrier), or one option you want the analysis to question?
8. **Ordering across versions.** U12: must every 当前版本 page rank above every old-version page regardless of relevance, or only when relevance is comparable? And when the 当前版本 has no matching page, may old-version pages then occupy the front five?
