from: ontologist | to: framer, interviewer | round: 1 | pass: 2

Glossary check: `GLOSSARY.md` holds only the agent-team vocabulary and the requirements-analysis meta vocabulary (Requirement, Function, System Specification, Solution, Requester, Requirement Carrier, XY Problem …). None of the docs-search business terms is in it, so every business term below is `missing` or `ambiguous`; nothing is `conflict` with an existing glossary entry. The meta terms used for classification are `defined`.

## Term table

| term | anchors | status | proposed definition | question for user |
|---|---|---|---|---|
| 文档站 | U1, U2, U4, U11, U13 | missing | The documentation website this requirement is about: where developers read documentation pages and search them. | — |
| 开发者 / 社区开发者 | U2, U4, U9, U11 | ambiguous | Two terms, one person. Canonical: **开发者** — a person who builds with the product and uses the docs site; the user of the search. "社区开发者" (U2) is the same person. | Q1: Is the community developer the only user of the search (no internal authors, no anonymous visitors with different needs)? |
| 搜索引擎 | U2 | ambiguous | In U2 it means a search engine **outside** the docs site that developers fall back to. U1's Elasticsearch is also a "search engine" but is the technical means. Canonical: **外部搜索引擎** for the U2 meaning. | Q2: Is the external search engine a competitor to beat (its results land on old-version pages) or just evidence of the problem? |
| 搜索 / 搜索功能 / 搜索接口 | U6, U9, U10, U12, U14 | ambiguous | Three words for one function. Canonical: **搜索** — what the docs site does with the developer's typed text: it returns documentation pages. "搜索接口" (U6) sounds technical, but the behaviour asked for (results appear no slower than a doc page) is user-side; U13 confirms it ("搜索结果出来不能比它慢"). | Q3: With "搜索接口不能比现在的页面慢", do you mean the time until the developer sees the results (U13/U14), not a backend interface measured on its own? |
| 搜索框 | U3 (replaced by U8), U4, U8 | missing | The input on the docs site where the developer types the search text. | — |
| 搜索词 / 一句话或几个词 / 问题 | U4, U5 | ambiguous | "问题" is used two ways in U4: the trouble the developer has met ("遇到问题时") and the text typed into the search box ("输入问题后", U5). Canonical for the typed text: **搜索词** — a sentence or a few words the developer types into the search box (U4). | Q4: May we call the typed text "搜索词", and keep "问题" only for the developer's trouble? |
| 正文 / 标题 | U8, U9 | missing | Two parts of a documentation page that the search must match: **正文** (the body text) and **标题** (the title). U8 says a part of a sentence in either must be findable. | — |
| 整词匹配 / 中文分词 | U1, U8 | ambiguous | Used two ways: in U1 as a technical component to add (中文分词插件), in U8 as what is wrong today. The user-facing need is only: *a part of a sentence in the title or body must be found*. Keep 中文分词 and 整词匹配 out of the glossary; record them as current state / Solution. | Q5: Is the wanted behaviour "any part of a sentence or a few words matches the title and the body", regardless of how it is implemented? |
| 搜索结果 | U7, U9, U12, U13, U14 | missing | The ordered list of documentation pages the docs site returns for one search. | — |
| 版本 | U2, U4, U10, U11, U12 | missing | A released version of the product the documentation describes; every documentation page belongs to one version. That a version equals a product release is `unverified`. | Q6: Does a version correspond to a product release, and does the docs site already have a version selector (U11 says "选中的版本")? |
| 当前版本 / 选中的版本 / 最新发布版本 | U4, U5, U10, U11, U12 | missing | Canonical: **当前版本** — the version the developer has selected on the docs site; when none is selected, the **最新发布版本** (U11). That the latest released version is simply the newest release is `unverified`. | Q7: Can a pre-release or LTS release be the 最新发布版本, or is it always the newest? |
| 旧版本页面 | U2, U7, U12 | missing | Canonical: **旧版本页面** (U2 says "旧版本的页面") — a documentation page of a version other than the current version. U2 treats old pages as the wrong result, U12 allows the ones that are not 下线 to appear after filtering; so "old" alone is not the defect, "retired" is. | — |
| 下线 | U7, U12 | missing | No longer offered by the docs site. A 下线 old-version page must not rank ahead (U7); an old-version page that is not 下线 may appear after current-version pages once the developer has filtered (U12). Whether 下线 applies to a whole version or to single pages is `unverified`. | Q8: Is 下线 a property of a whole version or of a single page? Can a current-version page be 下线? |
| 版本筛选 / 按版本筛选 | U10, U12, U15 | missing | Canonical: **版本筛选** — a choice the developer makes to search specific version(s). Without it only the current version is searched; with it, old-version pages that are not 下线 may appear after current-version pages (U12). | Q9: Can several versions be selected? If only an old version is selected, do current-version pages still come first? |
| 排在前面 / 前五条 / 排在后面 | U7, U12 | missing | Canonical: **排在前面** — being among the first five results (U12). "排在后面" (U12) is the complement as seen from old-version pages. | Q10: When fewer than five current-version pages match, may old-version pages fill the remaining places among the first five? |
| 目标页面 / 解决页面 / 正确版本的页面 | U4, U5, U14 | ambiguous | Three terms, one thing: the page the developer is looking for. Canonical: **目标页面** (U14). U4 says it must be "和当前版本对应", U5 "正确版本" — under U12 the correct version is the filtered one, so the definition is: the documentation page that solves the developer's problem, in the version that matches the version filter (the current version when no filter is applied). | Q11: Are 解决页面 (U4), 正确版本的页面 (U5) and 目标页面 (U14) the same page? With a version filter set to an old version, may the target page be an old-version page? |
| 第一页 / 第一屏 / 翻页 | U4, U5, U14 | ambiguous | Canonical: **第一页** — the first screen of the search results, reached without 翻页 (U14, U5). | — |
| 文档页面 / 现在的页面 / 普通的文档页面 | U6, U13 | ambiguous | Canonical: **文档页面** — a page of the docs site. U13 defines "现在的页面" as an ordinary documentation page that opens in about two seconds; it is the baseline for search response time. "页面" alone is used for doc pages, target pages and result pages — the framer should always say which. | — |
| 成功 | U5 | missing | The Requester's criterion of task success: after typing the search text, the developer finds the target page on the first page within ten seconds, without paging (U5, U14). | Q12: Two time bounds are stated — results appear within about two seconds (U6/U13) and the target page is found within ten seconds (U5/U14). Is the ten-second bound the success criterion, with the two-second bound as the limit on the system's own response? |
| 最好 | U9, U10, U15 | missing | Marks a Function the Requester wants but ranks below the must-have ones. Of the two "最好" items, 命中段落 is more important than 版本筛选 (U15). | — |
| 命中段落 / 命中的那一段正文 | U9, U15 | missing | Canonical: **命中段落** — the part of the body text that matched the search terms, shown in the result so the developer can judge the page without opening it (U9). | Q13: Should the matched words be highlighted inside the passage, and how long may a passage be? |
| 高峰 | U6 | missing | The time of heaviest search load: weekday mornings (U6); about two thousand searches per day in total. | — |
| Elasticsearch 集群 / 三个节点 / 中文分词插件 | U1 | missing | Not business terms: the Solution the Requester proposes. Record under Solution in the analysis document; do not put in the glossary. | Q14: Is the Elasticsearch cluster (three nodes, segmentation plugin) a fixed decision of the Requirement Carrier, or one option to be decided once the requirement is clear? Who is the Requirement Carrier? |

Categories: **user** — 开发者; **problem** — 文档站, 外部搜索引擎, 旧版本页面, 下线, 整词匹配/中文分词 (current state); **method** — 搜索, 搜索框, 搜索词, 搜索结果, 版本, 当前版本, 最新发布版本, 版本筛选, 排在前面, 目标页面; **experience** — 第一页, 命中段落, 成功, 最好, 文档页面 (as latency baseline), 高峰; **shared** — 正文, 标题.

## Statement classification per utterance

Labels: Requirement (Req), Function (Fun), System Specification (Spec), Solution (Sol). Background or current-state statements are marked *Context* / *Problem*; they feed the Requirement but are none of the four.

| utterance | statement | class |
|---|---|---|
| U1 | "文档站需要部署一套 Elasticsearch 集群，最好是三个节点" | Sol |
| U1 | "加中文分词插件" | Sol |
| U2 | "文档站是给社区开发者用的" | Context (who the user is) |
| U2 | "他们反馈在站内找不到想要的内容" | Problem |
| U2 | "只能跑去搜索引擎搜，经常搜到旧版本的页面" | Problem (workaround and its defect) |
| U3 | replaced by U8 | — |
| U8 | "现在的搜索框是按整词匹配正文" | Problem (current state) |
| U8 | "中文分词做得不对，所以一句话里的一部分搜不到；标题也是一样的问题" | Problem (current state, with a cause). It implies a Function — a part of a sentence matches title and body — that the user has not stated as a wanted behaviour (Q5) |
| U4 | "遇到问题时打开文档站，在搜索框里输入一句话或几个词" | Req |
| U4 | "希望第一页就能看到和当前版本对应的解决页面" | Fun (what the system gives back) inside the Req scenario |
| U4 | "点进去就能解决" | Req (outcome) |
| U5 | "对我来说成功就是 …" | task-success criterion (Req) |
| U5 | "输入问题后十秒内" | Spec |
| U5 | "不用翻页就能找到正确版本的页面" | Fun (target page on the first page) |
| U6 | "每天大概有两千次搜索，高峰集中在工作日上午" | Spec (load) |
| U6 | "搜索接口不能比现在的页面慢" | Spec (response time; baseline fixed by U13; see Q3) |
| U7 | "搜索结果不能把已经下线的旧版本页面排在前面" | Fun (ranking rule) |
| U9 | "结果里能直接显示命中的那一段正文" | Fun (最好; higher priority per U15) |
| U9 | "这样开发者不用逐个点开就能判断是不是自己要的" | purpose of the Fun (Context) |
| U10 | "最好能按版本筛选" | Fun (最好; lower priority per U15) |
| U10 | "默认只搜当前版本" | Fun (default scope) |
| U11 | "当前版本就是开发者在文档站上选中的版本，没选的时候默认是最新发布版本" | term definition; Fun (how the default scope is determined) |
| U12 | "没有做版本筛选时只搜当前版本" | Fun |
| U12 | "做了筛选之后，没有下线的旧版本页面可以出现，排在当前版本页面的后面" | Fun (ranking rule) |
| U12 | "排在前面指结果的前五条" | term definition (quantifies U7) |
| U13 | "现在的页面指普通的文档页面，打开大概两秒" | term definition; Spec baseline |
| U13 | "搜索结果出来不能比它慢" | Spec |
| U14 | "十秒是从提交搜索到在第一页看到目标页面，不含点进去阅读" | Spec (the measured interval) |
| U14 | "第一页就是结果的第一屏" | term definition |
| U15 | "最好的两项里，命中段落更重要，版本筛选可以放到后面" | priority between two Functions |

Note for the framer: U1 opens with a Solution (XY Problem pattern). U2–U15 describe the Requirement, the Functions and the Specification from the developer's side, so build the analysis on U2–U15 and keep U1 only as the Requester's proposed Solution (Q14). The only Function not yet in the user's own words is partial matching of title and body (U8, Q5); mark it `unverified` until answered.

## Glossary delta

All entries are new; proposed by the ontologist, to be confirmed by the user where a question is listed.

**Docs Site** (文档站):
The documentation website this requirement is about: where developers read documentation pages and search them.
_Avoid_: 文档网站, 站点, 网站

**Developer** (开发者):
A person who builds with the product and uses the docs site; the user of the search.
_Avoid_: 社区开发者, 用户, 访客, 读者

**External Search Engine** (外部搜索引擎):
A search engine outside the docs site that developers fall back to when the site search does not find what they want; it may lead them to old-version pages.
_Avoid_: 搜索引擎 (unqualified), 谷歌, 百度

**Search** (搜索):
What the docs site does with the developer's search text: it returns documentation pages.
_Avoid_: 搜索功能, 搜索接口, 站内搜索框 (for the function), 搜索引擎 (for the site's own search)

**Search Box** (搜索框):
The input on the docs site where the developer types the search text.
_Avoid_: 搜索栏, 搜索入口

**Search Text** (搜索词):
A sentence or a few words the developer types into the search box.
_Avoid_: 问题 (when the typed text is meant), 关键词, query, 输入内容

**Title / Body** (标题 / 正文):
The two parts of a documentation page that the search must match; a part of a sentence in either must be findable (U8; the behaviour itself is `unverified`, Q5).
_Avoid_: 文章标题, 内容, 正文内容

**Search Results** (搜索结果):
The ordered list of documentation pages the docs site returns for one search.
_Avoid_: 结果列表, 命中列表, 返回结果

**Version** (版本):
A released version of the product the documentation describes; every documentation page belongs to one version. `unverified` (product-release meaning not stated by the user).
_Avoid_: 文档版本, 版本号

**Current Version** (当前版本):
The version the developer has selected on the docs site; when none is selected, the latest released version.
_Avoid_: 选中的版本, 默认版本, 本版本

**Latest Released Version** (最新发布版本):
The version that is the current version when the developer has selected none. `unverified` (whether it is simply the newest release).
_Avoid_: 最新版本, 最新版

**Old-version Page** (旧版本页面):
A documentation page of a version other than the current version. Whether it may appear in results depends on whether it is retired and on whether the developer has applied a version filter.
_Avoid_: 旧版本的页面, 旧版本文档, 过期页面, 老版本页面

**Retired** (下线):
No longer offered by the docs site. A retired old-version page must never rank ahead (U7); an old-version page that is not retired may appear after current-version pages once the developer has filtered (U12). `unverified` whether retirement applies to whole versions or to single pages.
_Avoid_: 已删除, 下架, 失效, 废弃

**Version Filter** (版本筛选):
A choice the developer makes to search specific version(s). Without it only the current version is searched; with it, old-version pages that are not retired may appear after current-version pages.
_Avoid_: 按版本筛选, 版本选择器, 切换版本, 版本过滤

**Rank Ahead** (排在前面):
Being among the first five results.
_Avoid_: 靠前, 置顶, 排名高, 优先展示

**Target Page** (目标页面):
The documentation page that solves the developer's problem, in the version that matches the version filter — the current version when no filter is applied. Whether the target may be an old-version page under an old-version filter is `unverified` (Q11).
_Avoid_: 解决页面, 正确版本的页面, 想要的内容, 命中页面

**First Page** (第一页):
The first screen of the search results, reached without paging.
_Avoid_: 第一屏, 首页, 首屏, 第一页结果

**Documentation Page** (文档页面):
A page of the docs site. An ordinary documentation page opens in about two seconds (U13) and is the baseline for how fast search results must appear.
_Avoid_: 现在的页面, 普通的文档页面, 页面 (unqualified), 文章, 网页

**Task Success** (成功):
The Requester's criterion: after typing the search text, the developer finds the target page on the first page within ten seconds from submitting the search, without paging and not counting reading (U5, U14).
_Avoid_: 成功标准, 验收标准, 达成

**Nice-to-have** (最好):
A Function the Requester wants but ranks below the must-have ones; among nice-to-haves, 命中段落 ranks above 版本筛选 (U15).
_Avoid_: 可选功能, 加分项, 低优先级

**Matched Passage** (命中段落):
The part of the body text that matched the search text, shown in a result so the developer can judge the page without opening it.
_Avoid_: 命中的那一段正文, 摘要, snippet, 片段

**Peak** (高峰):
The time of heaviest search load on the docs site — weekday mornings — within about two thousand searches per day (U6).
_Avoid_: 高峰期, 高峰时段, 忙时

Not entered in the glossary (Solution or current-state technical terms, recorded in the analysis document instead): Elasticsearch 集群, 节点, 中文分词插件, 中文分词, 整词匹配, 搜索接口.

## Questions for the user

- Q1 (开发者): Is the community developer the only user of the search — no internal authors or anonymous visitors with different needs?
- Q2 (外部搜索引擎): Is the external search engine a competitor whose results land on old-version pages, or just evidence of the problem?
- Q3 (搜索接口): "搜索接口不能比现在的页面慢" — do you mean the time until the developer sees the results on screen (U13/U14), not a backend interface measured on its own?
- Q4 (搜索词): May we call the typed text "搜索词" and keep "问题" only for the developer's trouble?
- Q5 (整词匹配 / 中文分词): Is the wanted behaviour "any part of a sentence or a few words matches both the title and the body", regardless of how it is implemented?
- Q6 (版本): Does each version correspond to a product release, and does the docs site already have a version selector?
- Q7 (最新发布版本): Is the latest released version always the newest release, or can a pre-release or LTS release be the default?
- Q8 (下线): Is 下线 a property of a whole version or of a single page? Can a current-version page be 下线?
- Q9 (版本筛选): Can several versions be selected at once? If only an old version is selected, do current-version pages still come first?
- Q10 (排在前面): When fewer than five current-version pages match, may old-version pages fill the remaining places among the first five?
- Q11 (目标页面): Are 解决页面 (U4), 正确版本的页面 (U5) and 目标页面 (U14) the same page? With a filter set to an old version, may the target page be an old-version page?
- Q12 (成功): Are both time bounds intended — results appear within about two seconds (U6/U13), target page found within ten seconds (U5/U14) — with ten seconds as the success criterion and two seconds as the system's own limit?
- Q13 (命中段落): Should the matched words be highlighted inside the passage, and how long may a passage be?
- Q14 (Elasticsearch 集群): Is the Elasticsearch cluster (three nodes, segmentation plugin) a fixed decision or one option to be decided once the requirement is clear? Who is the Requirement Carrier?
