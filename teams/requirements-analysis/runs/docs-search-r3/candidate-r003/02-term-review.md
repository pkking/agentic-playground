from: ontologist | to: framer, interviewer | round: 1 | pass: 2

Glossary check: `GLOSSARY.md` contains only the agent-team and requirements-analysis meta vocabulary (Requirement, Function, System Specification, Solution, Requester, XY Problem …). None of the business terms of docs-search are present, so every business term below is `missing`, `ambiguous` or `conflict` by definition; the meta terms used for classification are `defined`.

## Term table

| term | anchors | status | proposed definition | question for user |
|---|---|---|---|---|
| 文档站 | U1, U2, U4, U11, U13 | missing | The documentation website the requirement is about; the place developers read documentation pages and search. | — |
| 开发者 / 社区开发者 | U2, U4, U9, U11 | ambiguous | Canonical: **开发者**. A person who builds with the product and reads the docs site; the user of the search. U2 says "社区开发者", later utterances say "开发者" for the same person. | Q1: Are there other users of the search (internal authors, anonymous visitors) whose needs differ from the community developer? |
| 站内搜索 | U2, U4, U6, U7, U9, U10, U12 | missing | The function of the docs site that takes a developer's search terms and returns documentation pages. | — |
| 搜索引擎 | U2 | ambiguous | U2 means an **external** search engine outside the docs site (developers "run off" to it). U1 names Elasticsearch, which is also a "search engine" but is the technical means. Canonical: **外部搜索引擎** for the U2 meaning. | Q2: Which external search engine(s) do developers actually use, and do they land on the docs site's old-version pages from there? |
| 搜索框 | U3 (replaced by U8), U4, U8 | missing | The input on the docs site where a developer types a search query. | — |
| 搜索词 | U4, U5 | missing | The text a developer types into the search box: "一句话或几个词" (U4), "问题" (U5). | — |
| 搜索结果 | U7, U9, U12, U13, U14 | missing | The ordered list of documentation pages returned for one search, shown in pages/screens. | — |
| 搜索接口 | U6 | ambiguous | U6 uses "搜索接口" as the thing that must not be slower than "现在的页面" (U13). It is unclear whether the user means the backend interface (a Solution part) or the search results appearing to the developer (the user-side behaviour). Proposed: read it as "the search results appearing after the developer submits a search", pending Q3. | Q3: With "搜索接口不能比现在的页面慢", do you mean the time from submitting the search to seeing the results on screen (as in U14), or a technical interface measured separately? |
| 版本 | U2, U4, U10, U11, U12 | missing | A released version of the product the documentation describes; every documentation page belongs to one version. The "product release" part is `unverified`. | Q4: Does a version correspond to a product release, and does the docs site have a version selector listing them? |
| 当前版本 | U4, U10, U11, U12 | missing | The version the developer has selected on the docs site; when none is selected, the latest released version (U11). | — |
| 最新发布版本 | U11 | missing | The version used as current version when the developer has not selected one (U11). That it is the most recently released version is `unverified`. | Q5: Is "最新发布版本" always the newest release, or can a pre-release / LTS be treated as the default? |
| 旧版本页面 | U2, U7, U12 | ambiguous | Canonical: **旧版本页面**. A documentation page belonging to a version other than the current version. U2 treats old-version pages as unwanted ("经常搜到旧版本的页面"), U12 allows them ("没有下线的旧版本页面可以出现"). The distinction the user actually makes is whether the page is retired (下线), not whether it is old. | — (resolved by U12; see Q6 on 下线) |
| 下线 | U7, U12 | missing | Retired: no longer an officially offered page/version, so it must not rank ahead (U7); old-version pages that are not retired may appear (U12). Whether retirement applies to a version or to a single page is `unverified`. | Q6: Is "下线" a property of a whole version or of individual pages? Can a current-version page be 下线? |
| 版本筛选 | U10, U12, U15 | missing | A choice the developer makes to search specific version(s). Without it, only the current version is searched; with it, non-retired old-version pages may appear after current-version pages (U12). | Q7: Can several versions be selected at once? If only an old version is selected, do current-version pages still come first? |
| 文档页面 / 普通的文档页面 | U13 | missing | Canonical: **文档页面**. A page of the docs site. U13 uses "普通的文档页面" as the baseline for page load time (about two seconds). Bare "页面" is used for doc pages, target pages and result pages alike; the framer should always say which. | — |
| 目标页面 | U2, U4, U5, U14 | ambiguous | Canonical: **目标页面**. The documentation page that solves the developer's problem, for the current version. Also called "解决页面" (U4), "正确版本的页面" (U5), "想要的内容" (U2). | — |
| 第一页 / 第一屏 | U4, U5, U14 | ambiguous | Canonical: **第一页**. The first screen of search results, reached without paging (U14, U5). | — |
| 排在前面 / 前五条 | U7, U12 | missing | Canonical: **排在前面**. Being among the first five results of the first page (U12). | Q8: When fewer than five current-version pages match, may non-retired old-version pages take the remaining places among the first five? |
| 命中段落 | U9, U15 | missing | The passage of body text that matched the search terms, shown directly in the result so the developer can judge the page without opening it (U9). | Q9: Should the matched words be highlighted inside the passage, and roughly how long may a passage be? |
| Elasticsearch 集群 / 中文分词插件 | U1 | missing | Not a business term. This is the Solution the Requester proposes (three-node Elasticsearch cluster plus a Chinese word-segmentation plugin). Record it under Solution in the analysis document, not in the glossary. | Q10: Is the Elasticsearch cluster a fixed decision by the Requirement Carrier, or one option to be decided after the requirement is clear? Who is the Requirement Carrier? |
| 整词匹配 / 中文分词 | U1, U8 | missing | Not a business term. U8 describes the current search box: it matches whole words in body and title, and Chinese word segmentation is wrong, so a part of a sentence cannot be found. Record it as the current-state cause in the problem statement. | Q11: Should the function be stated as "any part of a sentence or a few words can match the title and the body", i.e. is partial matching the behaviour you want, independent of how it is implemented? |

## Statement classification per utterance

Labels: Requirement (Req), Function (Fun), System Specification (Spec), Solution (Sol). Statements that are background or current-state problem description are marked *Context* / *Problem*; they feed the Requirement but are not one of the four categories.

| utterance | statement | class |
|---|---|---|
| U1 | "文档站需要部署一套 Elasticsearch 集群，三个节点" | Sol |
| U1 | "加中文分词插件" | Sol |
| U2 | "文档站是给社区开发者用的" | Context (user) |
| U2 | "他们反馈在站内找不到想要的内容" | Problem |
| U2 | "只能跑去搜索引擎搜，经常搜到旧版本的页面" | Problem |
| U3 | replaced by U8 | — |
| U8 | "搜索框按整词匹配正文" | Problem (current state) |
| U8 | "中文分词做得不对，一句话里的一部分搜不到；标题也是一样" | Problem (current state); implies a Function (partial match on title and body) that is not stated by the user — see Q11 |
| U4 | "遇到问题时打开文档站，在搜索框里输入一句话或几个词" | Req |
| U4 | "希望第一页就能看到和当前版本对应的解决页面，点进去就能解决" | Req (success scenario) + Fun (first page shows current-version target page) |
| U5 | "输入问题后十秒内" | Spec |
| U5 | "不用翻页就能找到正确版本的页面" | Req (success criterion) |
| U6 | "每天大概两千次搜索，高峰集中在工作日上午" | Spec (load) |
| U6 | "搜索接口不能比现在的页面慢" | Spec (response time, baseline fixed by U13) |
| U7 | "搜索结果不能把已经下线的旧版本页面排在前面" | Fun (ranking rule) |
| U9 | "结果里能直接显示命中的那一段正文" | Fun |
| U9 | "这样开发者不用逐个点开就能判断是不是自己要的" | purpose of the Function (Context) |
| U10 | "最好能按版本筛选" | Fun |
| U10 | "默认只搜当前版本" | Fun (default scope) |
| U11 | "当前版本就是开发者在文档站上选中的版本，没选的时候默认是最新发布版本" | term definition; Fun (how the default scope is determined) |
| U12 | "没有做版本筛选时只搜当前版本" | Fun |
| U12 | "做了筛选之后，没有下线的旧版本页面可以出现，排在当前版本页面的后面" | Fun (ranking rule) |
| U12 | "排在前面指结果的前五条" | term definition (quantifies U7) |
| U13 | "现在的页面指普通的文档页面，打开大概两秒" | term definition; Spec baseline |
| U13 | "搜索结果出来不能比它慢" | Spec |
| U14 | "十秒是从提交搜索到在第一页看到目标页面，不含点进去阅读" | Spec (definition of the measured interval) |
| U14 | "第一页就是结果的第一屏" | term definition |
| U15 | "两项里命中段落更重要，版本筛选可以放到后面" | Priority between two Functions (not a class of its own) |

Note for the framer: U1 is a Solution-first opening (XY Problem pattern). Every other utterance describes the Requirement, Function and Specification from the developer's side, so the analysis can be built on U2–U15 and U1 kept only as the Requester's proposed Solution.

## Glossary delta

All entries are new; proposed by the ontologist, to be confirmed by the user where a question is listed.

**Docs Site** (文档站):
The documentation website the requirement is about: the place where developers read documentation pages and search them.
_Avoid_: 文档网站, 站点, 网站

**Developer** (开发者):
A person who builds with the product and reads the docs site; the user of the search.
_Avoid_: 社区开发者, 用户, 访客, 读者

**Site Search** (站内搜索):
The function of the docs site that takes a developer's search terms and returns documentation pages.
_Avoid_: 搜索功能, 站内搜索框 (for the function), 搜索引擎 (for the site's own search)

**External Search Engine** (外部搜索引擎):
A search engine outside the docs site that developers turn to when the site search does not find what they want; it may lead them to old-version pages.
_Avoid_: 搜索引擎 (unqualified), 谷歌, 百度

**Search Box** (搜索框):
The input on the docs site where a developer types the search terms.
_Avoid_: 搜索栏, 搜索入口, 搜索框接口

**Search Terms** (搜索词):
The text a developer types into the search box: a sentence or a few words describing the problem.
_Avoid_: 关键词, query, 输入内容, 问题 (when the text is meant)

**Search Results** (搜索结果):
The ordered list of documentation pages returned for one search, shown one screen at a time.
_Avoid_: 结果列表, 命中列表, 返回结果, 搜索页面

**Version** (版本):
A released version of the product that the documentation describes; every documentation page belongs to exactly one version. `unverified` (product-release meaning not stated by the user).
_Avoid_: 文档版本, 版本号, vXX

**Current Version** (当前版本):
The version the developer has selected on the docs site; when the developer has selected none, the latest released version.
_Avoid_: 当前选中的版本, 默认版本, 本版本

**Latest Released Version** (最新发布版本):
The version that is the current version when the developer has not selected one. `unverified` (whether it is simply the newest release).
_Avoid_: 最新版本, 最新版, 最新发行版

**Old-version Page** (旧版本页面):
A documentation page that belongs to a version other than the current version. Whether it may appear in results depends on whether it is retired (see Retired) and on whether the developer has applied a version filter.
_Avoid_: 旧版本的页面, 旧版本文档, 过期页面, 老版本页面

**Retired** (下线):
No longer offered by the docs site. A retired old-version page must never rank ahead (U7); an old-version page that is not retired may appear in results after current-version pages (U12). `unverified` whether retirement applies to whole versions or to single pages.
_Avoid_: 已删除, 下架, 失效, 废弃

**Version Filter** (版本筛选):
A choice the developer makes to search specific version(s). Without it only the current version is searched; with it, non-retired old-version pages may appear after current-version pages.
_Avoid_: 版本选择器, 切换版本, 版本过滤

**Documentation Page** (文档页面):
A page of the docs site. An ordinary documentation page takes about two seconds to open (U13) and is the baseline for search response time.
_Avoid_: 页面 (unqualified), 文章, 文档, 网页

**Target Page** (目标页面):
The documentation page that solves the developer's problem, for the current version.
_Avoid_: 解决页面, 正确版本的页面, 想要的内容, 命中页面

**First Page** (第一页):
The first screen of search results, seen without paging.
_Avoid_: 第一屏, 首页, 首屏, 第一页结果

**Rank Ahead** (排在前面):
Being among the first five results of the first page.
_Avoid_: 靠前, 置顶, 排名高, 优先展示

**Matched Passage** (命中段落):
The passage of body text that matched the search terms, shown directly in a result so the developer can judge the page without opening it.
_Avoid_: 摘要, snippet, 片段, 高亮内容

Not entered in the glossary (Solution / current-state technical terms, to be recorded in the analysis document instead): Elasticsearch 集群, 中文分词插件, 整词匹配, 搜索接口.

## Questions for the user

- Q1 (开发者): Are there other users of the search besides community developers — for example internal authors or anonymous visitors — and do their needs differ?
- Q2 (外部搜索引擎): Which external search engine(s) do developers use, and do those results lead them to the docs site's old-version pages?
- Q3 (搜索接口): "搜索接口不能比现在的页面慢" — do you mean the time from submitting the search to seeing results on screen (as in U14), or a technical interface measured separately?
- Q4 (版本): Does each version correspond to a product release, and does the docs site have a version selector that lists them?
- Q5 (最新发布版本): Is the latest released version always the newest release, or can a pre-release or LTS release be the default?
- Q6 (下线): Is "下线" a property of a whole version or of individual pages? Can a current-version page be 下线?
- Q7 (版本筛选): Can several versions be selected at once? If only an old version is selected, do current-version pages still rank first?
- Q8 (排在前面): When fewer than five current-version pages match, may non-retired old-version pages take the remaining places among the first five?
- Q9 (命中段落): Should the matched words be highlighted inside the passage, and roughly how long may a passage be?
- Q10 (Elasticsearch 集群): Is the Elasticsearch cluster a fixed decision, or one option to be decided once the requirement is clear? Who is the Requirement Carrier?
- Q11 (整词匹配): Should the function be stated as "any part of a sentence or a few words can match both the title and the body" — i.e. is partial matching the behaviour you want, independent of how it is implemented?
