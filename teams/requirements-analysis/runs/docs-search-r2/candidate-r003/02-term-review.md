from: ontologist | to: framer, interviewer | round: 1 | pass: 1

## Term review

Glossary checked: `GLOSSARY.md`. It contains only agent-team improvement and requirements-analysis meta terms (Requirement, Function, System Specification, Solution, Requester, XY Problem, …). No documentation-site or search term is in it, so there is no `conflict` status; every domain term is `missing` or `ambiguous`. The analysis vocabulary is `defined` and is used below as-is: the person speaking in U1–U15 is the **Requester** (the documentation-site owner, "我们文档站" U1, "对我来说" U5), not the end user; the end user is the **社区开发者**.

U3 is withdrawn (replaced by U8) and is not used as an anchor anywhere below.

Categories: `user` · `problem` · `method` · `experience` · `shared`

| term | anchors | status | category | proposed definition | question for user |
|---|---|---|---|---|---|
| 文档站 | U1, U2, U4, U11 | missing | shared | The product documentation site the Requester's team publishes, read by community developers, with one set of pages per version and a version selector. | — |
| 社区开发者 / 开发者 | U2, U4, U9, U11 | ambiguous | user | Canonical: **社区开发者**. The external developer who reads the documentation site to solve a problem with the product. "开发者" in U4/U9/U11 is the same person, never a member of the Requester's team. | — |
| 文档页面 / 普通的文档页面 / 现在的页面 | U4, U7, U12, U13 | ambiguous | shared | Canonical: **文档页面**. One page of the documentation site. **普通文档页面** is the ordinary content page, used only as the latency reference: about two seconds to open (U13). "现在的页面" (U6, U13) means the same ordinary page. | Q4 |
| 版本 | U2, U4, U5, U7, U10, U11, U12 | missing | shared | A published release of the product; the documentation site holds a set of 文档页面 for each and lets the developer select one. | — |
| 当前版本 | U4, U10, U11, U12 | missing | method | The version the developer has selected on the 文档站; when nothing is selected, the 最新发布版本 (U11). Search results are judged against this version. | — |
| 最新发布版本 | U11 | missing | shared | The most recently published 版本; the default for 当前版本 when the developer has not selected one. | Q2 |
| 旧版本 | U2, U7, U12 | ambiguous | shared | _Unclear reference point._ A 版本 other than 当前版本 (U12 wording) or other than 最新发布版本 (U2 wording). Its pages are either 下线页面 or still online. | Q2 |
| 下线页面 / 已经下线的旧版本页面 | U7, U12 | missing | shared | A 文档页面 of an 旧版本 that the team has withdrawn from the documentation site (U7). Must not 排在前面 (U7). U12 only says what happens to old pages that are _not_ 下线. | Q1 |
| 版本筛选 | U10, U12, U15 | ambiguous | method | An explicit choice of which 版本 the 站内搜索 covers. Without it only 当前版本 is searched (U12). U12 suggests the choice _widens_ the scope to 旧版本; U10's wording ("按版本筛选") could also mean narrowing to one version. Lower priority than 命中段落 (U15). | Q3 |
| 站内搜索 / 搜索功能 / 搜索接口 | U2, U6, U8, U9, U13 | ambiguous | method | Canonical: **站内搜索**. The search inside the 文档站: the developer submits a 查询 and gets a ranked 搜索结果 list. "搜索功能" (U9) is the same thing. "搜索接口" (U6) is the backend call behind it; U13 ("搜索结果出来不能比它慢") shows the latency constraint is on the results appearing for the developer, so the spec belongs to 站内搜索 as experienced, not to the interface. | Q7 |
| 搜索框 | U4, U8 | missing | method | The text input of the 站内搜索 where the developer types the 查询. | — |
| 查询 / 一句话或几个词 / 输入的问题 | U4, U5, U8, U14 | missing | method | _Name unverified_ — the user says "输入一句话或几个词", "输入问题". What the developer types into the 搜索框: a fragment of a sentence or a few words. U8 requires that a query which is only part of a sentence in 标题 or 正文 still finds the page. | Q5 |
| 搜索引擎 (站外) | U2 | missing | method | An external web search engine that developers fall back to when 站内搜索 fails; its results often lead to 旧版本 pages (U2). Named as the current workaround, not as a requirement. | — |
| 标题 | U8 | missing | problem | The title of a 文档页面; one of the two fields the 站内搜索 matches against. Part-of-sentence queries currently fail on it too (U8). | — |
| 正文 | U8, U9 | missing | problem | The body text of a 文档页面; the second field matched, and the field a 命中段落 is taken from. | — |
| 整词匹配 | U8 | missing | problem | The current matching mode of the 站内搜索: a 查询 matches only a complete word in 标题 or 正文, so part of a sentence finds nothing. The Requester's description of the defect, not a requirement. | — |
| 中文分词 | U1, U8 | missing | problem | Splitting Chinese running text into words so queries can match parts of a sentence. _Solution-level term_: U1 names a plugin for it, U8 blames it for the defect. The requirement-level statement is "part of a sentence in 标题/正文 must find the page" (U8); 中文分词 itself stays out of the Requirement/Function. | — |
| 搜索结果 / 结果 | U7, U9, U12, U13, U14 | missing | shared | The ranked list of 文档页面 the 站内搜索 returns for a 查询, shown in screens; the developer judges relevance from the list without opening pages (U9). | — |
| 目标页面 / 解决页面 / 正确版本的页面 | U4, U5, U14 | ambiguous | experience | Canonical: **目标页面**. The 文档页面 of the 当前版本 whose content resolves the problem the developer searched for (U4 "解决页面", U5 "正确版本的页面" are the same thing). | Q6 |
| 第一页 / 第一屏 | U4, U5, U14 | ambiguous | experience | Canonical: **第一屏**. The first screen of 搜索结果, reached without 翻页 (U5); U14 defines 第一页 as exactly this. The 目标页面 must be visible there. | Q8 |
| 翻页 | U5 | missing | experience | Moving past the 第一屏 to later results. Finding the 目标页面 must not require it (U5). | — |
| 排在前面 / 前五条 | U7, U12 | ambiguous | experience | Canonical: **排在前面**. Being among the first five entries of the 搜索结果 (U12's definition). 下线页面 and (unfiltered) 旧版本 pages must not 排在前面 of 当前版本 pages (U7, U12). | — |
| 命中段落 / 命中的那一段正文 | U9, U15 | ambiguous | experience | Canonical: **命中段落**. The passage of a page's 正文 that matched the 查询, shown inside the 搜索结果 entry so the developer can judge relevance without opening the page (U9). Higher priority than 版本筛选 (U15). | — |
| 结果出来时间 | U6, U13 | missing | experience | _Name unverified_ — the user says "搜索结果出来". From submitting a 查询 to the 搜索结果 being visible. Must not exceed the time to open a 普通文档页面, about two seconds (U13). | Q7 |
| 找到目标页面时间 / 十秒 | U5, U14 | missing | experience | _Name unverified_ — the user says "十秒内…找到". From submitting a 查询 to the 目标页面 being visible on the 第一屏, excluding clicking into and reading it. At most ten seconds. | Q7, Q8 |
| 搜索量 | U6 | missing | shared | The number of 站内搜索 queries per day, currently about 2,000, concentrated on weekday mornings (U6). Capacity constraint for the 站内搜索. | Q9 |

Solution terms in U1 that are not business terms and do not belong in the glossary: **Elasticsearch 集群**, **节点** ("三个节点"), **中文分词插件**, **部署**.

## Statement classification

Class per statement, not per utterance. "Context" marks a statement that is neither Requirement, Function, System Specification nor Solution (user, problem, definition, priority).

| utterance | statement | class | note |
|---|---|---|---|
| U1 | 需要部署一套 Elasticsearch 集群，三个节点，加中文分词插件 | Solution | Entire utterance. XY Problem risk: the Requester opens with the Solution; the Requirement behind it appears only in U2/U4/U5/U8. |
| U2 | 文档站是给社区开发者用的 | Context – user | Defines the user. |
| U2 | 在站内找不到想要的内容 | Context – problem | The problem; not yet a requirement. |
| U2 | 只能跑去搜索引擎搜，经常搜到旧版本的页面 | Context – problem | Current workaround and its cost. |
| U3 | (whole utterance) | — | Withdrawn, replaced by U8. |
| U4 | 遇到问题时打开文档站 | Requirement | Start of the user's scenario. |
| U4 | 在搜索框里输入一句话或几个词 | Requirement → Function | Function: the 查询 may be a sentence fragment or a few words. |
| U4 | 希望第一页就能看到和当前版本对应的解决页面 | Requirement → Function | Function: the 目标页面 of 当前版本 appears on the 第一屏. |
| U4 | 点进去就能解决 | Requirement | Outcome of the scenario. |
| U5 | 输入问题后十秒内 | System Specification | 找到目标页面时间 ≤ 10 s (window fixed in U14). Success criterion of the Requester. |
| U5 | 不用翻页 | System Specification | Target on 第一屏; also a Function of ranking. |
| U5 | 就能找到正确版本的页面 | Function | Result is the 目标页面 (当前版本). |
| U6 | 每天大概两千次搜索 | System Specification | Load (搜索量). |
| U6 | 高峰集中在工作日上午 | System Specification | Load pattern. |
| U6 | 搜索接口不能比现在的页面慢 | System Specification | 结果出来时间 ≤ 普通文档页面 open time; baseline fixed in U13. |
| U7 | 搜索结果不能把已经下线的旧版本页面排在前面 | Function | Ranking rule: no 下线页面 among the 前五条. |
| U8 | 现在的搜索框是按整词匹配正文 | Context – problem | Current behaviour; contains a Solution-level cause (whole-word matching). |
| U8 | 中文分词做得不对，所以一句话里的一部分搜不到；标题也是一样 | Context – problem | Problem: part-of-sentence 查询 must find pages in 正文 and 标题. "中文分词做得不对" is the Requester's causal hypothesis (Solution level), not a verified finding. |
| U9 | 最好结果里能直接显示命中的那一段正文 | Function | Nice-to-have (最好): 命中段落 in the 搜索结果. |
| U9 | 这样开发者不用逐个点开就能判断是不是自己要的 | Context – experience | Purpose of the 命中段落. |
| U10 | 最好能按版本筛选 | Function | Nice-to-have (最好): 版本筛选. |
| U10 | 默认只搜当前版本 | Function | Default scope. U12 restates it as a rule; whether it is must or nice-to-have is Q3. |
| U11 | 当前版本就是开发者在文档站上选中的版本；没选的时候默认是最新发布版本 | Context – definition | Defines 当前版本. |
| U12 | 没有做版本筛选时只搜当前版本 | Function | Default scope (same as U10's second half). |
| U12 | 做了筛选之后，没有下线的旧版本页面可以出现，排在当前版本页面的后面 | Function | Ranking rule after 版本筛选: non-下线 旧版本 pages may appear, but not 排在前面 of 当前版本 pages. Silent on 下线页面. |
| U12 | 排在前面指结果的前五条 | Context – definition | Defines 排在前面. |
| U13 | 现在的页面指普通的文档页面，打开大概两秒 | Context – definition | Fixes the latency baseline: ≈ 2 s. |
| U13 | 搜索结果出来不能比它慢 | System Specification | 结果出来时间 ≤ ≈ 2 s. |
| U14 | 十秒是从提交搜索到在第一页看到目标页面，不含点进去阅读；第一页就是结果的第一屏 | Context – definition | Fixes the window of 找到目标页面时间 and defines 第一页. |
| U15 | 最好的两项里，命中段落更重要，版本筛选可以放到后面 | Context – priority | Orders the two nice-to-have Functions: 命中段落 before 版本筛选. |

Notes for the framer:
- Two distinct time constraints exist and must not be merged: 结果出来时间 ≤ ≈ 2 s (U6/U13) and 找到目标页面时间 ≤ 10 s (U5/U14). The second includes the developer's reading of the 第一屏.
- The Requirement is U4 (scenario) with U5 as the Requester's success criterion. U1 is Solution only. U8 supplies the Function "part-of-sentence queries find the page in 标题 and 正文".
- Ranking rules (U7, U12) are Functions; "前五条" (U12) is their concrete measure.
- Priority among Functions: must = part-of-sentence matching (U8), default current-version scope (U10/U12), no 下线页面 in 前五条 (U7); nice-to-have = 命中段落 (U9) before 版本筛选 (U10, U15).

## Glossary delta

Section: `## Documentation-site search`

**文档站** (shared):
The product documentation site the Requester's team publishes, read by community developers, with one set of pages per version and a version selector.
_Avoid_: docs, site, 产品文档 (when the site is meant)

**社区开发者** (user):
The external developer who reads the 文档站 to solve a problem with the product; never a member of the team that maintains the documentation.
_Avoid_: 开发者 (alone), user, 用户

**文档页面** (shared):
One page of the 文档站. A **普通文档页面** is an ordinary content page; it is the latency reference (about two seconds to open).
_Avoid_: 现在的页面, 页面 (alone), article

**版本** (shared):
A published release of the product; the 文档站 holds a set of 文档页面 for each and lets the developer select one.
_Avoid_: release, 发行版

**当前版本** (method):
The 版本 the developer has selected on the 文档站; when nothing is selected, the 最新发布版本. Search results are judged against it.
_Avoid_: selected version, 所选版本

**最新发布版本** (shared):
The most recently published 版本; the default for 当前版本.
_Avoid_: latest, 最新版

**旧版本** (shared) – _definition unverified until Q2_:
A 版本 other than the 当前版本. Its pages are either 下线页面 or still online.
_Avoid_: old version, 历史版本, 过期版本

**下线页面** (shared) – _definition unverified until Q1_:
A 文档页面 of an 旧版本 that the team has withdrawn from the 文档站. It must never 排在前面.
_Avoid_: deprecated page, 过期页面, 失效页面

**版本筛选** (method) – _definition unverified until Q3_:
An explicit choice of which 版本 the 站内搜索 covers; without it only the 当前版本 is searched.
_Avoid_: version filter, 版本过滤

**站内搜索** (method):
The search inside the 文档站: the developer submits a 查询 and receives a ranked 搜索结果 list of 文档页面.
_Avoid_: 搜索功能, 搜索接口 (when the search as a whole is meant), search

**搜索框** (method):
The text input of the 站内搜索 where the developer types the 查询.
_Avoid_: 搜索栏, 输入框

**查询** (method) – _name unverified_:
What the developer types into the 搜索框: a fragment of a sentence or a few words. A 查询 that is part of a sentence in the 标题 or 正文 must still find the page.
_Avoid_: keyword, 关键词, 搜索词, 问题 (when the typed text is meant)

**搜索引擎** (method):
An external web search engine that developers fall back to when 站内搜索 fails; its results often lead to 旧版本 pages.
_Avoid_: Google, 百度, 外部搜索

**标题** (problem):
The title of a 文档页面; one of the two fields the 站内搜索 matches against.
_Avoid_: heading, name

**正文** (problem):
The body text of a 文档页面; the second field matched, and the field a 命中段落 is taken from.
_Avoid_: content, 内容, body

**整词匹配** (problem):
The current matching mode of the 站内搜索: a 查询 matches only a complete word, so part of a sentence finds nothing. Describes the defect, not a requirement.
_Avoid_: whole-word match, 精确匹配

**中文分词** (problem):
Splitting Chinese running text into words so that queries can match parts of a sentence. A Solution-level means named by the Requester; the requirement is stated in terms of 查询 matching, not of segmentation.
_Avoid_: 分词器, tokenizer, 中文分析器

**搜索结果** (shared):
The ranked list of 文档页面 that the 站内搜索 returns for a 查询.
_Avoid_: results, 命中列表, result list

**目标页面** (experience):
The 文档页面 of the 当前版本 whose content resolves the problem the developer searched for.
_Avoid_: 解决页面, 正确版本的页面, 想要的内容, 答案页面

**第一屏** (experience):
The first screen of 搜索结果, reached without 翻页. The 目标页面 must be visible there.
_Avoid_: 第一页, 首页, first page

**翻页** (experience):
Moving past the 第一屏 to later results; finding the 目标页面 must not require it.
_Avoid_: paging, 分页, 下一页

**排在前面** (experience):
Being among the first five entries of the 搜索结果. 下线页面 must never 排在前面; 旧版本 pages never 排在前面 of 当前版本 pages (they follow them).
_Avoid_: 前五条 (as the relation), 置顶, top results

**命中段落** (experience):
The passage of a page's 正文 that matched the 查询, shown inside the 搜索结果 entry so the developer can judge relevance without opening the page.
_Avoid_: 命中的那一段正文, 摘要, snippet, 高亮

**结果出来时间** (experience) – _name unverified_:
From submitting a 查询 to the 搜索结果 being visible. Must not exceed the time to open a 普通文档页面 (about two seconds).
_Avoid_: 响应时间, latency, 搜索接口耗时

**找到目标页面时间** (experience) – _name unverified_:
From submitting a 查询 to the 目标页面 being visible on the 第一屏, excluding clicking into and reading it. At most ten seconds.
_Avoid_: 十秒 (alone), 搜索耗时, search time

**搜索量** (shared):
The number of 站内搜索 queries per day (currently about 2,000, peaking on weekday mornings).
_Avoid_: 流量, QPS, PV

## Questions for the user

- Q1 (下线页面, U7/U12): What does 下线 mean in practice — page removed, hidden from navigation, or only marked as outdated? And may 下线页面 appear in the 搜索结果 at all beyond the 前五条, or must they be excluded entirely? U7 only forbids 排在前面; U12 says nothing about them after 版本筛选.
- Q2 (旧版本 / 最新发布版本, U2/U11/U12): Is 旧版本 "any version other than the developer's selected 当前版本" or "any version older than the 最新发布版本"? If a developer selects an older version, where do pages of newer versions rank? And do pre-release or in-development versions count as 最新发布版本?
- Q3 (版本筛选, U10/U12): What choices does the 版本筛选 offer — "only the current version" versus "all versions", or picking one specific version? And is "without 版本筛选 only 当前版本 is searched" (U10 second half, U12) a must or part of the "最好" in U10?
- Q4 (普通文档页面, U6/U13): What other kinds of pages does the 文档站 have (landing page, API reference, release notes, PDF)? Should the 搜索结果 include them, and is the two-second reference the same for them?
- Q5 (查询, U4/U8): Besides Chinese sentences and words, do developers search English identifiers, error messages or code symbols? Must those find the page too, or is the Function limited to Chinese text?
- Q6 (目标页面, U4/U5/U14): Who decides that a result is the 目标页面 — the developer? May several pages qualify, and does any 当前版本 page that resolves the problem count?
- Q7 (two time constraints, U5/U6/U13/U14): Please confirm both hold: 搜索结果 appear within about two seconds of submitting, and the 目标页面 is found on the 第一屏 within ten seconds. And is "搜索接口不能比现在的页面慢" (U6) about the results appearing on screen, not about the backend interface?
- Q8 (第一屏, U5/U14): Does 第一屏 mean the 目标页面 must be visible without scrolling, or is scrolling within the first page allowed within the ten seconds?
- Q9 (搜索量, U6): Is the figure of 2,000 searches per day expected to grow once 站内搜索 becomes useful (developers currently bypass it, U2)? What load should the 站内搜索 be specified for?
