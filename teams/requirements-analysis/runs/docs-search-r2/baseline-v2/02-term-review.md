from: ontologist | to: framer, interviewer | round: 1 | pass: 2

topic: docs-search-r2 · Input: `01-interview-notes.md` (U1–U15; **U8 replaces U3**) · Glossary checked: `GLOSSARY.md` (sections: Agent Team Improvement, Requirements Analysis).

Pass-2 note: with U8 in place of U3 the problem statement changes. The current site search **does** match the body, but by whole-word matching (整词匹配) with wrong Chinese segmentation, so a phrase inside a sentence is not found; titles have the same defect (U8). Nothing below relies on U3. Do not write "只匹配标题" anywhere.

The glossary has no entry for the docs-search domain. Its Requirements Analysis terms apply as follows: the user is the **Developer**, the requester is "我们" (U1); U1 is a **Solution** (**XY Problem** pattern); the Requirement is U4–U5; the speed and volume figures in U5, U6, U13, U14 are **System Specification** material, not Function.

Categories: `user` · `problem` · `method` · `experience` · `shared`. Definitions that no utterance supports are marked `unverified`.

## Term table

| term | anchors | status | category | proposed definition | question for user |
|---|---|---|---|---|---|
| 开发者 / 社区开发者 | U2, U4, U9, U11 | ambiguous | user | Two phrases for one actor. Canonical: **Developer (开发者)** — the community developer who uses the docs site, runs into a problem, and searches the site for the page that solves it. The Developer is the *user* of the requirement; "我们" is the requester. Avoid: 社区开发者, 用户, User | Q7 |
| 我们 (文档站团队) | U1, U6 | defined | shared | Glossary **Requester** applies: the team that runs the docs site and brought the requirement, phrased as a Solution in U1. Who the **Requirement Carrier** is (who decides and builds the search) is not said. | Q9 |
| Solution / XY Problem (Elasticsearch 集群、三个节点、中文分词插件) | U1 | defined | shared | Glossary **Solution** and **XY Problem** apply: U1 names a concrete technical means (an Elasticsearch cluster of three nodes with a Chinese segmentation plugin). It is the Requirement Carrier's decision and does not belong in the Requirement, Function, or System Specification. Do not add these to the glossary; the user's own words are enough. Avoid: ES, 搜索服务, 搜索引擎 (clashes with the external one in U2) | Q9 |
| System Specification (十秒、不比页面慢、每天两千次) | U5, U6, U13, U14 | defined | experience | Glossary **System Specification** applies: the figures are non-functional bounds written from the user's side. 十秒 is a bound on finding the Target Page, not on the backend; 两秒 is a reference bound; 两千次 is load context. See the rows below for the terms to write them with. | Q3, Q8 |
| 文档站 | U1, U2, U4, U11 | missing | shared | **Docs Site (文档站)**: the documentation website the requester's team maintains for developers. Its pages carry a version, and the developer selects a version on it (U11). Avoid: 站内 (as a noun), 文档网站, 网站 | — |
| 文档页面 / 普通的文档页面 / 现在的页面 | U7, U12, U13 | ambiguous | shared | U13 itself resolves "现在的页面" to 普通的文档页面. Canonical: **Doc Page (文档页面)** — one page of the docs site, belonging to one version, with a title and a body. A normal one opens in about two seconds (U13). Avoid: 现在的页面, 网页, 页面 (alone) | — |
| 站内搜索 / 搜索功能 / 搜索框 / 搜索接口 | U2, U4, U6, U8, U10, U13 | ambiguous | method | Four phrases for one capability seen from different sides. Canonical: **Site Search (站内搜索)** — the search capability inside the docs site. Keep **搜索框** for the input box the developer types into (U4); "现在的搜索框" (U8) means the current site search, not the box. Keep **搜索接口** for the backend call (U6). **搜索功能** (U10) means the whole capability; never write glossary **Function** for it. Avoid: 搜索 (alone), 站内 (alone), 搜索功能 | Q3 |
| 搜索引擎 | U2 | missing | problem | **External Search Engine (搜索引擎)**: a web search engine outside the docs site that developers fall back to when the site search does not find what they want, often landing on older-version pages. Avoid: 搜索, 站内搜索, Google, 百度 | — |
| 版本 / 旧版本 | U2, U4, U7, U10, U11, U12 | missing | shared | **Version (版本)**: a released edition of the documented product that doc pages belong to; the docs site shows pages per version. 旧版本 is any version other than the Current Version. Whether versions track product releases or documentation builds is not said. `unverified` Avoid: 版本号, 文档版本, 发行版 | — |
| 当前版本 / 正确版本的页面 | U4, U5, U10, U11, U12 | ambiguous | method | U11 defines it: **Current Version (当前版本)** — the version the developer has selected on the docs site; when none is selected, the Latest Released Version. Without a version filter the site search covers only this version (U10, U12). U5 "正确版本" is taken to mean the same; if the developer selected an older version, the "correct" result is that older version. Avoid: 正确版本, 所选版本 (unless Q2 says it is the same control), 本版本 | Q2, Q12 |
| 最新发布版本 | U11 | missing | method | **Latest Released Version (最新发布版本)**: the most recently released version; the default Current Version when the developer has not selected one. Whether pre-release or nightly builds count is not said. `unverified` Avoid: 最新版, 最新版本, stable | Q10 |
| 旧版本页面 / 已下线的旧版本页面 / 没有下线的旧版本页面 | U2, U7, U12 | ambiguous | problem | Three phrases; the user splits older-version pages into two states. Canonical: **Older-version Page (旧版本页面)** — a doc page of a version other than the Current Version; it is either 已下线 or 未下线 (see 下线). Decommissioned ones must not rank in front (U7); only non-decommissioned ones may appear, after a version filter, behind every Current Version page (U12). Avoid: 旧版本的页面, 旧页面, 旧文档, 过期页面 | Q1 |
| 下线 | U7, U12 | missing | problem | **Decommissioned (下线)**: the state of an older-version page (or of its whole version) that the docs team has withdrawn. Whether it applies to a single page or to a whole version, and whether such a page stays reachable by URL, is not said. `unverified` Avoid: 下架, 删除, 过期, deprecated | Q1 |
| 版本筛选 | U10, U12, U15 | missing | method | **Version Filter (版本筛选)** — a restriction the developer applies to the site search; default is Current Version only (U10). With the filter, non-decommissioned older-version pages may appear after every Current Version page (U12). What the filter selects (one older version, several, or all) and how it relates to the site's version selector (U11) is not said. `unverified` Avoid: 版本过滤, 切换版本, 版本选择 | Q2 |
| 搜索输入 / 一句话或几个词 / 输入问题 | U4, U5, U8 | ambiguous | method | Three phrases for what the developer types. Canonical: **Search Input (搜索输入)** — the sentence or few words the developer types into the search box to express their problem. Avoid 搜索词 and 关键词: they suggest single words, while the user explicitly includes a sentence (U4, U8). Avoid: 搜索词, 关键词, 问题 (for the typed text), query | Q13 |
| 问题 (遇到问题) | U4 | missing | problem | **Developer's Problem (开发者的问题)**: the issue the developer is trying to solve when opening the docs site. The Search Input is how they express it; the Target Page is what resolves it. Avoid: 需求, 搜索问题, 用户问题 | — |
| 目标页面 / 解决页面 / 想要的内容 | U2, U4, U5, U14 | ambiguous | experience | Canonical: **Target Page (目标页面)** — the doc page, for the Current Version, that resolves the Developer's Problem. U2 "想要的内容" and U4 "解决页面" are the same thing seen before the search. Avoid: 解决页面, 想要的内容, 正确版本的页面, 结果页, 命中页面 | Q12 |
| 搜索结果 / 结果的前五条 | U7, U9, U12, U13, U14 | missing | experience | **Search Results (搜索结果)**: the ranked list of doc pages the site search returns for a Search Input. 前五条 (U12) are its first five entries. Avoid: 命中列表, 结果页 (clashes with Doc Page), 检索结果 | — |
| 排在前面 / 排在后面 | U7, U12 | missing | experience | **Rank in Front (排在前面)**: to be among the first five Search Results (U12, the user's own definition). **排在后面**: to come after every Current Version page. Avoid: 置顶, 排名靠前, 优先展示, 权重 | Q1, Q4 |
| 第一页 / 第一屏 / 翻页 | U4, U5, U14 | ambiguous | experience | U14 defines 第一页 as 结果的第一屏. Canonical: **First Page (第一页)** — the first screenful of Search Results after the developer submits the search, reached without scrolling or paging; 第一屏 is the user's own gloss for it and may appear in definitions. Avoid: 首页 (clashes with site home), 首屏, 翻页 | Q4 |
| 十秒 (十秒内找到) | U5, U14 | missing | experience | **Time To Target (找到目标页面的时限)**: at most ten seconds from submitting the search to the Target Page being visible on the First Page; clicking into and reading the page are not counted (U14). Avoid: 响应时间, 延迟 (reserve for the page bound), 耗时, SLA | — |
| 页面打开时间 (打开大概两秒) | U6, U13 | missing | experience | **Page Open Time (页面打开时间)**: about two seconds for a normal Doc Page (U13); the site search must not be slower than it. Whether the bound is on the backend call (U6) or on the results appearing on screen (U13) is open. Avoid: 接口耗时 (unless Q3 says so), 首屏时间, 加载时间 | Q3 |
| 命中的那一段正文 / 命中段落 | U9, U15 | missing | experience | **Hit Snippet (命中段落)**: the passage of a result page's body that matched the Search Input, shown with the result so the developer can judge the page without opening it. Whole paragraph or fragment, highlighted or not, is not said. `unverified` Avoid: 摘要, 片段, 高亮, snippet, 命中上下文 | Q5 |
| 成功 | U5 | missing | experience | **Task Success Criterion (任务成功标准)**: the requester's own statement of when the Developer's task counts as done; here (U5, U14): after entering the search, the Target Page for the right version is visible on the First Page within ten seconds, without paging. The glossary's Requirements Analysis Document entry names "the criterion of task success" without defining it. Avoid: 验收标准, KPI, SLA, 成功指标 | Q11 |
| 正文 | U8, U9 | missing | problem | **Body (正文)**: the main text of a Doc Page, as distinct from its Title. The current site search already matches it, but only whole words (U8). Whether code blocks, tables and image alt text count is not said. `unverified` Avoid: 内容, 文本, 正文内容 | Q6 |
| 标题 | U8 | missing | problem | **Title (标题)**: the heading of a Doc Page, matched by the site search alongside the Body; it has the same segmentation defect as the Body (U8). Avoid: 页面名, 文档名, header | — |
| 中文分词 | U1, U8 | missing | problem | **Chinese Word Segmentation (中文分词)**: splitting running Chinese text into words so that a phrase inside a sentence can be matched. The current site search segments Chinese wrongly, so part of a sentence is not found (U8). 中文分词插件 in U1 is a Solution element, not this concept. Avoid: 分词器 (for the concept), 切词, tokenizer | Q13 |
| 整词匹配 | U8 | missing | problem | **Whole-word Match (整词匹配)**: the current site search's behaviour on titles and bodies — only a complete word matches, so a part of a sentence does not. This is the defect, not a requirement. Avoid: 全词匹配, 精确匹配, 完整匹配 | Q13 |
| 每天两千次搜索 / 高峰 | U6 | missing | shared | **Search Volume (搜索量)**: about 2,000 searches per day on the docs site. **Search Peak (搜索高峰)**: weekday mornings, when those searches concentrate. Concurrency at the peak is not stated. Avoid: 流量, QPS, 请求量 | Q8 |
| 最好 (的两项) | U9, U10, U15 | missing | shared | **Nice-to-have (期望项)**: a wish the requester introduces with 最好 — wanted, but not part of the stated 成功. The two here are the Hit Snippet (more important, U15) and the Version Filter. Avoid: 可选需求, 非功能需求, P2, MVP, 后续迭代 | Q11 |

Not extracted as terms: 上线, 工作日上午, 点进去, 翻页 (general words, or covered by a term above).

## Notes for the framer

- U1 is a Solution. Per glossary **XY Problem**, write the Requirement from U2, U4, U5 (the developer cannot find the right-version page inside the site and falls back to an external search engine), and keep Elasticsearch, three nodes and the segmentation plugin out of the Requirement, Function and System Specification.
- The problem is **not** "search matches titles only". U8: body and title are both matched, by whole words, with wrong Chinese segmentation. The Function must say what a Search Input of a sentence or a few words should match (Q13).
- The user is the **Developer**; the requester is "我们". Never write 用户 for either.
- U11, U12 and U14 are the user's own definitions (Current Version, rank order and 前五条, 十秒 and 第一页). Reuse them as anchors and do not sharpen them before Q1–Q4 are answered.
- 命中段落 ranks above 版本筛选 (U15); both are 最好 items, so neither is in the stated 成功 (U5). Confirm with Q11 before treating either as required at launch.

## Glossary delta

Section to add to `GLOSSARY.md` (format of the domain-modeling skill). Entries marked `unverified` wait on the question shown.

### Documentation search (文档站搜索)

Language for the docs site's search, as used by developers and the team that runs the site.

**Docs Site** (文档站):
The documentation website the requester's team maintains for developers. Its pages carry a version, and the developer selects a version on it.
_Avoid_: 站内 (as a noun), 文档网站, 网站

**Developer** (开发者):
The community developer who uses the docs site, runs into a problem, and searches the site for the page that solves it. The developer is the user of this requirement; the requester is the team that runs the docs site.
_Avoid_: 社区开发者, 用户, User

**Doc Page** (文档页面):
One page of the docs site, belonging to one version, with a title and a body. A normal doc page opens in about two seconds.
_Avoid_: 现在的页面, 网页, 页面 (alone)

**Site Search** (站内搜索):
The search capability inside the docs site: the developer types a search input into the search box and gets search results drawn from doc page titles and bodies.
_Avoid_: 搜索功能, 搜索 (alone), 站内 (alone), 搜索框 (for the capability), 搜索接口 (for the capability)

**External Search Engine** (搜索引擎):
A web search engine outside the docs site that developers fall back to when the site search does not find what they want, often landing on older-version pages.
_Avoid_: 搜索, 站内搜索, Google, 百度

**Search Input** (搜索输入):
The sentence or few words the developer types into the search box to express their problem.
_Avoid_: 搜索词, 关键词, 问题 (for the typed text), query

**Developer's Problem** (开发者的问题):
The issue the developer is trying to solve when they open the docs site. The search input is how they express it; the target page is what resolves it.
_Avoid_: 需求, 搜索问题, 用户问题

**Target Page** (目标页面):
The doc page, for the current version, that resolves the developer's problem.
_Avoid_: 解决页面, 想要的内容, 正确版本的页面, 结果页, 命中页面

**Search Results** (搜索结果):
The ranked list of doc pages the site search returns for a search input. Its first five entries are what "rank in front" means.
_Avoid_: 命中列表, 结果页, 检索结果

**Rank in Front** (排在前面):
To be among the first five search results. To rank behind is to come after every current-version page.
_Avoid_: 置顶, 排名靠前, 优先展示, 权重

**First Page** (第一页):
The first screenful of search results after the developer submits the search, reached without scrolling or paging.
_Avoid_: 首页, 首屏, 翻页

**Time To Target** (找到目标页面的时限):
At most ten seconds from submitting the search to the target page being visible on the first page. Clicking into the page and reading it are not counted.
_Avoid_: 响应时间, 延迟, 耗时, SLA

**Page Open Time** (页面打开时间):
The time a normal doc page takes to open, about two seconds. The site search must not be slower than it. `unverified` (backend call or results on screen)
_Avoid_: 接口耗时, 首屏时间, 加载时间

**Hit Snippet** (命中段落):
The passage of a result page's body that matched the search input, shown with the search result so the developer can judge the page without opening it. `unverified` (whole paragraph or fragment; highlighting)
_Avoid_: 摘要, 片段, 高亮, snippet, 命中上下文

**Task Success Criterion** (任务成功标准):
The requester's own statement of when the developer's task counts as done, written in the requirements analysis document. Here: after entering the search, the target page for the right version is visible on the first page within ten seconds, without paging.
_Avoid_: 验收标准, KPI, SLA, 成功指标

**Title** (标题):
The heading of a doc page, matched by the site search alongside the body.
_Avoid_: 页面名, 文档名, header

**Body** (正文):
The main text of a doc page, as distinct from its title; the site search must match it, not only the title. `unverified` (whether code blocks, tables and image alt text count)
_Avoid_: 内容, 文本, 正文内容

**Chinese Word Segmentation** (中文分词):
Splitting running Chinese text into words so that a phrase inside a sentence can be matched. The current site search segments Chinese wrongly and matches only whole words, so parts of a sentence are not found.
_Avoid_: 分词器 (for the concept), 切词, tokenizer

**Version** (版本):
A released edition of the documented product that doc pages belong to; the docs site shows pages per version. An older version is any version other than the current version. `unverified` (product releases or documentation builds)
_Avoid_: 版本号, 文档版本, 发行版

**Current Version** (当前版本):
The version the developer has selected on the docs site; when none is selected, the latest released version. Without a version filter the site search covers only this version.
_Avoid_: 正确版本, 所选版本, 本版本

**Latest Released Version** (最新发布版本):
The most recently released version; the default current version when the developer has not selected one. `unverified` (whether pre-release builds count)
_Avoid_: 最新版, 最新版本, stable

**Older-version Page** (旧版本页面):
A doc page of a version other than the current version. It is either decommissioned or not; only non-decommissioned older-version pages may appear in search results, and only after a version filter, behind every current-version page.
_Avoid_: 旧版本的页面, 旧页面, 旧文档, 过期页面

**Decommissioned** (下线):
The state of an older-version page that the docs team has withdrawn. Decommissioned pages must not rank in front. `unverified` (single page or whole version; whether it stays reachable by URL)
_Avoid_: 下架, 删除, 过期, deprecated

**Version Filter** (版本筛选):
A restriction the developer applies to the site search; the default is the current version only. With it, non-decommissioned older-version pages may appear after every current-version page. `unverified` (what it selects; relation to the site's version selector)
_Avoid_: 版本过滤, 切换版本, 版本选择

**Search Volume** (搜索量):
The number of searches on the docs site per day, about two thousand. Searches concentrate in a peak on weekday mornings.
_Avoid_: 流量, QPS, 请求量

**Nice-to-have** (期望项):
A wish the requester introduces with 最好: wanted, but not stated as required for task success. In this requirement, the hit snippet (more important) and the version filter.
_Avoid_: 可选需求, 非功能需求, P2, MVP, 后续迭代

No glossary entry for: Elasticsearch 集群, 三个节点, 中文分词插件 (U1 — Solution vocabulary, see glossary **Solution**), 整词匹配 (a defect of the current site search, kept in the term table only).

## Questions for the user

- Q1 (unblocks: problem, Older-version Page, Decommissioned, Rank in Front) — U7, U12: 「下线」具体指什么——整个旧版本不再发布，还是个别页面被撤下？已下线的页面还能通过链接打开吗？搜索结果是**完全不出现**已下线页面，还是只是不进前五条？U7 说「不能排在前面」，U12 只提到「没有下线的旧版本页面可以出现」，两者是否一致？
- Q2 (unblocks: method, Version Filter, Current Version) — U10, U11, U12: 搜索里的「版本筛选」选的是什么——某一个旧版本、几个版本，还是所有版本？它和文档站上「选中的版本」是同一个操作吗？如果开发者把站上版本切到某个旧版本，搜索就只返回这个旧版本，对吗？
- Q3 (unblocks: experience, Page Open Time, Site Search) — U6, U13: U6 说的是「搜索接口」不比现在的页面慢，U13 说的是「搜索结果出来」不比普通文档页面慢。两秒这个上限是要求接口返回，还是要求开发者在屏幕上看到结果？在哪里量？
- Q4 (unblocks: experience, First Page, Rank in Front) — U12, U14: 「第一屏」肯定能放下至少五条结果（带命中段落）吗？如果放不下，「目标页面在第一屏可见」和「旧版本页面不进前五条」哪一个算数？
- Q5 (unblocks: experience, Hit Snippet) — U9, U15: 「命中的那一段正文」是页面里完整的一个段落，还是匹配内容前后的一小段？需要把匹配到的部分标出来吗？大概多长？
- Q6 (unblocks: problem, Body) — U8, U9: 「正文」包含代码块、表格、图片说明吗？也就是说，搜代码示例里的内容需要能搜到吗？
- Q7 (unblocks: user, Developer) — U2, U4: 「开发者」和「社区开发者」是同一群人吗（只包括外部社区开发者，还是也包括公司内部同事）？文档站还有别的使用者吗？
- Q8 (unblocks: shared, Search Volume) — U6: 工作日上午高峰大概每分钟多少次搜索？「每天两千次」是现在搜索框的次数，还是新搜索上线后预期的次数？
- Q9 (unblocks: shared, Requester / Requirement Carrier) — U1: 搜索引擎选型（Elasticsearch、三个节点、中文分词插件）是已经定下的，还是一种建议？由谁来决定和实施——是你们团队，还是另一个团队？
- Q10 (unblocks: method, Latest Released Version) — U11: 「最新发布版本」只算正式发布版，还是也包括预发布 / 每日构建版？新版本发布当天默认版本就切换吗？
- Q11 (unblocks: experience, Task Success Criterion, Nice-to-have) — U5, U9, U10, U15: U5 的「成功」只要求看到正确版本的页面；「命中段落」和「版本筛选」都带「最好」。这两项是上线时可以没有的，还是「命中段落」必须在第一版就有？
- Q12 (unblocks: experience, Target Page, Current Version) — U4, U5, U11: U5 的「正确版本」就是 U11 的「当前版本」吗？如果开发者选了一个旧版本，他要的就是旧版本的页面，对吗？
- Q13 (unblocks: problem, Search Input, Chinese Word Segmentation, Whole-word Match) — U4, U8: 输入一句话时，期望怎样算「搜到」——句中的每个词都出现、任意一个词出现，还是输入的连续文字原样出现在页面里？现在的整词匹配差在哪一步？
