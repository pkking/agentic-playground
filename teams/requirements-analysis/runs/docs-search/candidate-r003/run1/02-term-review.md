from: ontologist | to: framer, interviewer | round: 1 | pass: 2

Glossary checked: `GLOSSARY.md` (none of the domain terms below exist there yet; the only overlap is the analysis vocabulary Requirement / Function / System Specification / Solution, which the Requester does not use directly). U3 is superseded by U8 and is not anchored anywhere.

## Term review

| term | anchors | status | proposed definition | question for user | category |
|---|---|---|---|---|---|
| 开发者 / 社区开发者 (Developer) | U2, U4, U11 | ambiguous | The person who uses the documentation site to solve a problem they are facing while developing. Canonical: **开发者**; 社区开发者 is the same person, "社区" only says they are outside the team. | Is every docs-site visitor a 开发者, or are there other audiences (e.g. internal staff, evaluators) that the search must also serve? | user |
| 文档站 (Docs Site) | U1, U2, U4, U11, U13 | missing | The published documentation website that developers open to look up content. It is the system under change; the search is one part of it. | — | shared |
| 搜索框 (Search Box) | U4, U8 | missing | The input on the docs site where the developer types a query. Today it matches whole words in the body (U8). | — | method |
| 搜索功能 / 站内搜索 (Docs Search) | U2, U9 | missing | The function of the docs site that takes the developer's query and returns a ranked list of doc pages. Canonical: **搜索功能**; 站内搜索 describes the same thing from the user's side. | — | method |
| 搜索结果 (Search Results) | U7, U9, U12 | missing | The list of pages returned for one query, in ranked order, shown in pages/screens. | How many results fit on one screen, and how many per page in total? Needed to read "前五条" and "第一屏" consistently. | experience |
| 页面 / 文档页面 (Doc Page) | U2, U4, U5, U7, U12, U13 | missing | One page of the docs site, belonging to exactly one Version and having a Title and a Body. | — | shared |
| 普通文档页面 (Ordinary Doc Page) | U13 | missing | A doc page that is not a search result; opening one takes about two seconds today. It is the reference for search speed. | Is "two seconds" a typical value, a worst case, or a target you measured? Measured where (which network / region)? | shared |
| 标题 / 正文 (Title / Body) | U3†, U8, U9 | missing | The two text parts of a doc page. The search must find words in both (U8), and the Body is what a Hit Passage is cut from (U9). †U3 replaced by U8. | — | shared |
| 版本 (Version) | U2, U4, U7, U10, U11, U12 | missing | A released edition of the documentation (e.g. v1.x, v2.x). Every doc page belongs to one Version. | — | shared |
| 当前版本 (Current Version) | U4, U10, U11, U12 | missing | The Version the developer has currently selected on the docs site; when nothing is selected, the Latest Released Version (U11). | If the developer selects an older version in the site's version selector, does that older version then become the 当前版本 for search? (U11 reads that way; please confirm.) | shared |
| 最新发布版本 (Latest Released Version) | U11 | missing | The most recently released Version; it is the default Current Version. | — | shared |
| 版本筛选 (Version Filter) | U10, U12, U15 | missing | A control on the search results that lets the developer restrict the search to Version(s) other than the default. Off by default; when off, only the Current Version is searched (U10, U12). | When the filter is on, can the developer pick several versions at once, or exactly one? | experience |
| 旧版本页面 (Old-Version Page) | U2, U7, U12 | missing | A doc page whose Version is not the Current Version. | — | problem |
| 下线 (Taken Offline) | U7, U12 | missing | The state of a Version (and its pages) that is no longer published / supported. Old-Version Pages that are 下线 must not be ranked ahead of Current-Version pages (U7). | Should 下线 pages appear in results at all (with or without the Version Filter), or must they be excluded entirely? U7 only says "not in front". | problem |
| 目标页面 / 解决页面 (Target Page) | U4, U5, U14 | ambiguous | The doc page that actually resolves the developer's problem, in the correct Version. Canonical: **目标页面**; 解决页面 (U4) and 正确版本的页面 (U5) mean the same thing. | Is "正确版本的页面" (U5) always the Current-Version page, or the page of whichever version the developer filtered to? | problem |
| 命中段落 (Hit Passage) | U9, U15 | missing | The portion of the page Body that matched the query, shown inside the search result so the developer can judge relevance without opening the page. | Roughly how long should one passage be (a sentence, a paragraph, N characters)? May one result show more than one passage? | experience |
| 排在前面 / 前五条 (Top Five) | U7, U12 | missing | The first five results of the search results. "Old-version pages rank after current-version pages" means: the first five results are Current-Version pages whenever enough exist (U12). | If fewer than five Current-Version pages match, do old-version pages fill the rest of the first five? | experience |
| 第一页 / 第一屏 (First Screen) | U4, U5, U14 | missing | The first screen of results shown after submitting a query; no scrolling or paging. Canonical: **第一页** (user's word), read as 第一屏 per U14. | — | experience |
| 成功 / 任务成功标准 (Task Success Criterion) | U5, U14 | missing | From submitting a query to seeing the Target Page on the First Screen takes at most ten seconds, with no paging; reading time after clicking is not counted (U5, U14). | Is the ten seconds measured per query for every developer (worst case), or for most queries? | shared |
| 搜索接口 (Search API) | U6, U13 | missing | Solution-level term: the back-end call behind the Docs Search. Its response time must not exceed that of opening an Ordinary Doc Page (≈2 s), including at the morning peak. Not a business term; kept only to anchor the latency specification. | "不能比现在的页面慢" — does that mean the results appear within about 2 seconds, measured on the developer's browser? At peak too? | shared (System Specification anchor) |
| 日搜索量 / 高峰 (Daily Search Volume / Peak) | U6 | missing | About 2,000 searches per day on the docs site, concentrated in weekday mornings. A load figure for the Search API specification. | Roughly how many searches per minute at the morning peak? Needed to turn "two thousand a day" into a concurrency figure. | shared (System Specification anchor) |
| 中文分词 (Chinese Word Segmentation) | U1, U8 | missing | Solution-level term: splitting Chinese text into words for matching. U8 names it as the suspected cause of partial-phrase misses; U1 asks for a plugin that does it. Not a business term. | — | shared (Solution) |
| Elasticsearch 集群 / 三节点 / 分词插件 | U1 | missing | Solution-level terms (engine, topology, plugin). No glossary entry proposed; recorded so the framer can trace U1 as a Solution. | — | shared (Solution) |

No `conflict` with the existing glossary: the Requester never uses User, Feature, Implementation, etc. in the glossary's avoided sense.

## Statement classification per utterance

| utterance | statement | class | note |
|---|---|---|---|
| U1 | 部署一套 Elasticsearch 集群，三个节点，加中文分词插件 | Solution | XY Problem risk: the request is opened as a Solution. Do not let it frame the Requirement. |
| U2 | 文档站是给社区开发者用的 | context (user) | names the user |
| U2 | 在站内找不到想要的内容，只能跑去搜索引擎搜 | Requirement | the user's current workaround |
| U2 | 经常搜到旧版本的页面 | Requirement | the failure of the workaround |
| U8 | 搜索框按整词匹配正文 | current state (Solution-level observation) | replaces U3; describes today's implementation, not a requirement |
| U8 | 中文分词做得不对，所以一句话里的一部分搜不到；标题也一样 | current state / Requester's diagnosis | a hypothesis about the cause; the underlying need is "partial phrases in body and title must be findable" → Function |
| U4 | 开发者打开文档站，输入一句话或几个词，第一页看到当前版本的解决页面，点进去解决 | Requirement | the core scenario |
| U5 | 输入问题后十秒内不翻页找到正确版本的页面 | Task Success Criterion → System Specification | time bound; clarified by U14 |
| U6 | 每天约两千次搜索，高峰在工作日上午 | System Specification | load |
| U6 | 搜索接口不能比现在的页面慢 | System Specification | latency bound; baseline given in U13 |
| U7 | 已下线的旧版本页面不能排在前面 | Function | ranking rule |
| U9 | 结果里直接显示命中的那一段正文 | Function | lower priority (U15) |
| U10 | 可按版本筛选，默认只搜当前版本 | Function | lower priority (U15) |
| U11 | 当前版本 = 选中的版本，未选时为最新发布版本 | term definition | feeds the glossary |
| U12 | 未筛选时只搜当前版本 | Function | scope rule |
| U12 | 筛选后未下线的旧版本页面可出现，排在当前版本页面之后 | Function | ranking rule |
| U12 | 排在前面 = 结果的前五条 | term definition | feeds the glossary |
| U13 | 现在的页面 = 普通文档页面，打开约两秒；搜索结果不能比它慢 | System Specification | latency baseline |
| U14 | 十秒 = 从提交搜索到第一页看到目标页面，不含点进去阅读 | System Specification | clarifies U5 |
| U14 | 第一页 = 结果的第一屏 | term definition | feeds the glossary |
| U15 | 命中段落比版本筛选更重要 | priority | orders two Functions; not itself a requirement |

## Glossary delta

**开发者 (Developer)**:
The person who uses the Docs Site to solve a problem they meet while developing. All statements about "the user" in this requirement refer to the Developer.
_Avoid_: 社区开发者, 用户, User

**文档站 (Docs Site)**:
The published documentation website that Developers open to look up content. The Docs Search is one function of it.
_Avoid_: 站点, 官网, docs

**文档页面 (Doc Page)**:
One page of the Docs Site. It has a Title and a Body and belongs to exactly one Version.
_Avoid_: 文档, 文章, page

**标题 / 正文 (Title / Body)**:
The two searchable text parts of a Doc Page. The Body is also the source of a Hit Passage.
_Avoid_: 内容, 文本, content

**普通文档页面 (Ordinary Doc Page)**:
A Doc Page opened directly rather than from search results. Opening one takes about two seconds today and is the reference speed for the Docs Search.
_Avoid_: 现在的页面, 普通页面

**版本 (Version)**:
A released edition of the documentation. Every Doc Page belongs to one Version.
_Avoid_: 文档版本, release

**当前版本 (Current Version)**:
The Version the Developer has selected on the Docs Site; when none is selected, the Latest Released Version.
_Avoid_: 选中版本, 正确版本, 正确的版本

**最新发布版本 (Latest Released Version)**:
The most recently released Version. It is the Current Version by default.
_Avoid_: 最新版本, 默认版本

**旧版本页面 (Old-Version Page)**:
A Doc Page whose Version is not the Current Version.
_Avoid_: 旧版本的页面, 旧文档, 过期页面

**下线 (Taken Offline)**:
The state of a Version, and of its Doc Pages, that is no longer published or supported. Taken-Offline pages never rank in the Top Five.
_Avoid_: 下架, 过期, deprecated

**版本筛选 (Version Filter)**:
A control on the Search Results with which the Developer restricts the Docs Search to Version(s) other than the default. When it is off, only the Current Version is searched.
_Avoid_: 版本过滤, 切换版本

**搜索功能 (Docs Search)**:
The function of the Docs Site that takes the Developer's query and returns the Search Results: a ranked list of Doc Pages.
_Avoid_: 站内搜索, 搜索, search box (when the function is meant)

**搜索框 (Search Box)**:
The input on the Docs Site where the Developer types the query.
_Avoid_: 搜索栏, 输入框

**搜索结果 (Search Results)**:
The ranked list of Doc Pages returned for one query, shown one screen at a time.
_Avoid_: 结果列表, 命中列表

**目标页面 (Target Page)**:
The Doc Page, in the Version the Developer needs, that resolves the problem behind the query.
_Avoid_: 解决页面, 正确版本的页面, 想要的页面, 想要的内容

**命中段落 (Hit Passage)**:
The part of a Doc Page's Body that matched the query, shown inside a Search Result so the Developer can judge relevance without opening the page.
_Avoid_: 摘要, snippet, 命中的正文, 高亮

**第一页 (First Screen)**:
The first screen of Search Results shown after the Developer submits a query, with no scrolling or paging.
_Avoid_: 第一屏 (as a second term), 首页, 第一页结果

**前五条 (Top Five)**:
The first five entries of the Search Results. "A ranks before B" means A occupies more of the Top Five than B whenever enough A pages match.
_Avoid_: 排在前面, 前几条, top results

**任务成功标准 (Task Success Criterion)**:
The Developer submits a query and sees the Target Page on the First Screen within ten seconds, without paging; time spent reading after clicking is not counted.
_Avoid_: 成功, SLA, 十秒规则

## Questions for the user

1. **下线 pages** — U7 says taken-offline old-version pages must not rank in the Top Five. Should they appear in the results at all (without a Version Filter / with one), or must they be excluded completely?
2. **正确版本** — In U5, is the "correct-version page" always the Current-Version page, or the page of whichever version the Developer filtered to with the Version Filter?
3. **当前版本 after selecting an old version** — U11 says the Current Version is whatever the Developer selected. Please confirm: if the Developer selects v1 in the site's version selector, search then defaults to v1 only?
4. **Version Filter shape** — Does the filter allow exactly one version or several at once? Is "all versions" an option?
5. **Top Five with few matches** — If fewer than five Current-Version pages match, do Old-Version Pages fill the remaining slots of the Top Five, or does the list show fewer than five?
6. **Latency bound** — "Not slower than today's page" (≈2 s): is this the time until results appear in the Developer's browser, measured for every search including at the morning peak? Is 2 s a typical or a worst-case figure?
7. **Peak load** — Roughly how many searches per minute at the weekday-morning peak?
8. **Results per screen / per page** — How many results fit on the First Screen, and how many per result page in total?
9. **Hit Passage size** — How long should one passage be (a sentence, a paragraph, N characters)? May a result show more than one passage?
10. **Partial-phrase matching** — U8 describes the cause (segmentation). As a Function: must any contiguous part of a sentence in the Body or Title be findable? Are there cases where whole-word matching is preferred?
11. **Solution status of U1** — Is the Elasticsearch cluster (3 nodes + segmentation plugin) already decided and out of scope for this analysis, or should the Requirement Carrier still choose the engine? Who is the Requirement Carrier?
12. **Ten-second bound** — Is ten seconds a guarantee for every query, or for most queries? What counts as "found" when the Target Page is on the First Screen but the Developer does not recognise it (e.g. no Hit Passage)?
