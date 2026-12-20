from: ontologist | to: framer, interviewer | round: 1 | pass: 2

Topic: docs-search. Input: `01-interview-notes.md` (U1, U2, U4–U10; U3 is replaced by U8 and is never used as support). Glossary checked: `GLOSSARY.md` (Agent Team Improvement + Requirements Analysis sections). No new utterances arrived since pass 1, so no status moves from `missing` to `defined`; what changes in this pass is that the definitions the reviewer found over-reaching are tightened so that **no definition asserts anything no utterance says** (role rule 5).

Categories: `user` · `problem` · `method` · `experience` · `shared`.

## What changed in pass 2 (from `04-review.md`, pass 1)

| Review finding | Term affected | Correction made here |
|---|---|---|
| A5 "开发者是使用产品的人" — no utterance says what is used | Developer | Removed "uses the product". U2 only says the site is *for* community developers; U4 says they meet a problem and open the docs site. |
| A4 "正确版本 = 当前版本" stated as fact | Target Page, Current Version, Success Criterion | Target Page now reads "the page of the correct version" (U5's own words). That *correct version = current version* is a reading, marked `unverified` and left to Q1. |
| N1 "十秒 … includes reading; is not the response time" stated as fact | Ten-second Budget | The end-to-end reading is marked as the team's reading (`unverified`), and the boundary against Search API response time is kept only as Q3/Q4, not as a definition. |
| N2 Hit Excerpt / Version Filter presented as separate Functions "as the user said" | Hit Excerpt, Version Filter | Definitions now say the user asked for a capability; that it is split out as a Function in its own right is the team's structuring. |
| A3 "一句话里的一部分搜不到" resolved one way silently | Whole-word Matching, Chinese Word Segmentation | Both readings are recorded; the definition keeps the user's words and the choice is put to the user (Q7). |
| A6 "Task Success Criterion" cited as a glossary entry | Success Criterion | `GLOSSARY.md` has no entry of that name. The phrase is "the criterion of task success" inside **Requirements Analysis Document**; cite that entry. |
| Reviewer question 2: "排在前面" = first page or first few results? | Search Results, Retired Page | Added as Q2b; definition of Retired Page keeps the user's "排在前面" verbatim. |

## Term table

| term | anchors | status | category | proposed definition | question for user |
|---|---|---|---|---|---|
| 文档站 | U1, U2, U4 | missing | shared | **Docs Site (文档站)**: the documentation web site published for community developers (U2), with a site search box (U4). One page set per version is implied by U2/U4/U7 but not stated as such. | — |
| 开发者 / 社区开发者 | U2, U4 | ambiguous | user | Two phrases, one actor. Canonical: **Developer (开发者)** — the person the docs site is for: a community developer who, having met a problem, opens the docs site to find the page that solves it (U4). What the developer uses *before* meeting the problem is not said (pass-1 "uses the product" withdrawn). Write 社区开发者 only at first mention. | Q6 |
| 问题 | U4, U5 | ambiguous | problem | Used in two ways: (a) U4 "遇到问题时" — the developer's technical problem; (b) U4/U5 "输入一句话…输入问题后" — the text typed into the search box. Canonical: **Developer's Problem (开发者的问题)** for (a), **Query (搜索词)** for (b). Avoid bare 问题 for either. | — |
| 解决页面 / 正确版本的页面 / 当前版本对应的解决页面 | U4, U5 | ambiguous | method | Three phrases, one thing. Canonical: **Target Page (目标页面)** — the page that, when opened, solves the developer's problem (U4 "点进去就能解决"). U4 says it is the one "和当前版本对应"; U5 says "正确版本的页面". That *correct = current* is `unverified` (Q1). Avoid: 解决页面 (collides with glossary **Solution**), 正确版本的页面, 正确的页面. | Q1 |
| 搜索框 | U4, U8 | missing | method | **Search Box (搜索框)**: the input on the docs site where the developer types a query (U4). Today it matches whole words against the body, and the title "也是一样的问题" (U8). | — |
| 一句话 / 几个词 (输入) | U4 | missing | method | **Query (搜索词)**: the text a developer types into the search box — a sentence or a few words (U4). One search = one query (this is the unit counted in U6). | Q6 |
| 站内搜索 / 搜索 | U2, U6 | missing | method | **Site Search (站内搜索)**: the docs site's search over its own pages: given a query, it returns matching pages as a list the developer looks through (U4 "第一页"). "在站内找不到" (U2) and "两千次搜索" (U6) refer to it. | — |
| 搜索功能 | U9, U10 | defined | method | Glossary **Function** applies: site search seen as a black box (query in → results out). The user's "搜索功能上线后" (U9) treats it as the thing being delivered. Whether 版本筛选 and 命中段落 are separate Functions or parts of it is the team's structuring (N2) — see those rows. | — |
| 搜索引擎 | U2 | missing | problem | **External Search Engine (搜索引擎)**: a web search engine outside the docs site that developers fall back to when site search fails; it often leads them to old-version pages (U2). Not the Elasticsearch cluster of U1. | Q2 |
| 标题 / 正文 | U8, U9 | missing | method | **Page Title (标题)** and **Page Body (正文)**: the two parts of a docs page the search box matches (U8). U9: the excerpt shown in results is "命中的那一段正文", a passage of the body. | — |
| 整词匹配 | U8 | missing | problem | **Whole-word Matching (整词匹配)**: the user's own name for the current search box's behaviour — "按整词匹配正文" (U8), with the same problem for the title. Kept as the user said it; the user has not explained it in their own words beyond this. | Q8 |
| 中文分词 | U1, U8 | missing | problem | **Chinese Word Segmentation (中文分词)**: splitting Chinese text into words. U8: the current search box "中文分词做得不对，所以一句话里的一部分搜不到". Which "part" is meant — a part of the typed sentence, or a part of a sentence in the page — is not said (A3); both readings are kept and Q7 asks. The Requester's remedy (a segmentation plugin, U1) is a Solution and is kept out of this definition. | Q7, Q8 |
| 版本 | U2, U4, U5, U7, U10 | missing | shared | **Version (版本)**: the release a docs page belongs to; the user speaks of 当前版本 (U4, U10), 旧版本 (U2, U7), 正确版本 (U5) and 下线 (U7). How versions are published is not described. | Q1, Q2 |
| 当前版本 | U4, U10 | ambiguous | shared | **Current Version (当前版本)** `unverified`: the version whose pages the developer wants by default (U4 "和当前版本对应的解决页面", U10 "默认只搜当前版本"). Not said whether this is the latest released version or the version the developer actually uses / has selected on the site. Also not said that it equals U5's 正确版本. | Q1 |
| 正确版本 | U5 | ambiguous | shared | **Correct Version (正确版本)** `unverified`: U5's own phrase in the success statement. Pass 1 equated it with 当前版本; that is a reading, not an utterance. Until Q1 is answered, the brief must quote U5 as spoken and not substitute 当前版本. | Q1 |
| 旧版本的页面 / 已经下线的旧版本页面 | U2, U7 | ambiguous | problem | **Old-version Page (旧版本页面)**: a page of a version other than the current one (U2, about the external search engine). **Retired Page (下线页面)**: a page of an old version that "已经下线" and must not be 排在前面 in site search results (U7). U7 conjoins the two; whether every old-version page is 下线, and whether still-published old pages may appear lower down, is not said. "排在前面" (first page, or first few results) is not said either. | Q2, Q2b |
| 搜索结果 / 结果 | U7, U9 | missing | method | **Search Results (搜索结果)**: what site search returns for a query and the developer looks through; U7 constrains what may be 排在前面, U9 wants each result to show a hit excerpt. | Q2b |
| 第一页 / 翻页 | U5 | missing | experience | **First Page (第一页)**: the first page of search results. The target page must be findable on it without 翻页 (U5). Whether "page" means a pagination page or the first screen is not said. | Q9 |
| 成功 (对我来说成功就是…) | U5 | missing | experience | **Success Criterion (成功标志)**: the Requester's own criterion, quoted as spoken — "输入问题后十秒内不用翻页就能找到正确版本的页面" (U5). In the glossary this is "the criterion of task success" that a **Requirements Analysis Document** must carry; there is no glossary entry named "Task Success Criterion" (A6). | Q1 |
| 十秒内 | U5, U6 | missing | experience | **Ten-second Budget (十秒)**: the user's limit — the page is found "十秒内" after the query is typed (U5). Reading it as end-to-end (waiting for results + reading the first page) is the team's reading, `unverified`. Its relation to the Search API limit of U6 is not stated. | Q3, Q4 |
| 命中的那一段正文 | U9 | missing | experience | **Hit Excerpt (命中段落)**: "命中的那一段正文" — the matched passage of the page body, shown with a search result so the developer can judge relevance without opening each page (U9). The user asked for this capability; treating it as a Function separate from site search is the team's structuring (N2). Avoid: 摘要, snippet, 简介. | Q5, Q6 |
| 版本筛选 / 默认只搜当前版本 | U10 | missing | method | **Version Filter (版本筛选)**: "按版本筛选" — restricting search to one version, with the default "只搜当前版本" (U10). Same note as above: a separate Function is the team's structuring (N2). Meaning of the default depends on Q1. | Q1, Q5 |
| 两千次搜索 / 高峰 | U6 | missing | experience | **Search Volume (搜索量)**: "每天大概有两千次搜索", peaks "集中在工作日上午" (U6). Basis of the load System Specification; peak rate per second is not stated. | Q4b |
| 搜索接口 / 现在的页面 | U6 | missing | shared | **Search API (搜索接口)**: the backend that answers a site-search query. Its one stated constraint: "不能比现在的页面慢" (U6). What "现在的页面" is measured against — an ordinary docs page load, or today's search response — is not said. | Q3 |
| Elasticsearch 集群 (三个节点) | U1 | missing | shared | A **Solution**, not a requirement term: the Elasticsearch cluster (three nodes) the Requester proposes as the way to deliver site search. Glossary **Solution** and **XY Problem** apply — U1 states a Solution where U2, U4, U5, U7 state the Requirement. Record only so the brief can name it as the Requester's proposal. | — |
| 中文分词插件 | U1 | missing | shared | A **Solution** element: the Elasticsearch plugin that would perform Chinese Word Segmentation (U1). Same treatment as the row above; never describe a Function in terms of the plugin. | — |

Not extracted as terms: 部署, 节点, 插件, 匹配, 排在前面 (covered by Search Results / Retired Page), 工作日上午 (covered by Search Volume). 搜索引擎 (U2) and Elasticsearch (U1) are deliberately kept apart: the first is the developer's workaround, the second the Requester's proposed technical means.

Note for the Framer: the Requirement is the developer's scenario (U4) and the Requester's success statement (U5); U1 is the Solution the Requester opened with — name the glossary's **XY Problem** rather than follow it. Quote U5's "正确版本的页面" as spoken; do not write 当前版本 in its place until Q1 is answered. Every entry below marked `unverified` may be used in the brief only as the team's reading, under *Unverified*, not as an answer.

## Glossary delta

**Docs Site (文档站)**:
The documentation web site published for community developers (U2), with a search box in which they search for pages (U4). It is where the developer's scenario takes place.
_Avoid_: 站点, 文档网站

**Developer (开发者)**:
The person the docs site is for: a community developer who, having met a problem, opens the docs site to find the page that solves it (U2, U4). What the developer was doing before meeting the problem is not stated.
_Avoid_: 用户, 使用者, 社区开发者 (first mention only)

**Developer's Problem (开发者的问题)**:
The problem the developer has met ("遇到问题时", U4), which motivates opening the docs site and searching. It is not the text typed into the search box, which is the Query.
_Avoid_: 问题 (unqualified), 搜索问题, 需求

**Query (搜索词)**:
The text a developer types into the search box: "一句话或几个词" (U4). One issued query is one "搜索" in the daily count (U6).
_Avoid_: 问题, 关键词 (when the typed text is meant), 输入

**Search Box (搜索框)**:
The input on the docs site where the developer types a query (U4). Today it matches whole words against the body, and the title has the same problem (U8).
_Avoid_: 搜索栏, 输入框

**Site Search (站内搜索)**:
The docs site's search over its own pages: given a query, it returns the matching pages for the developer to look through (U4). The developer's complaint "在站内找不到想要的内容" (U2) is about it.
_Avoid_: 搜索功能 (use Function for a single input/output), 搜索接口 (the backend that serves it), 搜索引擎 (the external fallback)

**Search Results (搜索结果)**:
What site search returns for a query and the developer looks through, page by page (U4, U5). Already-retired old-version pages must not be 排在前面 (U7); each result may show a hit excerpt (U9). Whether "排在前面" means the first page or the first few results is unverified.
_Avoid_: 结果列表, 命中列表

**Page Title (标题) / Page Body (正文)**:
The two parts of a docs page that the search box matches; both have the same segmentation problem today (U8). The hit excerpt is a passage of the body (U9).
_Avoid_: 内容, 文本, 文章

**Whole-word Matching (整词匹配)**:
The user's name for the current search box's behaviour: "按整词匹配正文", with the title "也是一样的问题" (U8). The user has not described it further; Q8 asks them to.
_Avoid_: 全词匹配, 精确匹配

**Chinese Word Segmentation (中文分词)**:
Splitting Chinese text into words. The user's diagnosis: the current search box's "中文分词做得不对，所以一句话里的一部分搜不到" (U8). Whether "一句话里的一部分" is a part of the typed sentence or a part of a sentence in the page is `unverified` (Q7). How it is fixed (e.g. a segmentation plugin, U1) is a Solution.
_Avoid_: 分词器, tokenizer, 切词

**Version (版本)**:
The release a docs page belongs to. The user distinguishes 当前版本 (U4, U10), 正确版本 (U5), 旧版本 (U2, U7) and 已经下线 (U7); how versions are published on the site is not described.
_Avoid_: 文档版本, 版本号, v-号

**Current Version (当前版本)** `unverified`:
The version whose pages site search returns by default (U10 "默认只搜当前版本") and that U4 wants the target page to correspond to. Whether it is the latest release or the version the developer actually uses is not stated, and its equality with U5's 正确版本 is a reading, not an utterance (Q1).
_Avoid_: 最新版本, 正确版本 (until Q1), 本版本

**Correct Version (正确版本)** `unverified`:
The user's own word in the success statement: "找到正确版本的页面" (U5). Recorded so the brief can quote U5 faithfully; to be merged with Current Version if Q1 confirms they are the same.
_Avoid_: 正确的版本, 对的版本

**Old-version Page (旧版本页面)**:
A docs page of a version other than the current one. Developers "经常搜到旧版本的页面" via the external search engine (U2). Whether such pages are still published on the docs site and may appear in site search is unverified (Q2).
_Avoid_: 历史页面, 老版本页面

**Retired Page (下线页面)**:
A page of an old version that "已经下线" (U7). Site search results must not put it 排在前面. Whether every old-version page is retired is unverified (Q2).
_Avoid_: 过期页面, 失效页面, 删除的页面

**Target Page (目标页面)**:
The page that, when opened, solves the developer's problem ("点进去就能解决", U4) — what the Success Criterion asks the developer to find (U5). U4 locates it in the 当前版本, U5 calls it the 正确版本的页面; the two are equated only pending Q1. Not the glossary's Solution.
_Avoid_: 解决页面, 正确版本的页面, 正确的页面, 命中页面

**First Page (第一页)**:
The first page of search results. The target page must be on it so the developer need not 翻页 (U4, U5). Whether "page" means a pagination page or the first screen is unverified (Q9).
_Avoid_: 首屏, 第一屏 (unless Q9 confirms screen)

**Hit Excerpt (命中段落)**:
"命中的那一段正文" (U9): the matched passage of the page body, shown with a search result so the developer can judge relevance without opening each page. Whether it is a Function in its own right or part of site search is a structuring choice for the brief, not the user's.
_Avoid_: 摘要, snippet, 简介, 高亮

**Version Filter (版本筛选)**:
"按版本筛选，默认只搜当前版本" (U10): restricting search to one version, with the current version as the default. Same structuring note as Hit Excerpt; the default's meaning depends on Q1.
_Avoid_: 版本切换, 版本下拉

**Success Criterion (成功标志)**:
The Requester's own statement of what counts as the developer succeeding: "输入问题后十秒内不用翻页就能找到正确版本的页面" (U5). It is "the criterion of task success" that the glossary's **Requirements Analysis Document** entry requires; `GLOSSARY.md` has no entry named "Task Success Criterion".
_Avoid_: 验收标准, 成功定义, KPI, Task Success Criterion (as if a glossary entry)

**Ten-second Budget (十秒)**:
The user's time limit: the page is found "十秒内" after the query is typed (U5). Reading it as covering waiting for results and reading the first page is the team's reading, `unverified`; whether a separate limit on the Search API's response is wanted is open (Q3, Q4).
_Avoid_: 响应时间, 延迟 (for this user-side measure)

**Search Volume (搜索量)**:
"每天大概有两千次搜索", with the peak "集中在工作日上午" (U6). The basis of the load System Specification; the peak rate per second is not stated.
_Avoid_: 流量, QPS (unless Q4b confirms a peak rate)

**Search API (搜索接口)**:
The backend that answers a site-search query. Its one stated constraint: "不能比现在的页面慢" (U6); what "现在的页面" is measured against is unverified (Q3).
_Avoid_: 搜索引擎 (for the backend), 查询接口

**Search Cluster (搜索集群)** — Solution term, recorded for recognition only:
The Elasticsearch cluster (three nodes, with a Chinese segmentation plugin) that the Requester proposes as the way to deliver site search (U1). Under the glossary it is a Solution: decided by the Requirement Carrier and not part of the Requirements Analysis Document.
_Avoid_: ES, 搜索引擎 (reserve 搜索引擎 for the external search engine of U2)

## Questions for the user

Ordered as in `04-review.md` (pass 1); Q7–Q9 are new in this pass.

- **Q1 — 当前版本 means which version, and is it the same as 正确版本?** (U4, U5, U10) Is 当前版本 the latest released version of the product, or the version the developer is actually using / has selected on the docs site? If a developer on an older, still-supported version searches, should the default results be for that version? And is U5's "正确版本的页面" the same as 当前版本's page? (unblocks: Current Version, Correct Version, Target Page, Version Filter default, Success Criterion)
- **Q2 — Are 旧版本页面 and 下线页面 the same thing, and may old-version pages appear in site search at all?** (U2, U7) Are older versions still published? May their pages appear below current-version pages or only via the version filter? Can site search do anything about the external search engine leading developers to old pages (U2)? (unblocks: Old-version Page, Retired Page, External Search Engine, Search Results)
- **Q2b — What does "排在前面" mean?** (U7) Not on the first page of results, or not among the first few results? (unblocks: Search Results ordering rule, Retired Page)
- **Q3 — What is the latency baseline "现在的页面"?** (U6) Is it the load time of an ordinary docs page today, or the response time of today's search? Roughly how many seconds is that? (unblocks: Search API System Specification)
- **Q4 — Is 十秒 the only time limit, and from which moment does it count?** (U5, U6) Should the search response itself also have a limit (e.g. within 1–2 s at peak), or is "not slower than the current page" enough? Does the ten seconds start when typing begins or when the query is submitted, and does it include reading the results? (unblocks: Ten-second Budget, Success Criterion)
- **Q4b — Peak rate.** (U6) Roughly how many searches per second at the weekday-morning peak, or may it be estimated from 2,000/day concentrated in the morning? (unblocks: Search Volume, load System Specification)
- **Q5 — Priority of 版本筛选 and 命中段落.** (U9, U10) Both are phrased "最好". Must they be in the first launch of site search, or are they later improvements? Which comes first? (unblocks: Function list, Hit Excerpt, Version Filter)
- **Q6 — Requester's own experience, cost of the problem, typical queries.** (U2, U4, U8) Have you hit the U2/U8 difficulty yourself; where does the U8 description come from; what does it cost a developer not to find the page; what do developers typically type into the search box? (unblocks: Developer, Query, Developer's Problem)
- **Q7 — "一句话里的一部分搜不到" — which part?** (U8) Do you mean: the developer types a whole sentence and only part of it occurs in the page, so nothing is found? Or: the page contains the phrase only inside a longer sentence, so it is not matched? Or both? An example of a query that fails today would settle it. (unblocks: Chinese Word Segmentation, Whole-word Matching, the problem statement)
- **Q8 — Say 整词匹配 and 分词 in your own words.** (U8) What does the search box do today when you type a Chinese sentence, and what should it do instead? (unblocks: Whole-word Matching, Chinese Word Segmentation — gives both a user-utterance anchor)
- **Q9 — Is 第一页 a pagination page or the first screen?** (U4, U5) When you say "第一页" / "翻页", do you mean clicking to page 2 of results, or scrolling below the first screen? (unblocks: First Page)
