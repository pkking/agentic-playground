# Glossary delta — docs-search

Status: **proposed**, pending user confirmation (round 1, Ontologist pass 2).
Source: `teams/requirements-analysis/runs/docs-search/02-term-review.md` (round 1, pass 2). Brief: `teams/requirements-analysis/runs/docs-search/03-brief-draft.md`.
None of these entries has been merged into `GLOSSARY.md`. Only **Requester**, **Requirement**, **Function**, **System Specification**, **Solution**, **Requirement Carrier** and **XY Problem** (already in `GLOSSARY.md`) are used as defined. Every entry below is proposed by the Ontologist and waits for the user's confirmation; entries marked `unverified` assert a reading that no utterance states and must not be written into `GLOSSARY.md` until the question named in the entry is answered.

Provenance notes:
- U3 is replaced by U8 ("Corrections" in `01-interview-notes.md`) and is never cited. Statements about the current search box rest on U8.
- **Task Success Criterion** is the "criterion of task success" that the template requires; `GLOSSARY.md` has no entry for it.
- **Current Version**, **Offline Version**, **Top of the Results**, **Ten Seconds** and **Current Page Response Time** are `unverified`; the brief introduces each once with *(pending confirmation)* and elsewhere quotes the user's words. **Version** is `unverified` as to what a version is a version of.
- **Hit Excerpt** (U9) and **Version Filter** (U10) are wishes the user expressed with 「最好」; treating each as a Function is the team's structuring, not the user's.
- Elasticsearch, 集群, 节点, 插件, 部署 (U1) are the vocabulary of the proposed Solution and are not terms of this requirement; they belong to the Requirement Carrier unless Q6 shows the requester holds them as a constraint.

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
The version a docs page belongs to. Pages of several versions are published on the docs site at the same time. `unverified` (what a version is a version of — Q1)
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

**Top of the Results** (排在前面):
The leading positions of the search results, where offline-version pages must not appear. `unverified` (how many positions count as 前面 — Q3)
_Avoid_: 前几名, 首位

**Hit Excerpt** (命中的那段正文):
The portion of a page body that matched the query, shown with a search result so the developer can judge the page without opening it. Highlighting is not mentioned.
_Avoid_: 摘要, 高亮

**Version Filter** (版本筛选):
A function of the site search that restricts the search results to one version, by default the current version.
_Avoid_: 版本切换 (that is the docs site's version selector, a different thing)

**Task Success Criterion** (任务成功的标志):
The requester's observable condition for success of the developer's search: after entering the query, the developer finds the current-version answer page within ten seconds, without paging.
_Avoid_: 成功标准, KPI

**Ten Seconds** (十秒):
The time budget in the task success criterion (U5). `unverified` (start and end points — Q4)
_Avoid_: 响应时间 (that is the Search API's latency, a different thing)

**Search API** (搜索接口):
The backend call behind the site search whose response time is limited by the System Specification.
_Avoid_: 搜索服务, 搜索后端

**Current Page Response Time** (现在的页面的响应时间):
The reference latency that the search API must not exceed (U6). `unverified` (which page is meant and its value — Q5)
_Avoid_: 当前延迟, 现有性能

**Daily Search Volume** (每日搜索量):
The number of searches on the docs site per day — about 2,000 as stated by the requester (U6).
_Avoid_: 流量, 请求量

**Peak** (高峰):
The busy period of the docs site's searches — weekday mornings (U6). `unverified` (peak rate — Q5)
_Avoid_: 高并发

**External Search Engine** (站外搜索引擎):
A search engine outside the docs site that developers fall back on when the site search does not find the answer page; it often leads them to old-version pages. Not the Site Search.
_Avoid_: 搜索引擎 (unqualified), 百度/谷歌

**Chinese Word Segmentation** (中文分词):
Splitting Chinese text into words before matching. The requester states it is done wrongly today, so part of a sentence cannot be found (U8); in U1 a segmentation plugin is part of the proposed Solution. `unverified` (whether the wrong segmentation is a confirmed cause — Q6)
_Avoid_: 分词器 (a Solution component)

**Whole-word Match** (整词匹配):
The current behaviour of the site search — it matches only complete words in the title and the body, so a part of a sentence does not match (U8).
_Avoid_: 全词匹配

**Page Title** (标题) / **Page Body** (正文):
The two parts of a page that the site search matches (U8); U9 wants the matched part of the body shown in the results.
_Avoid_: 文章标题, 内容 (when the body is meant)
