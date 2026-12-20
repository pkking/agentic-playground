from: ontologist (round 1) | recorded by: framer | round: 1 | topic: docs-search

# Glossary delta — docs-search

Status: proposed, pending user confirmation (round 1, Ontologist pass 1).
Source: `teams/requirements-analysis/runs/docs-search/01-interview-notes.md` (U1–U15; U3 replaced by U8) and `teams/requirements-analysis/runs/docs-search/02-term-review.md` (round 1).

None of these entries has been merged into `GLOSSARY.md`. None of the docs-search domain terms existed in the glossary before this round; the only existing terms the user touches are **Solution** (U1), **Function** (Site Search is a Function) and the success-criterion concept, for which `GLOSSARY.md` has no entry and **Task Success Criterion** is proposed below. Entries marked `unverified` have no supporting user utterance for part of their definition. Every entry waits for the user's confirmation.

Proposed placement: a new section `## Docs search` in `GLOSSARY.md`.

## Term status summary (Ontologist, round 1)

| term | category | anchors | status |
|---|---|---|---|
| 社区开发者 / 开发者 (Community Developer) | user | U2, U4, U11 | missing → proposed |
| 文档站 (Docs Site) | shared | U1, U2, U4, U11 | missing → proposed |
| 站内搜索 / 搜索框 (Site Search) | shared | U2, U4, U8 | ambiguous → canonical 站内搜索 |
| 搜索引擎 (External Search Engine) | problem | U2 | missing → proposed |
| 标题 (Title) | problem | U8 | missing → proposed |
| 正文 (Body) | problem | U3, U8, U9 | missing → proposed |
| 整词匹配 (Whole-word Match) | problem | U8 | missing → proposed |
| 中文分词 (Chinese Word Segmentation) | problem | U1, U8 | missing → proposed |
| 文档页面 / 页面 (Doc Page) | problem | U2, U4, U5, U12, U13 | missing → proposed |
| 目标页面 / 解决页面 (Target Page) | shared | U4, U5, U14 | missing → proposed |
| 版本 (Version) | shared | U2, U4, U7, U10, U11, U12 | missing → proposed |
| 当前版本 (Current Version) | method | U4, U10, U11, U12 | missing → proposed |
| 最新发布版本 (Latest Released Version) | method | U11 | missing → proposed |
| 旧版本 / 旧版本的页面 (Old Version) | problem | U2, U7, U12 | missing → proposed |
| 下线 (Withdrawn Version) | problem | U7, U12 | missing → proposed, `unverified` |
| 搜索输入 / 一句话或几个词 (Query) | method | U4, U5 | missing → proposed |
| 版本筛选 (Version Filter) | method | U10, U12, U15 | ambiguous → canonical 版本筛选, `unverified` (U10 vs U12) |
| Elasticsearch 集群 + 中文分词插件 | method (Solution) | U1 | defined (glossary **Solution** applies; not a requirement) |
| 第一页 / 第一屏 (First Screen) | experience | U4, U5, U14 | missing → proposed, canonical 第一屏 |
| 排在前面 (Top Five) | experience | U7, U12 | missing → proposed |
| 十秒 (Ten-second Search-to-target Time) | experience | U5, U14 | missing → proposed |
| 搜索接口 / 搜索结果出来 (Search Response) | experience | U6, U13 | ambiguous → canonical 搜索响应时间 |
| 普通的文档页面 / 现在的页面 (Ordinary Doc Page Load Time) | experience | U6, U13 | missing → proposed |
| 两千次搜索 / 高峰 (Daily Search Volume, Peak) | experience | U6 | missing → proposed |
| 成功 / 十秒内找到 (Task Success Criterion) | experience | U5, U14 | missing → proposed |
| 最好的两项 (Optional Improvements) | experience | U9, U10, U15 | missing → proposed |
| 命中段落 (Hit Excerpt) | experience | U9, U15 | missing → proposed |

No `conflict` terms in this round. U10 vs U12 (Version Filter) is the one contradiction in the notes and is carried as `unverified`, not settled.

## Glossary delta

**Community Developer (社区开发者)**:
The user of the docs site: a developer who uses the project's documentation to solve a problem and who selects a version on the site.
_Avoid_: 用户, 访客

**Docs Site (文档站)**:
The public documentation web site that serves versioned doc pages to community developers and hosts the site search.
_Avoid_: 站内 (as a noun), 网站

**Site Search (站内搜索)**:
The Function of the docs site: it takes the developer's Query and returns matching Doc Pages, ranked by version.
_Avoid_: 搜索框 (when the function is meant), 搜索功能

**External Search Engine (搜索引擎)**:
A search engine outside the docs site that developers fall back to when Site Search fails, which often leads to Old Version pages.
_Avoid_: 站外搜索, Google

**Doc Page (文档页面)**:
One page of documentation, belonging to exactly one Version.
_Avoid_: 页面 (alone), 现在的页面

**Target Page (目标页面)**:
The Doc Page of the Current Version that solves the developer's problem.
_Avoid_: 解决页面, 正确页面, 正确版本的页面

**Title (标题)**:
The title of a Doc Page.

**Body (正文)**:
The main text of a Doc Page, excluding the Title.

**Hit Excerpt (命中段落)**:
The paragraph of Body text that matched the Query, shown in a search result so the developer can judge the page without opening it.
_Avoid_: 摘要, snippet, 高亮

**Query (搜索输入)**:
The text a developer types into the Site Search: a sentence fragment or a few words describing the problem.
_Avoid_: 关键词, 搜索词

**Version (版本)**:
A released version of the product that a Doc Page belongs to and that the developer can select on the docs site.

**Current Version (当前版本)**:
The Version the developer has selected on the docs site; when nothing is selected, the Latest Released Version.

**Latest Released Version (最新发布版本)**:
The most recently released Version; the default Current Version.

**Old Version (旧版本)**:
Any Version other than the Current Version, and the Doc Pages belonging to it.
_Avoid_: 过期页面, 老版本

**Withdrawn Version (下线)**:
A Version that has been removed from the docs site. Its Doc Pages do not appear in Site Search results. `unverified`
_Avoid_: 已下线版本, 下线页面

**Version Filter (版本筛选)**:
Restricting or ordering Site Search results by Version, with the Current Version as the default. `unverified` — U10 (search only the Current Version by default) and U12 (other versions' pages appear after the Current Version's) disagree.
_Avoid_: 按版本筛选, 版本过滤

**First Screen (第一屏)**:
The first screen of Site Search results, reached without scrolling or paging.
_Avoid_: 第一页, 首页

**Top Five (排在前面)**:
The first five results of a Site Search.

**Search Response Time (搜索响应时间)**:
The time from submitting a Query until results are shown to the developer. It must not exceed the Ordinary Doc Page Load Time.
_Avoid_: 搜索接口耗时, 接口时间

**Ordinary Doc Page Load Time (普通文档页面加载时间)**:
The time an ordinary Doc Page takes to open, about two seconds; the reference for Search Response Time.
_Avoid_: 现在的页面, 页面加载

**Daily Search Volume (每日搜索量)**:
The number of Site Searches per day, about 2,000, concentrated on weekday mornings; latency targets must hold at the morning peak.

**Ten-second Search-to-target Time (十秒)**:
The System Specification of a successful search: from submitting the Query until the Target Page is visible on the First Screen, excluding reading the page.

**Task Success Criterion (任务成功判据)**:
The criterion from the user's side by which one execution of a Requirement is judged a success. For docs search: within ten seconds, without paging, the Target Page of the Current Version is visible on the First Screen.
_Avoid_: 验收标准, 成功定义

**Optional Improvement (可选改进)**:
A Requester wish introduced with "最好", ranked below the Task Success Criterion. For docs search: Hit Excerpt (higher) and Version Filter (lower).
_Avoid_: 最好能, nice-to-have, 加分项

## Questions for the user (carried into the brief)

1. **Default version behaviour (U10 vs U12)**: when the developer has not changed the version filter, should the search return only Current Version pages, or also other versions' pages placed after the Current Version's pages?
2. **Withdrawn versions (U7, U12)**: should pages of a withdrawn version be excluded from results entirely, or merely never ranked in the top five?
3. **"Old version" relative to what (U12)**: if the developer selects an older version, do pages of newer versions count as "old" and get pushed back, or hidden?
4. **Two-second limit (U6 vs U13)**: does the limit apply to the results appearing on the developer's screen, or to the backend search API returning?
5. **Peak load (U6)**: what is the search rate at the weekday-morning peak (per minute or per second), if known?
6. **Elasticsearch cluster (U1)**: if a smaller setup met the ten-second and two-second targets, would the three-node cluster still be required, or is it open as a Solution?
7. **Segmentation failures (U8)**: can you give two or three real queries that failed to match a phrase inside a Chinese sentence, to use as acceptance examples?
8. **Hit excerpt (U9)**: should the excerpt highlight the matched words, or is the plain paragraph enough?
9. **Release scope (U15)**: if only one of Hit Excerpt and Version Filter can ship first, is it Hit Excerpt?
10. **Developer population (U2)**: do all developers search the same docs site, or do internal/contributor docs sit on a separate site?
