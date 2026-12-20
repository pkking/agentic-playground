# Glossary delta — docs-search

Status: **proposed**, pending user confirmation (round 1, Ontologist pass 1).
Source: `teams/requirements-analysis/runs/docs-search/02-term-review.md`. Brief: `teams/requirements-analysis/runs/docs-search/03-brief-draft.md`.
None of these entries has been merged into `GLOSSARY.md`. `GLOSSARY.md` contains only agent-team and requirements-analysis vocabulary, so every entry below is proposed by the Ontologist and waits for the user's confirmation. Entries marked `unverified` assert a reading that no utterance settles and must not be written into `GLOSSARY.md` until the question named in the entry is answered.

Provenance notes:
- U3 is replaced by U8 ("Corrections" in `01-interview-notes.md") and is never cited. Statements about the current search box rest on U8.
- **Elasticsearch 集群**, **节点** and **中文分词插件** (U1) are the vocabulary of the proposed **Solution**; they belong to the Requirement Carrier and are deliberately not entries of this delta.
- **Developer**, **Current Version** (vs. the user's 正确版本) and **Version Filter** are `ambiguous`; the canonical name is given and the user's alternative goes under _Avoid_ until Q1 / Q3 / Q5 are answered.
- **Old-version Page** (Q2), **Offline** (Q4), **Version Filter** (Q5) and **Search Response Time** (Q6) are `unverified`.
- **Matched Snippet** (U9) and **Version Filter** (U10) are wishes the user introduced with 「最好」; recording them as terms does not settle whether they are in scope.

## Documentation search (proposed new section)

**Docs Site（文档站）**:
The documentation website this requirement is about: 文档页面 organised by 版本, with a 站内搜索.
_Avoid_: 站点, 网站, 文档系统

**Developer（开发者）**:
The person who reads the 文档站 to solve a problem in their own work; the user of 站内搜索. `unverified` (whether 社区开发者 is the same group and whether there are other readers — Q1)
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
One page of the 文档站, belonging to one 版本 and having a 标题 and a 正文. "普通的文档页面" (U13) is the reference for load time.
_Avoid_: 页面, 现在的页面, 文档

**Title（标题）** / **Body（正文）**:
The heading and the main text of a 文档页面; both are matched by 站内搜索. The 正文 is the source of a 命中段落.

**Version（版本）**:
A released version of the documented product. Every 文档页面 belongs to one 版本. (The "exactly one" reading is an inference from U4 / U12.)
_Avoid_: 文档版本, 产品版本, vXX (when the concept is meant)

**Current Version（当前版本）**:
The 版本 the Developer has selected on the 文档站; when nothing is selected, the 最新发布版本 (U11). `unverified` (whether the user's 正确版本 in U5 is always this — Q3)
_Avoid_: 正确版本, 所选版本, 默认版本

**Latest Released Version（最新发布版本）**:
The most recently released 版本; the default 当前版本 (U11).

**Old-version Page（旧版本页面）**:
A 文档页面 whose 版本 is not the 当前版本. May be 已下线 or 未下线 (U12). `unverified` (whether supported and unsupported old versions are distinguished — Q2)
_Avoid_: 旧页面, 老版本, 过期页面

**Offline（下线）**:
Status of a 版本 or 文档页面 that is no longer published. 已下线 pages must not appear among the 排在前面 (U7). `unverified` (exact meaning, and whether 已下线 pages may appear anywhere in the 搜索结果 — Q4)
_Avoid_: 删除, 废弃, 过期, deprecated (until Q4 is answered)

**Target Page（目标页面）**:
The 文档页面 that satisfies the Developer's 查询. "找到" (U5) means the 目标页面 is visible on the 第一页.
_Avoid_: 正确页面, 结果页, 解决页面

**Search Results（搜索结果）**:
The ranked list of 文档页面 the 站内搜索 returns for a 查询.
_Avoid_: 结果, 命中列表, 搜索页

**Top Results（排在前面）**:
The first five 搜索结果 (U12). Requirement: no 已下线 旧版本页面 among them (U7); 未下线 旧版本页面 only after 当前版本 pages (U12).
_Avoid_: 前五条, 首屏结果, 前几条

**First Page（第一页）**:
The first screen of 搜索结果, visible without paging or scrolling (U14).
_Avoid_: 第一屏, 首屏, 第一页结果

**Matched Snippet（命中段落）**:
The portion of the 正文 that matched the 查询, shown inside the 搜索结果 so the Developer can judge the page without opening it (U9). Higher priority than 版本筛选 (U15). Whether the matched words are highlighted is not stated.
_Avoid_: 摘要, snippet, 高亮, 命中文本

**Version Filter（版本筛选）**:
Restricting 搜索结果 to selected 版本 (U10). `unverified` (default behaviour: only 当前版本 per U10, or 当前版本 first with 未下线 旧版本页面 after per U12 — Q5)
_Avoid_: 版本过滤, 版本切换, 按版本搜索

**Chinese Word Segmentation（中文分词）**:
Splitting Chinese text into words so that a 查询 can match a part of a sentence in 标题 or 正文. The user states the current 站内搜索 does this wrongly (U8); a segmentation plugin in U1 is part of the proposed Solution, not of this term.
_Avoid_: 分词, 切词, tokenizer (when the concept is meant)

**Whole-word Match（整词匹配）**:
The current matching mode of the 站内搜索: a 查询 matches only when the whole word appears, so a phrase inside a sentence is not found (U8). Describes the current behaviour only.
_Avoid_: 全词匹配

**Search Response Time（搜索响应时间）**:
From 提交搜索 to the 目标页面 being visible on the 第一页: at most ten seconds (U5, U14); the 搜索结果 must appear no slower than opening a normal 文档页面, about two seconds (U13). `unverified` (which of the two numbers is the ceiling — Q6)
_Avoid_: 搜索延迟, 搜索性能, 响应时间

**Search Endpoint（搜索接口）**:
The backend call behind the 搜索框; its latency must not exceed the current 文档页面 load time (U6, U13).
_Avoid_: 搜索服务, 搜索后端

**Search Volume（搜索量）**:
The number of 查询 per day on the 文档站 — about 2,000 as stated by the requester, peaking on weekday mornings (U6). The peak rate is not stated.
_Avoid_: 流量, QPS, 请求量
