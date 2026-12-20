from: framer | to: reviewer | round: 1 | topic: docs-search | anchors: U1–U15 (U3 replaced by U8; U3 is not cited)

# Requirement Brief — docs-search

Status: draft
Run: `teams/requirements-analysis/runs/docs-search/`

> Every statement ends with its anchors `[U<n>]`; a statement without an anchor goes under `Unverified` in its section, not as an answer. The opening utterance of the conversation is quoted under `Requirement` and labelled Requirement or Solution.
> Three points of view, kept apart: **Requirement** is the user's scenario (actions → result). **Function** is the system as a black box (input → output → the user's business purpose). **System Specification** is the non-functional side of a function (performance, concurrency, security…), written from the user's side and aligned with the user. **Solution** (the technical "how") never appears here; it belongs to the Requirement Carrier.

> 术语说明：`GLOSSARY.md` 里没有任何本话题的领域术语（Ontologist 核对：其中只有 agent-team 与 requirements-analysis 的词汇），所以本稿只使用 **Requirement / Function / System Specification / Solution**（已 defined）和 Ontologist 在 `02-term-review.md` 中拟议的术语，拟议术语在每节首次出现时标 *(pending confirmation)*。本轮没有 `conflict` 术语；`ambiguous` 的三个术语（**开发者 / Developer**、**当前版本 / Current Version**（用户的「正确版本」）、**版本筛选 / Version Filter**）按 Ontologist 的规范名书写，凡用户原话有歧义、尚未确认的地方只列在 `Unverified`，不写成答案。
> 关于 U1：用户的第一句话「部署一套 Elasticsearch 集群……加中文分词插件」是 **Solution**，只出现在下面的开头引文和标注里；Elasticsearch 集群、节点、中文分词插件不进入 Function 和 System Specification。
> 关于 U3 / U8：U8 取代了 U3，本稿只引用 U8。
> 用户原话用「」照录；其余是本稿的转述。

## Requirement — the user's scenario
Who the user is and what they run into; the user's series of actions and the result they accomplish.

- 文档站 (Docs Site, pending confirmation)「是给社区开发者用的」；开发者 (Developer, pending confirmation) 在文档站上解决自己遇到的问题 [U2, U4]
- 开发者「反馈说在站内找不到想要的内容，只能跑去搜索引擎搜，经常搜到旧版本的页面」——搜索引擎 (External Search Engine, pending confirmation)、旧版本页面 (Old-version Page, pending confirmation) [U2]
- 现在的搜索框 (Search Box, pending confirmation) 按整词匹配 (Whole-word Match, pending confirmation) 正文 (Body, pending confirmation)，但中文分词 (Chinese Word Segmentation, pending confirmation)「做得不对，所以一句话里的一部分搜不到；标题也是一样的问题」——标题 (Title, pending confirmation) [U8]
- 开发者的使用过程是：「遇到问题时打开文档站，在搜索框里输入一句话或几个词」——查询 (Query, pending confirmation) [U4]
- 开发者「希望第一页就能看到和当前版本对应的解决页面」——第一页 (First Page, pending confirmation)、当前版本 (Current Version, pending confirmation) [U4]
- 当前版本「就是开发者在文档站上选中的版本 (Version, pending confirmation)，没选的时候默认是最新发布版本 (Latest Released Version, pending confirmation)」[U11]
- 看到「解决页面」后，开发者「点进去就能解决」——问题是在文档页面 (Documentation Page, pending confirmation) 上解决的，目标页面 (Target Page, pending confirmation) 是解决该次查询的文档页面 [U4, U5]
- 以上动作发生在站内搜索 (Site Search, pending confirmation) 里：开发者向搜索框提交查询，得到搜索结果 (Search Results, pending confirmation) [U4, U6]

Unverified (the user has not said it; to align):
- 除了社区开发者之外是否还有别的读者（例如内部员工、付费客户），他们的搜索需要是否不同；用户只说了「社区开发者」。
- 「找不到想要的内容」里，有多少是因为一句话的一部分搜不到（U8）、有多少是因为结果排在后面或版本不对（U2、U7）；用户两样都说了，但没有分开。
- 两三个今天确实搜不到的真实查询，作为验收的例子；用户没有给出。
- 说出 U1 的「我们」在文档站里是什么角色（维护方？）；用户没有说明。

### Opening utterance
- "我们文档站需要部署一套 Elasticsearch 集群，最好是三个节点，加中文分词插件。" [U1] — read as: **Solution**. The Requirement behind it: 开发者在文档站的站内搜索里输入一句话或几个词时，正文和标题里一句话的一部分搜不到 [U4, U8]；开发者因此找不到想要的内容，只能去搜索引擎搜，并经常搜到旧版本的页面 [U2]。

### Experience once the problem is solved
- 「输入问题后十秒内不用翻页就能找到正确版本的页面」——十秒 (Search Response Time, pending confirmation)、第一页、目标页面；用户在这里说的「正确版本」，按 U4 / U11 的说法就是当前版本 *(pending confirmation)* [U5, U4, U11]
- 「搜索结果不能把已经下线的旧版本页面排在前面」——下线 (Offline, pending confirmation)、排在前面 / 前五条 (Top Results, pending confirmation) [U7]
- 「排在前面指结果的前五条；旧版本的页面只要没有下线就可以出现，但要在当前版本的页面后面」[U12]
- 「最好结果里能直接显示命中的那一段正文，这样开发者不用逐个点开就能判断是不是自己要的」——命中段落 (Matched Snippet, pending confirmation)；这是用户用「最好」表达的愿望 [U9]
- 「最好能按版本筛选，默认只搜当前版本」——版本筛选 (Version Filter, pending confirmation)；也是用「最好」表达的愿望 [U10]
- 两项愿望里，「命中段落更重要，版本筛选可以放到后面」[U15]
- 搜索结果「不能比它慢」——它指打开大概两秒的普通文档页面 [U13]

Unverified (the user has not said it; to align):
- 版本筛选的默认行为。U10 说「默认只搜当前版本」，U12 说未下线的旧版本页面「可以出现，但要在当前版本的页面后面」；两句在「其他版本的页面默认出不出现」上不一致，用户确认前本稿不取其一。
- 已下线的旧版本页面是否可以出现在搜索结果的任何位置（只是不在前五条），还是完全不出现。U7 只限制「排在前面」，U12 只说「只要没有下线就可以出现」。
- 如果开发者选了一个较旧的版本作为当前版本，比它新的版本的页面算不算「旧版本的页面」、排在当前版本页面的前面还是后面；用户没有说。
- 命中段落是否需要把命中的词标出来，还是只显示那一段正文；用户没有说。
- 命中段落和版本筛选是否都要纳入本次需求，还是先做命中段落；U15 只说了重要性。
- 问题解决后，开发者是否就不再去搜索引擎搜；用户没有明说，这是本稿从 U2 推出的期望。

## Function — the system as a black box
- For the developer's input of a sentence or a few words typed into the search box (the query) [U4], the system gives search results in which a part of a sentence in the body, and likewise in the title, can be found [U8], so that the developer can find the wanted content on the docs site instead of going to an external search engine and landing on old-version pages [U2].
- For the developer's input of the query [U4], the system gives search results in which the target page of the current version is visible on the first page (the first screen of the results) [U4, U5, U14], so that the developer can click into it and solve the problem [U4].
- For the developer's input of the query, the system gives search results in which no offline old-version page is among the top results (the first five results) [U7, U12], so that the developer is not led to pages of a version that is no longer published [U7].
- For the developer's input of the query, the system gives search results in which old-version pages that are not offline appear only after the current-version pages [U12], so that the developer sees the page for the version they are working with first [U4, U12].
- For the developer's input of the query [U4], the system gives, with each search result, the matched snippet — the part of the body that matched the query [U9], so that the developer can judge whether the page is the one they want without opening each one [U9].
- For the developer's input of a version restriction (版本筛选, pending confirmation) [U10], the system gives search results restricted to the selected version [U10], so that the developer can search only the version they are on [U10]. *(Wish expressed with 「最好」; default behaviour unsettled — see Unverified.)*

Unverified (the user has not said it; to align):
- 没有做版本筛选时，搜索结果默认只含当前版本的页面 (U10)，还是也含未下线的旧版本页面、排在当前版本页面之后 (U12)。
- 已下线的旧版本页面是完全不出现在搜索结果里，还是只保证不进前五条。
- 一个版本或页面下线后多久，搜索结果里要反映出来；用户没有说。
- 搜索范围是否只有文档页面，还是也包括站内其他内容（例如接口参考、博客、公告）；用户没有说。
- 除中文外，查询是否也需要匹配英文或其他语言的正文；用户没有说。

## System specification — non-functional, from the user's side
- 搜索响应时间 (Search Response Time, pending confirmation)：「从提交搜索到在第一页看到目标页面」不超过「十秒」，「不含点进去阅读」；「第一页就是结果的第一屏」[U5, U14]
- 搜索结果出现的速度：「现在的页面指普通的文档页面，打开大概两秒；搜索结果出来不能比它慢」[U13]
- 「搜索接口不能比现在的页面慢」[U6]
- 搜索量 (Search Volume, pending confirmation)：文档站「每天大概有两千次搜索，高峰集中在工作日上午」[U6]
- 两项愿望的先后：命中段落比版本筛选重要，「版本筛选可以放到后面」[U15]

Unverified (the user has not said it; to align):
- 十秒和两秒哪一个是搜索结果出现的上限：两秒是搜索结果出现的实际上限、十秒只是从提交到看到目标页面的端到端预算，还是两者都是硬性要求。
- 两秒量的是哪一个时刻：结果在开发者屏幕上出现，还是搜索接口返回。
- 工作日上午高峰时每分钟或每秒的搜索量（并发），用户没有给出。
- 十秒和两秒的要求在上午高峰时是否同样必须成立；用户把负载和速度放在同一句话里说，但没有明说两者挂钩。
- 安全：文档站是否有只有部分读者能看的页面，搜索结果是否需要按读者区分；用户没有说。
- 可用性：站内搜索不可用时开发者看到什么，是否可以接受退回现在的搜索框；用户没有说。
- 搜索内容的更新时延：新发布或下线的文档页面多长时间内在搜索结果中出现或消失；用户没有说。

## Criterion of task success
- 「输入问题后十秒内不用翻页就能找到正确版本的页面」[U5]；十秒「是从提交搜索到在第一页看到目标页面，不含点进去阅读」，「第一页就是结果的第一屏」[U14]
- 找到的是当前版本（用户原话「正确版本」，*(pending confirmation)*）的目标页面 [U5, U11]
- 搜索结果的前五条里没有已下线的旧版本页面 [U7, U12]

Unverified (the user has not said it; to align):
- 需求方如何度量成功：是看开发者不再去搜索引擎搜的比例、搜索后点进页面的比例，还是只用上面这条十秒内找到的判据；用户没有说。
- 「正确版本」是否永远就是当前版本，还是正确答案有时在另一个版本里。
- 这条判据是对每一次搜索都成立，还是对大多数搜索成立；用户没有说。

## Glossary delta
See `docs-search.glossary-delta.md` (proposed; merged only after the user confirms).

## Open questions
- 没有做版本筛选时，搜索结果默认只含当前版本的页面（U10），还是也含未下线的旧版本页面、排在当前版本页面之后（U12）？ (unblocks: Function, Experience once the problem is solved; 版本筛选 / Version Filter)
- 已下线的旧版本页面是完全不出现在搜索结果里，还是只保证不进前五条？ (unblocks: Function, Criterion of task success; 下线 / Offline, 排在前面 / Top Results)
- 「下线」对版本或文档页面具体是什么意思——从文档站移除、导航里隐藏但仍可通过链接打开，还是标记为弃用？有没有一份已下线版本的清单？ (unblocks: Function; 下线 / Offline)
- 十秒和两秒：两秒是搜索结果出现的上限、十秒只是包含开发者阅读时间的端到端预算，还是两者都要写进 System Specification？ (unblocks: System Specification, Criterion of task success; 搜索响应时间 / Search Response Time)
- 工作日上午高峰时每分钟或每秒大概多少次搜索？十秒和两秒在高峰时是否同样必须成立？ (unblocks: System Specification; 搜索量 / Search Volume)
- U5 的「正确版本」是否始终就是当前版本（U11 的定义），还是正确答案有时在另一个版本里？ (unblocks: Criterion of task success; 当前版本 / Current Version)
- 「社区开发者」和「开发者」是同一类人吗？文档站还有别的读者吗，他们的搜索需要是否不同？ (unblocks: Requirement; 开发者 / Developer)
- 旧版本页面是否就是任何版本不等于当前版本的文档页面，还是要区分仍受支持的旧版本和不再受支持的旧版本？ (unblocks: Function; 旧版本页面 / Old-version Page)
- 能否给出两三个今天确实搜不到「一句话里的一部分」的真实查询，用作验收例子？ (unblocks: Function; 中文分词 / Chinese Word Segmentation)
- 命中段落和版本筛选是否都纳入本次需求，还是先做命中段落？命中段落需要标出命中的词吗？ (unblocks: Function, Experience once the problem is solved; 命中段落 / Matched Snippet)
- 文档站是否有只对部分读者开放的页面，搜索结果需要按读者区分吗？搜索范围只有文档页面，还是也包括站内其他内容？ (unblocks: Function, System Specification)
- 一个文档页面发布或下线后，多久之内要在搜索结果里反映出来？ (unblocks: Function, System Specification; 下线 / Offline)
