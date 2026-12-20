# Glossary delta — docs-search

Status: proposed, pending user confirmation (round 1, Ontologist pass 2).
Source: `teams/requirements-analysis/runs/docs-search/02-term-review.md` (round 1, pass 2). Brief: `teams/requirements-analysis/runs/docs-search/03-brief-draft.md`.
None of these entries has been merged into `GLOSSARY.md`. Only **Requester**, **Requirement**, **Function**, **System Specification**, **Solution**, **XY Problem** and **Requirements Analysis Document** (already in `GLOSSARY.md`) are used as defined. Every entry below is proposed by the Ontologist and waits for the user's confirmation; the entries marked `unverified` assert a reading that no utterance states and may be used only as the team's reading until the question named in the entry is answered.

Provenance notes:
- U3 is replaced by U8 ("Corrections" in `01-interview-notes.md`) and is never cited. Statements about the current search box rest on U8.
- The Ontologist's **Success Criterion (成功标志)** is the "criterion of task success" that the `GLOSSARY.md` entry **Requirements Analysis Document** requires; `GLOSSARY.md` has no entry named "Task Success Criterion".
- **Current Version (当前版本)** and **Correct Version (正确版本)** are `unverified`: U4/U10 say 当前版本, U5 says 正确版本, and no utterance says they are the same (Q1). The brief quotes U5 as spoken.
- **Hit Excerpt** and **Version Filter** are capabilities the user asked for (U9, U10); treating each as a Function in its own right is the team's structuring, not the user's.
- **Search Cluster** is a Solution term, recorded for recognition only (the Requester's U1 proposal); it is not a requirement term and does not describe any Function.
- The open questions Q1–Q9 that these entries depend on are listed in `03-brief-draft.md`.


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

