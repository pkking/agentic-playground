from: ontologist (round 1) | recorded by: framer | round: 1 | topic: docs-search-r2

# Glossary delta — docs-search-r2

Status: proposed, pending user confirmation (round 1, Ontologist pass 1). Not merged into `GLOSSARY.md`.
Source: `teams/requirements-analysis/runs/docs-search-r2/01-interview-notes.md` (U1–U15; U8 replaces U3) and `teams/requirements-analysis/runs/docs-search-r2/02-term-review.md` (round 1).

This file records the Ontologist's round-1 delta verbatim in substance. It supersedes any earlier delta file written for this topic under a different term review; where the two differ, `02-term-review.md` of this run is the source.

Glossary check (Ontologist): `GLOSSARY.md` contains only agent-team and requirements-analysis vocabulary; none of the docs-search domain terms are present, so every domain term below is `missing` unless the user uses it in two ways (`ambiguous`). The analysis vocabulary (Requester, Solution, Requirement, Function, System Specification) is `defined` and applies. No term is `conflict` in this round.

Three `ambiguous` pairs have a proposed canonical term and must be settled before their entries are merged: 目标页面 / 解决页面, 排在前面 / 前五条, 第一页 / 结果的第一屏. Entries marked _unverified_ rest on no utterance for the uncertain part and must not be merged before the user answers.

The only glossary term the user touches is **Solution** (U1: the Elasticsearch cluster and its segmentation plugin are a Solution, not part of the Requirement). No entry is proposed for it; it belongs to the Requirement Carrier.

## Term status (Ontologist, round 1)

| term | anchors | status | note |
|---|---|---|---|
| 文档站 (Docs Site) | U1, U2, U4, U11 | missing → proposed | _unverified_: how versions are selected; whether old versions are served from the same site |
| 开发者 / 社区开发者 (Developer) | U2, U4, U11 | missing → proposed | 社区开发者 (U2) and 开发者 (U4, U11) treated as the same role — to confirm |
| 站内搜索 (Site Search) | U2, U3, U8 | missing → proposed | anchor U3 is replaced by U8 |
| 搜索引擎 (External Search Engine) | U2 | missing → proposed | |
| 搜索框 (Search Box) | U3, U4, U8 | missing → proposed | anchor U3 is replaced by U8 |
| 查询 (Query) | U4 | missing → proposed | |
| 标题 (Title) | U3, U8 | missing → proposed | anchor U3 is replaced by U8 |
| 正文 (Body) | U3, U8 | missing → proposed | anchor U3 is replaced by U8 |
| 整词匹配 (Whole-word Match) | U8 | missing → proposed | |
| 中文分词 (Chinese Word Segmentation) | U1, U8 | missing → proposed | |
| 文档页面 (Page) | U2, U4, U7, U13 | missing → proposed | |
| 版本 (Version) | U2, U4, U5, U7, U10, U11, U12 | missing → proposed | |
| 当前版本 (Current Version) | U4, U10, U11, U12 | missing → proposed | |
| 最新发布版本 (Latest Released Version) | U11 | missing → proposed | |
| 旧版本 (Old Version) | U2, U7, U12 | missing → proposed | |
| 下线 (Offline) | U7, U12 | missing → proposed | _unverified_: what Offline means in practice |
| 目标页面 / 解决页面 (Target Page) | U4, U5 | ambiguous → canonical 目标页面 | 解决页面 (U4) read as the same thing |
| 搜索结果 (Search Results) | U7, U9, U13 | missing → proposed | |
| 排在前面 / 前五条 (Top Results) | U7, U12 | ambiguous → canonical 前五条 | 排在前面 (U7) defined by U12 |
| 第一页 / 结果的第一屏 (First Screen) | U5, U14 | ambiguous → canonical 结果首屏 | 第一页 and 第一屏 are the same thing (U14) |
| 命中段落 (Hit Excerpt) | U9 | missing → proposed | higher priority than Version Filter (U15) |
| 版本筛选 (Version Filter) | U10 | missing → proposed | lower priority than Hit Excerpt (U15) |
| 搜索接口 (Search API) | U6 | missing → proposed | _unverified_: whether the ~2 s budget applies to the API call alone or to results on screen |
| 搜索量 (Search Volume) | U6 | missing → proposed | about 2,000/day, weekday-morning peak |
| 任务成功 (Task Success) | U5, U14 | missing → proposed | |
| Elasticsearch 集群 / 中文分词插件 | U1 | defined (glossary: Solution) | a Solution the Requester proposes; not part of the Requirement |

## Glossary delta (proposed)

**Docs Site (文档站)**:
The documentation web site the team publishes, read by developers, with a search box and version selection.
_Avoid_: documentation site, docs portal

**Developer (开发者)**:
The reader of the Docs Site: a community developer who hits a problem and searches the site for the Target Page.
_Avoid_: 社区开发者 (as a separate role), user (when the reader is meant)

**Site Search (站内搜索)**:
The search function of the Docs Site: the developer types a Query into the Search Box and gets Search Results.
_Avoid_: 站内检索, search functionality

**External Search Engine (搜索引擎)**:
A search engine outside the Docs Site that developers fall back to when Site Search fails.
_Avoid_: 搜索引擎 (when the site's own search is meant)

**Search Box (搜索框)**:
The text input on the Docs Site where the developer enters the Query.
_Avoid_: 搜索栏, search field

**Query (查询)**:
What the developer types into the Search Box: a sentence or a few words describing the problem.
_Avoid_: 关键词, search text, 搜索词

**Title (标题)**:
The heading of a documentation Page; matched by Site Search.
_Avoid_: heading, page name

**Body (正文)**:
The text content of a documentation Page below the Title; matched by Site Search.
_Avoid_: content, 文章内容

**Whole-word Match (整词匹配)**:
The current matching mode: a Query must equal a complete word in the Title or Body; a part of a sentence does not match.
_Avoid_: exact match, full-word match

**Chinese Word Segmentation (中文分词)**:
Splitting Chinese text (Query, Title, Body) into words so that a phrase inside a sentence can be matched.
_Avoid_: 分词 (alone), tokenizer, Chinese analyzer

**Page (文档页面)**:
A single documentation page on the Docs Site, belonging to one Version.
_Avoid_: 文档 (when a page is meant), article

**Version (版本)**:
A released version of the documented product; every Page belongs to one Version.
_Avoid_: 文档版本, release

**Current Version (当前版本)**:
The Version the developer has selected on the Docs Site; when none is selected, the Latest Released Version.
_Avoid_: 所选版本, selected version

**Latest Released Version (最新发布版本)**:
The most recently released Version; the default Current Version.
_Avoid_: newest version, default version

**Old Version (旧版本)**:
Any Version other than the Current Version. Its pages may appear in Search Results only if not Offline, and only after Current Version pages (U12).
_Avoid_: 历史版本, previous version

**Offline (下线)** — _unverified_:
A Version whose pages are no longer published on the Docs Site; such pages must not appear in Search Results. The user has not said what Offline means in practice.
_Avoid_: deprecated, removed, retired

**Target Page (目标页面)** — canonical of 目标页面 / 解决页面 (ambiguous):
The Page that actually solves the developer's problem, for the Current Version. Canonical: 目标页面 (U5); 解决页面 (U4) is the same thing.
_Avoid_: 解决页面, correct page, right page

**Search Results (搜索结果)**:
The ranked list of Pages returned for a Query.
_Avoid_: 结果列表, hits

**Top Results (前五条)** — canonical of 排在前面 / 前五条 (ambiguous):
The first five entries of the Search Results.
_Avoid_: 排在前面, top 5, first results

**First Screen (结果首屏)** — canonical of 第一页 / 结果的第一屏 (ambiguous):
The first screenful of Search Results, with no scrolling or paging. 第一页 and 第一屏 are the same thing (U14).
_Avoid_: 第一页, 第一屏, first page

**Hit Excerpt (命中段落)**:
The paragraph of the Body that matched the Query, shown in the Search Results so the developer can judge relevance without opening the Page.
_Avoid_: 命中片段, snippet, highlight, 摘要

**Version Filter (版本筛选)**:
Restricting Search Results to one Version, by default the Current Version only.
_Avoid_: 按版本过滤, version selector

**Search API (搜索接口)**:
The back-end call that produces Search Results.
_Avoid_: 搜索服务, search endpoint

**Search Volume (搜索量)**:
The number of searches on the Docs Site per day (about 2,000), concentrated in weekday-morning peaks.
_Avoid_: 流量, QPS (unless a per-second figure is meant)

**Task Success (任务成功)**:
The developer sees the Target Page for the Current Version on the First Screen within ten seconds of submitting the Query, without paging; clicking through and reading are not counted.
_Avoid_: 成功标准, acceptance criteria, success metric

No entry is proposed for **Elasticsearch 集群 / 中文分词插件** (U1): it is a Solution and belongs to the Requirement Carrier.

## Questions for the user (carried into the brief)

1. U10 says "默认只搜当前版本", but U12 says pages of Old Versions that are not Offline may appear after Current Version pages. Which is it: does the default search return only Current Version pages, or Current Version pages first and then Old Version pages?
2. U7 says Offline Old Version pages must not be "排在前面", while U12 implies Offline pages do not appear at all. Should Offline pages ever appear in results? And what does 下线 mean in practice (page removed, hidden from navigation, or marked deprecated)?
3. Is the ~2 s limit (U6, U13) for the Search API response or for the results appearing on screen?
4. Are 社区开发者 (U2) and 开发者 (U4, U11) the same audience, or do internal developers also use the Docs Site?
5. How does a developer "选中" a Version on the Docs Site (U11)? Is the selection per visit, per session, or persisted?
6. U1 proposes an Elasticsearch cluster with a Chinese segmentation plugin. Is that a fixed decision, or is it open whether the Requirement (U5) can be met another way?
