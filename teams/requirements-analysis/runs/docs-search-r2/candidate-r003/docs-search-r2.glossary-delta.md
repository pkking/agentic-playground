# Glossary delta — docs-search-r2

Status: proposed, pending user confirmation (round 1, Ontologist pass 1).
Source: `teams/requirements-analysis/runs/docs-search-r2/02-term-review.md` (round 1).
First delta for this topic. None of these entries has been merged into `GLOSSARY.md`. `GLOSSARY.md` contains only agent-team and requirements-analysis meta terms (**Requirement**, **Function**, **System Specification**, **Solution**, **Requester**, …), which are used as defined and are not changed here. Every entry below is a documentation-site / search term that is `missing` or `ambiguous` in the Ontologist's table; there are no `conflict` entries this round. Every entry is proposed and waits for the user's confirmation.

Provenance notes:
- The person speaking in U1–U15 is the **Requester** (the documentation-site owner). The user of the requirement is the **社区开发者**, never a member of the Requester's team.
- U3 was replaced by U8; no definition rests on U3.
- U1 (Elasticsearch 集群, 三个节点, 中文分词插件, 部署) is the Requester's Solution. The Ontologist ruled these are not business terms and they are **not** entered here; they appear only in the quoted opening utterance of the brief.
- U6 ("搜索接口") is read with U13 as a constraint on **站内搜索** as the developer experiences it (results appearing), not on a backend interface.
- Two time terms have unverified names (**结果出来时间**, **找到目标页面时间**); they are marked `name unverified`. **旧版本**, **下线页面** and **版本筛选** have one unverified part each and are marked `unverified`.
- Anchors are utterance numbers in `teams/requirements-analysis/runs/docs-search-r2/01-interview-notes.md`.

## Glossary delta

Section: `## Documentation-site search`

**文档站** (shared):
The product documentation site the Requester's team publishes, read by community developers, with one set of pages per version and a version selector.
_Avoid_: docs, site, 产品文档 (when the site is meant)
Anchors: U1, U2, U4, U11

**社区开发者** (user):
The external developer who reads the 文档站 to solve a problem with the product; never a member of the team that maintains the documentation.
_Avoid_: 开发者 (alone), user, 用户
Anchors: U2, U4, U9, U11

**文档页面** (shared):
One page of the 文档站. A **普通文档页面** is an ordinary content page; it is the latency reference (about two seconds to open). "现在的页面" means the same ordinary page.
_Avoid_: 现在的页面, 页面 (alone), article
Anchors: U4, U7, U12, U13

**版本** (shared):
A published release of the product; the 文档站 holds a set of 文档页面 for each and lets the developer select one.
_Avoid_: release, 发行版
Anchors: U2, U4, U5, U7, U10, U11, U12

**当前版本** (method):
The 版本 the developer has selected on the 文档站; when nothing is selected, the 最新发布版本. Search results are judged against it.
_Avoid_: selected version, 所选版本
Anchors: U4, U10, U11, U12

**最新发布版本** (shared):
The most recently published 版本; the default for 当前版本. `unverified` (Q2: whether pre-release or in-development versions count).
_Avoid_: latest, 最新版
Anchors: U11

**旧版本** (shared) – `unverified` (Q2: reference point):
A 版本 other than the 当前版本 (U12 wording) or other than the 最新发布版本 (U2 wording). Its pages are either 下线页面 or still online.
_Avoid_: old version, 历史版本, 过期版本
Anchors: U2, U7, U12

**下线页面** (shared) – `unverified` (Q1: what 下线 means in practice; whether such pages may appear beyond the 前五条):
A 文档页面 of an 旧版本 that the team has withdrawn from the 文档站. It must never 排在前面.
_Avoid_: deprecated page, 过期页面, 失效页面
Anchors: U7, U12

**版本筛选** (method) – `unverified` (Q3: which choices it offers; must vs. nice-to-have):
An explicit choice of which 版本 the 站内搜索 covers; without it only the 当前版本 is searched. Lower priority than 命中段落 (U15).
_Avoid_: version filter, 版本过滤
Anchors: U10, U12, U15

**站内搜索** (method):
The search inside the 文档站: the developer submits a 查询 and receives a ranked 搜索结果 list of 文档页面.
_Avoid_: 搜索功能, 搜索接口 (when the search as a whole is meant), search
Anchors: U2, U6, U8, U9, U13

**搜索框** (method):
The text input of the 站内搜索 where the developer types the 查询.
_Avoid_: 搜索栏, 输入框
Anchors: U4, U8

**查询** (method) – `name unverified` (Q5: whether English identifiers, error messages or code symbols are also 查询):
What the developer types into the 搜索框: a fragment of a sentence or a few words. A 查询 that is part of a sentence in the 标题 or 正文 must still find the page.
_Avoid_: keyword, 关键词, 搜索词, 问题 (when the typed text is meant)
Anchors: U4, U5, U8, U14

**搜索引擎** (method):
An external web search engine that developers fall back to when 站内搜索 fails; its results often lead to 旧版本 pages. Named as the current workaround, not as a requirement.
_Avoid_: Google, 百度, 外部搜索
Anchors: U2

**标题** (problem):
The title of a 文档页面; one of the two fields the 站内搜索 matches against.
_Avoid_: heading, name
Anchors: U8

**正文** (problem):
The body text of a 文档页面; the second field matched, and the field a 命中段落 is taken from.
_Avoid_: content, 内容, body
Anchors: U8, U9

**整词匹配** (problem):
The current matching mode of the 站内搜索: a 查询 matches only a complete word, so part of a sentence finds nothing. Describes the defect, not a requirement.
_Avoid_: whole-word match, 精确匹配
Anchors: U8

**中文分词** (problem):
Splitting Chinese running text into words so that queries can match parts of a sentence. A Solution-level means named by the Requester (and blamed by them in U8 for the defect); the requirement is stated in terms of 查询 matching, not of segmentation, and the brief does not use this term in a Requirement or Function statement.
_Avoid_: 分词器, tokenizer, 中文分析器
Anchors: U1, U8

**搜索结果** (shared):
The ranked list of 文档页面 that the 站内搜索 returns for a 查询, shown in screens; the developer judges relevance from the list without opening pages.
_Avoid_: results, 命中列表, result list
Anchors: U7, U9, U12, U13, U14

**目标页面** (experience):
The 文档页面 of the 当前版本 whose content resolves the problem the developer searched for. Who decides that a page is the 目标页面 is Q6.
_Avoid_: 解决页面, 正确版本的页面, 想要的内容, 答案页面
Anchors: U4, U5, U14

**第一屏** (experience):
The first screen of 搜索结果, reached without 翻页. The 目标页面 must be visible there. Whether scrolling within the first page is allowed is Q8.
_Avoid_: 第一页, 首页, first page
Anchors: U4, U5, U14

**翻页** (experience):
Moving past the 第一屏 to later results; finding the 目标页面 must not require it.
_Avoid_: paging, 分页, 下一页
Anchors: U5

**排在前面** (experience):
Being among the first five entries of the 搜索结果. 下线页面 must never 排在前面; 旧版本 pages never 排在前面 of 当前版本 pages (they follow them).
_Avoid_: 前五条 (as the relation), 置顶, top results
Anchors: U7, U12

**命中段落** (experience):
The passage of a page's 正文 that matched the 查询, shown inside the 搜索结果 entry so the developer can judge relevance without opening the page. Higher priority than 版本筛选.
_Avoid_: 命中的那一段正文, 摘要, snippet, 高亮
Anchors: U9, U15

**结果出来时间** (experience) – `name unverified` (Q7):
From submitting a 查询 to the 搜索结果 being visible. Must not exceed the time to open a 普通文档页面 (about two seconds).
_Avoid_: 响应时间, latency, 搜索接口耗时
Anchors: U6, U13

**找到目标页面时间** (experience) – `name unverified` (Q7, Q8):
From submitting a 查询 to the 目标页面 being visible on the 第一屏, excluding clicking into and reading it. At most ten seconds.
_Avoid_: 十秒 (alone), 搜索耗时, search time
Anchors: U5, U14

**搜索量** (shared):
The number of 站内搜索 queries per day (currently about 2,000, peaking on weekday mornings). Expected growth is Q9.
_Avoid_: 流量, QPS, PV
Anchors: U6

## Not entered (Solution terms)

**Elasticsearch 集群**, **节点** ("三个节点"), **中文分词插件**, **部署** (U1) are the Requester's Solution, not business terms. They are quoted only in the brief's opening utterance and belong to the Requirement Carrier.

## Open questions carried by this delta

- Q1 下线页面 — meaning of 下线; appearance beyond 前五条.
- Q2 旧版本 / 最新发布版本 — reference point; pre-release versions.
- Q3 版本筛选 — choices offered; must vs. nice-to-have.
- Q5 查询 — Chinese only, or also English identifiers / error messages / code symbols.
- Q6 目标页面 — who decides; several allowed.
- Q7 结果出来时间 / 找到目标页面时间 — confirm both constraints; on-screen vs. backend.
- Q8 第一屏 — scrolling within the first page allowed.
- Q9 搜索量 — expected growth.
