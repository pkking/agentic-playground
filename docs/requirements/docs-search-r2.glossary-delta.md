from: ontologist (round 1) | recorded by: framer | round: 1 | topic: docs-search-r2

# Glossary delta — docs-search-r2

Status: proposed, pending user confirmation (round 1, Ontologist pass 1).
Source: `teams/requirements-analysis/runs/docs-search-r2/01-interview-notes.md` (U1–U15; U8 replaces U3) and `teams/requirements-analysis/runs/docs-search-r2/02-term-review.md` (round 1).

None of these entries has been merged into `GLOSSARY.md`. The Ontologist checked 26 business terms against `GLOSSARY.md` (Agent Team Improvement + Requirements Analysis sections): 0 `conflict` (the glossary's requirement vocabulary is English and does not overlap the user's Chinese domain words; the user says 开发者, not 用户, so the glossary's _Avoid_ on "User" is respected). 1 `ambiguous` pair must be settled before the entries for 目标页面, 问题, 第一屏 and 搜索接口 are merged. Entries marked `unverified` rest on no utterance for the uncertain part and must not be merged before the user answers.

The only glossary terms the user touches are **Solution** and **Requirement Carrier** (U1: the Elasticsearch cluster and its plugin are a Solution, not a requirement term; no entry is proposed for it) and **XY Problem** (U1 is a Solution-first utterance).

Proposed placement: a new section `## Docs search` in `GLOSSARY.md`. Names in English are the Ontologist's proposals; the Chinese term is the user's own word.

## Term status summary (Ontologist, round 1)

| term | category | anchors | status |
|---|---|---|---|
| 文档站 (Docs Site) | shared | U1, U2, U4, U11 | missing → proposed |
| 社区开发者 (Community Developer) | user | U2, U4, U11 | missing → proposed |
| 搜索引擎 (External Search Engine) | problem | U2 | missing → proposed |
| 搜索框 (Search Box) | problem | U3, U8 | missing → proposed (U3 replaced by U8; anchor to be re-checked) |
| 站内搜索 / 搜索 (Site Search) | method | U2, U5, U6, U8, U9, U10 | missing → proposed |
| 搜索词 (Query) | method | U4, U8, U14 | missing → proposed |
| 问题 (Developer's Problem) | problem | U2, U4, U5 | ambiguous → canonical 开发者的问题; U5's "输入问题" means the typed text (Q6) |
| 标题 (Title) | problem | U3, U8 | missing → proposed (U3 replaced by U8; anchor to be re-checked) |
| 正文 (Body Text) | problem | U3, U8, U9 | missing → proposed (U3 replaced by U8; anchor to be re-checked) |
| 整词匹配 (Whole-word Matching) | problem | U8 | missing → proposed |
| 中文分词 (Chinese Word Segmentation) | problem | U1, U8 | missing → proposed |
| 文档页面 (Doc Page) | method | U7, U11, U12, U13 | missing → proposed |
| 页面 (page, bare) | — | U4, U5, U7, U12, U13 | ambiguous → always qualify as 文档页面 or 目标页面 |
| 版本 (Version) | method | U2, U4, U5, U7, U10, U11, U12 | missing → proposed |
| 最新发布版本 (Latest Released Version) | method | U11 | missing → proposed |
| 当前版本 (Current Version) | method | U4, U10, U11, U12 | missing → proposed |
| 旧版本 (Old Version) | problem | U2, U7, U12 | missing → proposed, `unverified` (Q1) |
| 下线 (Taken Offline) | problem | U7, U12 | missing → proposed, `unverified` (Q2) |
| 目标页面 (Target Page) | shared | U2, U4, U5, U14 | ambiguous → canonical 目标页面 |
| 搜索结果 (Search Results) | experience | U6, U7, U9, U12, U13 | missing → proposed |
| 排在前面 (At the Front) | experience | U7, U12 | missing → proposed |
| 第一屏 (First Screen) | experience | U5, U14 | ambiguous → canonical 第一屏; avoid 第一页 (Q5) |
| 命中段落 (Matched Passage) | experience | U9, U15 | missing → proposed |
| 版本筛选 (Version Filter) | experience | U10, U15 | missing → proposed (Q8) |
| 搜索接口 / 搜索结果出来 (Search Response) | experience | U6, U13 | ambiguous → canonical 搜索结果出来, `unverified` (Q4) |
| 十秒 (Ten Seconds) | experience | U5, U14 | missing → proposed |
| 高峰 (Peak) | experience | U6 | missing → proposed |
| 任务成功 (Task Success) | shared | U5, U14 | missing → proposed |
| Elasticsearch 集群 (Elasticsearch cluster) | solution (out of scope) | U1 | defined in the glossary's sense as a **Solution**; no entry proposed (Q7) |

No `conflict` terms in this round. U10 (default: search only the 当前版本) and U12 (old-version pages may appear behind 当前版本 pages) are both carried as the user said them; Q8 asks how they combine. The status is not settled by this delta.

## Glossary delta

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

**Old Version (旧版本)** — `unverified` (Q1):
A version other than the current version. Its pages may appear in search results only behind all current-version pages, and only if they are not taken offline.
_Avoid_: 历史版本, 过期版本, previous version

**Taken Offline (下线)** — `unverified` (Q2):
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

**Search Response (搜索结果出来)** — `unverified` (Q4):
The moment the search results are shown to the developer, bounded by the opening time of an ordinary doc page (about two seconds).
_Avoid_: 搜索接口 (unless Q4 confirms the API is the measured thing), response time

**Peak (高峰)**:
The period of concentrated search volume on the docs site: weekday mornings.
_Avoid_: 高峰期, 峰值, peak hours

**Task Success (任务成功)**:
After entering a query, the target page is visible on the first screen within ten seconds, without paging. Time spent reading after clicking does not count.
_Avoid_: 成功 (unqualified), 找到结果

No entry is proposed for **Elasticsearch 集群**: it is a Solution and belongs to the Requirement Carrier, per the glossary's _Solution_ entry.

## Questions for the user (carried into the brief)

1. **旧版本 relative to what?** (Q1) If the developer selects an older version as the current version, are pages of the newest release "旧版本页面"? Or is 旧版本 fixed as "every version except the 最新发布版本"?
2. **下线的粒度.** (Q2) Is 下线 a status of a whole version, or can single pages be taken offline? Are 下线 pages still reachable by direct URL? Should they be excluded from results entirely (U12) or merely never 排在前面 (U7)?
3. **整词匹配 failure example.** (Q3) In U8, is "一句话里的一部分" a part of the typed 搜索词, or a part of the sentence in the page 正文? Please give one real query that fails today and the page it should have found.
4. **What is measured for latency?** (Q4) Is the limit (≈2 s) on the 搜索接口 (U6) or on the results being visible on screen (U13)?
5. **第一屏 and 前五条.** (Q5) Can five results be shown on one screen on the devices developers use? Is any scrolling or paging acceptable within the "第一页"?
6. **Two meanings of 问题.** (Q6) Confirm that U5's "输入问题" means the typed 搜索词, and that the developer's problem is what they are trying to fix.
7. **Is the Elasticsearch cluster decided?** (Q7) Is the three-node cluster with the Chinese segmentation plugin a fixed constraint for the Requirement Carrier, or an option the analysis should question?
8. **Ordering across versions.** (Q8) Must every 当前版本 page rank above every old-version page regardless of relevance? When the 当前版本 has no matching page, may old-version pages occupy the front five? How does this combine with U10's "默认只搜当前版本"?
