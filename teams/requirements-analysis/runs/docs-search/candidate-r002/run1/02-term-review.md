from: ontologist | to: framer, interviewer | round: 1 | pass: 1
topic: docs-search

## Term review

Glossary check: `GLOSSARY.md` contains only agent-team and requirements-analysis vocabulary (Requirement, Solution, Requester, XY Problem, …). The Requester uses none of those words, so every domain term below is `missing` unless the user's own utterances create an ambiguity. No `conflict` with the glossary and no `defined` term.

Note for the framer: U1 ("部署一套 Elasticsearch 集群 … 加中文分词插件") is a **Solution** in the glossary's sense, not a Requirement. The terms Elasticsearch 集群 / 中文分词插件 / 节点 are recorded below only so the interviewer can set them aside; they must not enter the Function or System Specification.

Categories: `user` · `problem` · `method` · `experience` · `shared`

| term | category | anchors | status | proposed definition | question for user |
|---|---|---|---|---|---|
| 文档站 (Docs Site) | shared | U1 U2 U4 U11 | missing | The product documentation website that the Requirement is about; it hosts 文档页面 organised by 版本 and offers a 站内搜索. | — |
| 社区开发者 / 开发者 (Developer) | user | U2 U4 U11 | ambiguous | The person who reads the 文档站 to solve a problem they are hitting in their own work. Canonical: **开发者**; 社区开发者 under _Avoid_. | Q1 |
| 搜索引擎 (External Search Engine) | problem | U2 | missing | A search engine outside the 文档站 (e.g. a public web search) that 开发者 fall back to when 站内搜索 does not find the content. Not the 站内搜索. | — |
| 站内搜索 / 搜索框 (Site Search) | method | U2 U3 U4 U6 U8 U10 | missing | The search function inside the 文档站: the 开发者 types a 查询 into the 搜索框 and receives 搜索结果. | — |
| 查询 (Query) | method | U4 | missing | What the 开发者 types into the 搜索框: "一句话或几个词". | — |
| 标题 (Title) | method | U3 U8 | missing | The title of a 文档页面; one of the fields matched by 站内搜索. | — |
| 正文 (Body) | method | U3 U8 U9 | missing | The main text of a 文档页面; one of the fields matched by 站内搜索, and the source of a 命中段落. | — |
| 中文分词 (Chinese Word Segmentation) | problem | U1 U8 | missing | Splitting Chinese running text into words so that a 查询 can match a part of a sentence. U8 states the current 站内搜索 does this wrongly, so a part of a sentence cannot be found. | — |
| 整词匹配 (Whole-word Match) | problem | U8 | missing | The current matching mode of the 站内搜索: a 查询 matches only when the whole word appears, so a phrase inside a sentence is not found. Describes the current behaviour only. | — |
| 旧版本页面 (Old-version Page) | problem | U2 U7 U12 | missing | A 文档页面 that belongs to a 版本 other than the 当前版本. May be 已下线 or 未下线 (U12). | Q2 |
| 版本 (Version) | shared | U4 U7 U10 U11 U12 | missing | A released version of the documented product; every 文档页面 belongs to exactly one 版本. | — |
| 当前版本 (Current Version) | method | U4 U10 U11 U12 | missing | The 版本 the 开发者 has selected on the 文档站; when none is selected, the 最新发布版本 (U11). | — |
| 最新发布版本 (Latest Released Version) | method | U11 | missing | The most recently released 版本 of the product; the default 当前版本. | — |
| 正确版本 (Correct Version) | experience | U5 | ambiguous | The 版本 whose 文档页面 actually solves the 开发者's problem. U5 uses it where U4/U10/U11 say 当前版本; presumably the same thing. Canonical: **当前版本**; 正确版本 under _Avoid_. | Q3 |
| 下线 (Offline / Retired) | shared | U7 U12 | missing | Status of a 版本 or its 文档页面 that is no longer published / no longer supported. 已下线 pages must not appear in 搜索结果 (U7). | Q4 |
| 文档页面 (Documentation Page) | shared | U4 U5 U12 U13 U14 | missing | A single page of the 文档站. "普通的文档页面" (U13) is the reference for load time. Canonical: **文档页面**; 页面 / 现在的页面 under _Avoid_. | — |
| 目标页面 (Target Page) | experience | U5 U14 | missing | The 文档页面 that solves the 开发者's problem for this 查询. "找到" (U5) means the 目标页面 is visible on the 第一页. | — |
| 搜索结果 (Search Results) | experience | U7 U9 U13 | missing | The list of 文档页面 returned by the 站内搜索 for a 查询, in ranked order. | — |
| 排在前面 / 前五条 (Top Results) | experience | U7 U12 | missing | The first five 搜索结果 (U12). Requirement: no 已下线 旧版本页面 among them (U7); 未下线 旧版本页面 only after 当前版本 pages (U12). | — |
| 第一页 / 第一屏 (First Page) | experience | U5 U14 | missing | The first screen of 搜索结果; no scrolling or paging needed. Canonical: **第一页**; 第一屏 under _Avoid_. | — |
| 命中段落 (Matched Snippet) | experience | U9 U15 | missing | The part of the 正文 that matched the 查询, shown directly in the 搜索结果 so the 开发者 can judge without opening the 文档页面. Higher priority than 版本筛选 (U15). | — |
| 版本筛选 (Version Filter) | experience | U10 U12 U15 | ambiguous | Restricting 搜索结果 by 版本. U10 says "default only 当前版本"; U12 says 未下线 旧版本页面 may appear after 当前版本 ones. The default behaviour is undetermined. Lower priority than 命中段落 (U15). | Q5 |
| 站内搜索响应时间 / 十秒 (Search Response Time) | experience | U5 U6 U13 U14 | missing | From 提交搜索 to the 目标页面 being visible on the 第一页: at most ten seconds (U5, U14), and no slower than opening a 普通的文档页面, about two seconds (U13). | Q6 |
| 搜索接口 (Search Endpoint) | experience | U6 | missing | The backend call behind the 搜索框. Its latency must not exceed the current 文档页面 load time (U6, U13). | — |
| 搜索次数 / 高峰 (Search Volume / Peak) | experience | U6 | missing | About 2,000 查询 per day on the 文档站, concentrated on weekday mornings (U6). Input to the System Specification. | — |
| Elasticsearch 集群 (Elasticsearch Cluster) | — (Solution) | U1 | missing | A three-node Elasticsearch deployment with a 中文分词插件, proposed by the Requester as the way to implement 站内搜索. A **Solution**, owned by the Requirement Carrier; not part of the Requirement. | — |
| 中文分词插件 (Chinese Segmentation Plugin) | — (Solution) | U1 | missing | The Elasticsearch add-on that would provide 中文分词. A **Solution**; not part of the Requirement. | — |

Unverified definitions: none. Every definition above is grounded in the cited utterances. "文档页面 belongs to exactly one 版本" and "已下线 pages must not appear" are inferences from U7/U12 and are covered by Q2/Q4.

## Glossary delta

Entries to add under a new section `## Documentation search` (or a per-topic glossary). Format follows the domain-modeling skill.

**Docs Site（文档站）**:
The documentation website the Requirement is about: 文档页面 organised by 版本, with a 站内搜索.
_Avoid_: 站点, 网站, 文档系统

**Developer（开发者）**:
The person who reads the 文档站 to solve a problem in their own work; the user of 站内搜索.
_Avoid_: 社区开发者, 用户, 读者

**External Search Engine（搜索引擎）**:
A search engine outside the 文档站 that the Developer falls back to when 站内搜索 fails. Its results often point to 旧版本页面.
_Avoid_: 站外搜索, Google, 百度

**Site Search（站内搜索）**:
The search function inside the 文档站: the Developer enters a 查询 in the 搜索框 and gets 搜索结果.
_Avoid_: 搜索功能, 搜索系统, 搜索框 (when the whole function is meant)

**Search Box（搜索框）**:
The input field on the 文档站 where the Developer types a 查询.
_Avoid_: 搜索栏, 输入框

**Query（查询）**:
What the Developer types into the 搜索框: a sentence or a few words (U4).
_Avoid_: 关键词, 搜索词, 搜索内容

**Documentation Page（文档页面）**:
One page of the 文档站, belonging to one 版本 and having a 标题 and a 正文.
_Avoid_: 页面, 现在的页面, 文档

**Title（标题）** / **Body（正文）**:
The heading and the main text of a 文档页面; both are matched by 站内搜索.

**Version（版本）**:
A released version of the documented product. Every 文档页面 belongs to one 版本.
_Avoid_: 文档版本, 产品版本, vXX (when the concept is meant)

**Current Version（当前版本）**:
The 版本 the Developer has selected on the 文档站; when nothing is selected, the Latest Released Version.
_Avoid_: 正确版本, 所选版本, 默认版本

**Latest Released Version（最新发布版本）**:
The most recently released 版本; the default Current Version.

**Old-version Page（旧版本页面）**:
A 文档页面 whose 版本 is not the Current Version.
_Avoid_: 旧页面, 老版本, 过期页面

**Offline（下线）**:
Status of a 版本 or 文档页面 that is no longer published. Offline pages never appear in 搜索结果.
_Avoid_: 删除, 废弃, 过期, deprecated (until Q4 is answered)

**Target Page（目标页面）**:
The 文档页面 that satisfies the Developer's 查询. "找到" means the Target Page is visible on the First Page.
_Avoid_: 正确页面, 结果页, 解决页面

**Search Results（搜索结果）**:
The ranked list of 文档页面 the 站内搜索 returns for a 查询.
_Avoid_: 结果, 命中列表, 搜索页

**Top Results（排在前面）**:
The first five 搜索结果.
_Avoid_: 前五条, 首屏结果, 前几条

**First Page（第一页）**:
The first screen of 搜索结果, visible without paging or scrolling.
_Avoid_: 第一屏, 首屏, 第一页结果

**Matched Snippet（命中段落）**:
The portion of the 正文 that matched the 查询, shown inside the 搜索结果 so the Developer can judge the page without opening it.
_Avoid_: 摘要, snippet, 高亮, 命中文本

**Version Filter（版本筛选）**:
Restricting 搜索结果 to selected 版本. Default behaviour pending (Q5).
_Avoid_: 版本过滤, 版本切换, 按版本搜索

**Chinese Word Segmentation（中文分词）**:
Splitting Chinese text into words so that a 查询 can match a part of a sentence in 标题 or 正文.
_Avoid_: 分词, 切词, tokenizer (when the concept is meant)

**Search Response Time（搜索响应时间）**:
From 提交搜索 to the Target Page being visible on the First Page: at most ten seconds, and never slower than opening a normal 文档页面.
_Avoid_: 搜索延迟, 搜索性能, 响应时间

**Search Volume（搜索量）**:
The number of 查询 per day on the 文档站 (currently about 2,000, peaking on weekday mornings).
_Avoid_: 流量, QPS, 请求量

Not added to the glossary (Solution terms, owned by the Requirement Carrier): Elasticsearch 集群, 节点, 中文分词插件.

## Questions for the user

- **Q1 — 开发者**: "社区开发者" (U2) and "开发者" (U4, U11) are the same person, right? Is there any other reader of the 文档站 (e.g. internal staff, paying customers) whose search needs differ?
- **Q2 — 旧版本页面**: Is a 旧版本页面 simply any 文档页面 whose 版本 ≠ 当前版本, regardless of whether that 版本 is still supported? Or do you distinguish "supported old versions" from "unsupported old versions"?
- **Q3 — 正确版本**: In U5 "正确版本的页面" — does 正确版本 always mean the 当前版本 (as defined in U11), or could the correct answer sometimes live in another 版本?
- **Q4 — 下线**: What exactly does 下线 mean for a 版本 or 文档页面 — removed from the 文档站 entirely, hidden from navigation but still reachable by URL, or marked deprecated? Is there a list of 已下线 versions the search could use?
- **Q5 — 版本筛选 default**: U10 says "默认只搜当前版本"; U12 says 未下线 旧版本页面 may appear after 当前版本 pages. Which is the default when no 版本筛选 is applied: only 当前版本, or 当前版本 first with 未下线 旧版本页面 after?
- **Q6 — 十秒 vs 两秒**: U5/U14 give a ten-second budget for seeing the 目标页面 on the 第一页; U13 says results must not be slower than a normal 文档页面 (about two seconds). Is two seconds the actual ceiling for the 搜索结果 to appear, and ten seconds only the end-to-end budget including the Developer's reading? Which one should the System Specification state?
