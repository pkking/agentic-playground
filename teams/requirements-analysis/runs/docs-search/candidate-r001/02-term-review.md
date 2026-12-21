from: ontologist | to: framer, interviewer | round: 1 | pass: 2
topic: docs-search

Input: `01-interview-notes.md` (U1–U10; U8 replaces U3, so U3 is never cited). Glossary checked: `GLOSSARY.md` (sections *Agent Team Improvement* and *Requirements Analysis*). The glossary's subject is the analysis itself, not docs search; every docs-search term is therefore `missing` or `ambiguous` and is proposed below, while the analysis vocabulary (Requester, Solution, Requirement, Function, System Specification, XY Problem) is `defined`.

Rule applied in this pass: a definition that no utterance supports is marked `unverified` and gets a question; the framer must write such a term as **Term** *(pending confirmation)* or quote the user's words, never as a settled term.

Categories: `user` · `problem` · `method` · `experience` · `shared`.

## Term table

| term | anchors | status | category | proposed definition | question for user |
|---|---|---|---|---|---|
| 我 / 我们 (the person interviewed) | U1, U5 | defined | user | Glossary **Requester** applies: the person who brings the requirement, speaking from the docs-site side ("我们文档站", U1) and giving their own success criterion ("对我来说成功就是", U5). Whether the Requester is also a Developer is not said. | — |
| 文档站 | U1, U2, U4 | missing | shared | **Docs Site (文档站)**: the documentation website this requirement is about; it is the requester's team's site (U1), is used by community developers (U2), and publishes pages that belong to different versions (U2, U7, U10). | — |
| 社区开发者 / 开发者 | U2, U4 | ambiguous | user | Two phrases for one actor. Canonical: **Developer (开发者)**: a community developer who uses the docs site and its site search to solve a problem. Avoid: 社区开发者 as a separate term, 用户. | Q8 |
| 搜索引擎 | U2 | missing | problem | **External Search Engine (站外搜索引擎)**: a search engine outside the docs site that developers turn to when site search fails (U2); it often leads them to old-version pages. It is not the Site Search. | Q7 |
| 站内 (搜索) / 搜索框 / 搜索功能 | U2, U4, U8, U9 | ambiguous | shared | Three phrases for one function and its input field. Canonical: **Site Search (站内搜索)** for the function (U2 "在站内找不到", U8 "现在的搜索框是按整词匹配正文" — here 搜索框 means the whole function, U9 "搜索功能"), **Search Box (搜索框)** for the input field only (U4 "在搜索框里输入"). | — |
| 想要的内容 / 解决页面 / 正确版本的页面 | U2, U4, U5 | ambiguous | problem | Three phrases for the thing the developer is looking for. Canonical: **Answer Page (解决页面)** (the user's own word, U4): a docs page whose content resolves the developer's question. Avoid: 想要的内容, 正确的页面 (see *Current Version* for "正确版本"). | — |
| 版本 | U2, U4, U5, U7, U10 | missing | shared | **Version (版本)**: the version a docs page belongs to; pages of several versions are published on the docs site at the same time (U2, U7, U10). What a version is a version *of* (the product release, the docs) is not said. `unverified` (object of the version) | Q1 |
| 当前版本 / 正确版本 | U4, U5, U10 | ambiguous | shared | Two phrases that seem to mean one thing. Canonical: **Current Version (当前版本)** (U4, U10); avoid: 正确版本 (U5). Definition pending: U4 wants an answer page "和当前版本对应", U10 wants "默认只搜当前版本" — but no utterance says which version is current (the one the developer works with, the one selected on the site, or the latest release). `unverified` | Q1 |
| 旧版本 / 已经下线的旧版本 | U2, U7 | ambiguous | shared | U2 says "旧版本的页面", U7 says "已经下线的旧版本页面". Canonical: **Old Version (旧版本)**: a version that is not the current one (U2). **Offline Version (已下线版本)** *(pending confirmation)*: an old version whose pages are "已经下线" (U7); whether other old versions exist and what 下线 means is not said. `unverified` | Q2 |
| (按)版本筛选 | U10 | missing | method | **Version Filter (版本筛选)**: a function that restricts search results to one version; the requester wants it, with the current version as the default (U10). Whether the developer can choose another version is implied by 筛选 but not spelled out. | Q1 |
| 中文分词 | U1, U8 | missing | problem | **Chinese Word Segmentation (中文分词)**: splitting Chinese text into words before matching. The requester states it is done wrongly today, so part of a sentence cannot be found (U8); in U1 a segmentation plugin is part of the proposed Solution. Whether the wrong segmentation is a confirmed cause is not said. `unverified` (cause) | Q6 |
| 整词匹配 | U8 | missing | problem | **Whole-word Match (整词匹配)**: the current behaviour of the site search — it matches only complete words in the title and the body, so a part of a sentence does not match (U8). | — |
| 标题 / 正文 | U8, U9 | missing | shared | **Page Title (标题)** and **Page Body (正文)**: the two parts of a page that the site search matches (U8); U9 wants the matched part of the body shown in the results. | — |
| 一句话或几个词 / 输入问题 | U4, U5 | ambiguous | method | Two phrases for what the developer types. Canonical: **Query (搜索词)**: the sentence or few words a developer enters in the search box when looking for an answer page (U4, U5). Avoid: 关键词 (when a whole sentence is also meant), 输入问题 as a term. | — |
| 搜索接口 | U6 | missing | shared | **Search API (搜索接口)**: the backend call behind the site search whose response time must not be slower than "现在的页面" (U6). Not something the developer sees. | — |
| 搜索结果 | U7, U9 | missing | shared | **Search Results (搜索结果)**: the list of pages the site search returns for a query; it has an order (U7) and can show parts of the body (U9). | — |
| 排在前面 | U7 | missing | experience | **Top of the Results (排在前面)** *(pending confirmation)*: the leading positions of the search results, where offline-version pages must not appear (U7). How many positions count as "前面" is not said. `unverified` (extent) | Q3 |
| 第一页 / 不用翻页 | U4, U5 | ambiguous | experience | Two phrases for one thing. Canonical: **First Page (第一页)**: the first page of search results, where the developer wants to see the answer page without paging further (U4, U5). Avoid: 不用翻页 as a term, 首屏. How many results one page shows is not said. `unverified` (page size) | Q3 |
| 十秒内 | U5 | missing | experience | **Ten Seconds (十秒)** *(pending confirmation)*: the time budget in the requester's success criterion (U5). The start (finishing typing? starting to type?) and the end (seeing the page in the results? having opened it?) are not said. `unverified` (start and end) | Q4 |
| 看到 (U4) / 找到 (U5) / 点进去 (U4) | U4, U5 | ambiguous | experience | Three verbs for the developer's encounter with the answer page. U4 is a sequence: see it on the first page → open it → problem solved. U5 says only "找到". Canonical: keep the user's three verbs distinct — **see** (in the results), **open** (点进去), **solved**; do not collapse them into "find". | Q4 |
| 成功 (对我来说成功) | U5 | missing | experience | **Task Success Criterion (任务成功的标志)**: the requester's own condition for success — after entering the query, the developer finds the current-version answer page within ten seconds without paging (U5). The glossary names this as a part of the Requirements Analysis Document but does not define it. | Q4 |
| 现在的页面 / 不能比现在的页面慢 | U6 | missing | experience | **Current Page Response Time (现在的页面的响应时间)** *(pending confirmation)*: the reference latency that the search API must not exceed (U6). Which page is meant (today's search results page, or any docs page) and its value are not said. Glossary **System Specification** applies to the limit itself. `unverified` (reference page and value) | Q5 |
| 两千次搜索 / 高峰 | U6 | missing | shared | **Daily Search Volume (每日搜索量)** — about 2,000 searches per day — and **Peak (高峰)** — the busy period on weekday mornings (U6). Load facts for the System Specification; the peak rate is not given. `unverified` (peak rate) | Q5 |
| 命中的那一段正文 | U9 | missing | method | **Hit Excerpt (命中的那段正文)**: the portion of the page body that matched the query, shown with a search result so the developer can judge the page without opening it (U9). Highlighting is not mentioned. Avoid: 摘要, 高亮. Glossary **Function** applies; U9 says "最好", so it is a wish, not a must. | — |
| 开发者的使用过程 | U4 | defined | method | Glossary **Requirement** applies: U4 is the scenario from the developer's side — open the docs site, type a query, see the current-version answer page on the first page, open it, problem solved. | — |
| 部署 Elasticsearch 集群、三个节点、中文分词插件 | U1 | defined | shared | Glossary **Solution** applies: the technical means the requester opened with. Per the glossary it is the Requirement Carrier's decision and is not part of the analysis document, unless the requester holds it as a fixed constraint (Q6). | Q6 |
| (U1 vs U2, U8) | U1, U2, U8 | defined | problem | Glossary **XY Problem** applies: the requester opens with a Solution (an Elasticsearch cluster) while the user problem is that the site search does not find the answer page (U2, U8). | Q6 |
| 搜索接口不能比现在的页面慢 | U6 | defined | experience | Glossary **System Specification** applies: a non-functional limit stated from the user's side. Its reference value is missing (Q5). | Q5 |

Not extracted as terms of this requirement: Elasticsearch, 集群, 节点, 插件, 部署 (U1). They are the vocabulary of the proposed Solution and belong to the Requirement Carrier; they enter the brief only inside the verbatim U1 quote and in Q6.

## Pending terms — how the framer should write them

Terms whose definition no utterance supports carry *(pending confirmation)* above: **Current Version**, **Offline Version**, **Top of the Results**, **Ten Seconds**, **Current Page Response Time**. Until the user answers Q1–Q5, the brief should introduce each once as **Term** *(pending confirmation)* and elsewhere either keep the marker or quote the user's words ("当前版本", "已经下线的旧版本页面", "排在前面", "十秒内", "现在的页面"). Do not paraphrase them into a settled term, and do not write "正确版本" as a term — it is the same as 当前版本 (U4, U10).

## Glossary delta

Proposed entries in the `GLOSSARY.md` format. Entries marked `unverified` must not be written into `GLOSSARY.md` until the user confirms them.

**Docs Site** (文档站):
The documentation website this requirement is about; it is maintained by the requester's team, used by developers, and publishes pages that belong to different versions.
_Avoid_: 站点, 文档 (for the site itself)

**Developer** (开发者):
A community developer who uses the docs site to solve a problem; the user of the site search. Not a name for the Requester.
_Avoid_: 社区开发者 (as a separate term), 用户, 访客

**Answer Page** (解决页面):
A docs page whose content resolves the developer's question.
_Avoid_: 想要的内容, 正确的页面, 结果页

**Version** (版本):
The version a docs page belongs to. Pages of several versions are published on the docs site at the same time. `unverified` (what a version is a version of)
_Avoid_: 文档版本 (until Q1 shows the docs version is meant)

**Current Version** (当前版本):
The version whose answer page the developer is looking for and that the site search covers by default. `unverified` (which version that is — Q1)
_Avoid_: 正确版本, 最新版本 (unless Q1 shows they coincide)

**Old Version** (旧版本):
A version that is not the current one.
_Avoid_: 历史版本, 过期版本

**Offline Version** (已下线版本):
An old version whose pages have been taken offline; its pages must not appear at the top of the search results. `unverified` (meaning of 下线 — Q2)
_Avoid_: 废弃版本, 失效版本

**Site Search** (站内搜索):
The search function inside the docs site: it takes a query and returns search results drawn from page titles and page bodies.
_Avoid_: 搜索框 (for the whole function), 搜索引擎, 站内搜索框

**Search Box** (搜索框):
The input field of the site search into which the developer types the query.
_Avoid_: 搜索栏, 搜索入口

**Query** (搜索词):
The sentence or few words a developer enters in the search box when looking for an answer page.
_Avoid_: 关键词 (when a whole sentence is also meant), 输入问题

**Search Results** (搜索结果):
The ordered list of pages the site search returns for a query, shown one page at a time.
_Avoid_: 命中列表, 结果列表

**First Page** (第一页):
The first page of the search results, where the developer wants to see the answer page without paging further. `unverified` (number of results per page — Q3)
_Avoid_: 首屏, 不用翻页

**Hit Excerpt** (命中的那段正文):
The portion of a page body that matched the query, shown with a search result so the developer can judge the page without opening it.
_Avoid_: 摘要, 高亮

**Version Filter** (版本筛选):
A function of the site search that restricts the search results to one version, by default the current version.
_Avoid_: 版本切换 (that is the docs site's version selector, a different thing)

**Task Success Criterion** (任务成功的标志):
The requester's observable condition for success of the developer's search: after entering the query, the developer finds the current-version answer page within ten seconds, without paging.
_Avoid_: 成功标准, KPI

**Search API** (搜索接口):
The backend call behind the site search whose response time is limited by the System Specification.
_Avoid_: 搜索服务, 搜索后端

**External Search Engine** (站外搜索引擎):
A search engine outside the docs site that developers fall back on when the site search does not find the answer page.
_Avoid_: 搜索引擎 (unqualified), 百度/谷歌

## Questions for the user

Q1. "当前版本" (U4, U10) and "正确版本" (U5) — which version is that: the version the developer is working with, the version selected in the docs site, or the latest released version? Is a version a version of the product or of the docs? And when the developer has not chosen a version, should the search cover only that version by default (U10), and can the developer switch to another version?

Q2. "已经下线的旧版本页面" (U7) — what does 下线 mean: pages removed from the site, or pages still online but marked as outdated? Are there old versions (U2) that are not 下线, and may pages of those versions appear at the top of the results?

Q3. "排在前面" (U7) and "第一页" (U4, U5) — how many results are "前面": the first position, the first few, or the whole first page? How many results does one page of the current site search show?

Q4. "十秒内找到正确版本的页面" (U5) — counted from when (starting to type, or finishing typing) to when (seeing the page in the results, or having opened it)? Does "找到" mean the same as U4's "第一页就能看到 … 点进去就能解决"?

Q5. "不能比现在的页面慢" (U6) — which page is "现在的页面": today's search results page, or any docs page? How long does it take to respond today? And during the weekday-morning peak, roughly how many searches per minute?

Q6. U1 asks for an Elasticsearch cluster with three nodes and a Chinese segmentation plugin; U2 and U8 describe the problem. Is the Elasticsearch cluster a fixed decision the Requirement Carrier must honour, or one way you see of solving the problem? And is "中文分词做得不对" (U8) a confirmed cause or your diagnosis?

Q7. U2 says developers go to a search engine and often land on old-version pages. Is that external-search-engine behaviour something you want to change, or is this requirement only about the site search inside the docs site?

Q8. U2 says the docs site is for "社区开发者". Are all visitors community developers, or are there other kinds of users (e.g. internal team members, evaluators) whose search needs differ? And are you yourself a developer who uses the site search?
