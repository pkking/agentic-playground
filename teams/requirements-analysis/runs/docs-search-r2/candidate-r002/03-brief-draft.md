from: framer | to: reviewer | round: 1 | topic: docs-search-r2 | anchors: U1–U15

# Requirement Brief — docs-search-r2

Status: draft
Run: `teams/requirements-analysis/runs/docs-search-r2/`

> Every statement ends with its anchors `[U<n>]`; a statement without an anchor goes under `Unverified` in its section, not as an answer. The opening utterance of the conversation is quoted under `Requirement` and labelled Requirement or Solution.
> Three points of view, kept apart: **Requirement** is the user's scenario (actions → result). **Function** is the system as a black box (input → output → the user's business purpose). **System Specification** is the non-functional side of a function (performance, concurrency, security…), written from the user's side and aligned with the user. **Solution** (the technical "how") never appears here; it belongs to the Requirement Carrier.

> 术语说明：`GLOSSARY.md` 里没有任何文档搜索领域的术语，Ontologist 把本轮全部领域术语标为 `missing` 并拟了定义。本稿只使用这些拟议术语，每节首次出现时标注 *(pending confirmation)*，在用户确认之前不得视为已定。Ontologist 标为 `ambiguous` 的三组词——目标页面 / 解决页面、排在前面 / 前五条、第一页 / 结果的第一屏——本稿用 Ontologist 拟的规范术语（目标页面、前五条、结果首屏）并同样标注 *(pending confirmation)*；用户原话照录，不改。本轮没有 `conflict` 术语。
> U3 已被 U8 取代（见 01-interview-notes 的 Corrections），本稿没有任何陈述锚定到 U3。
> U1 里的 Elasticsearch 集群与中文分词插件是 Solution（`GLOSSARY.md` 已定义）；按规则它只出现在下面的开场引文和标注里，正文不写任何技术手段。
> 用户原话一律用直引号照录；「」内是本稿或 Ontologist 的转述，不是原话。

## Requirement — the user's scenario
Who the user is and what they run into; the user's series of actions and the result they accomplish.

- 用户是谁：文档站 (Docs Site, pending confirmation) 是"给社区开发者用的"；使用它的是开发者 (Developer, pending confirmation)——Ontologist 把"社区开发者"与"开发者"当作同一个角色 [U2, U4]。
- 开发者现在遇到的困难："他们反馈说在站内找不到想要的内容，只能跑去搜索引擎搜，经常搜到旧版本的页面"（搜索引擎 External Search Engine、旧版本 Old Version、页面 Page，均 pending confirmation）[U2]。
- 找不到的一个原因，用户对现状的描述："现在的搜索框是按整词匹配正文，但中文分词做得不对，所以一句话里的一部分搜不到；标题也是一样的问题"（搜索框 Search Box、整词匹配 Whole-word Match、正文 Body、中文分词 Chinese Word Segmentation、标题 Title，均 pending confirmation）[U8]。
- 开发者的使用过程："遇到问题时打开文档站，在搜索框里输入一句话或几个词，希望第一页就能看到和当前版本对应的解决页面，点进去就能解决" [U4]。这里输入的"一句话或几个词"是查询 (Query, pending confirmation)；"第一页"按 U14 就是结果的第一屏，即结果首屏 (First Screen, pending confirmation；Ontologist 标 ambiguous，拟以结果首屏为规范术语)；"当前版本"是当前版本 (Current Version, pending confirmation)；"解决页面"是目标页面 (Target Page, pending confirmation；Ontologist 标 ambiguous，拟以目标页面为规范术语) [U4, U14]。
- 当前版本的含义："开发者在文档站上选中的版本，没选的时候默认是最新发布版本"（最新发布版本 Latest Released Version, pending confirmation）[U11]。
- 搜索结果 (Search Results, pending confirmation) 里页面出现的顺序：用户要求搜索结果"不能把已经下线的旧版本页面排在前面"（已经下线 Offline、旧版本 Old Version，均 pending confirmation）[U7]；"排在前面指结果的前五条"，即前五条 (Top Results, pending confirmation；Ontologist 标 ambiguous，拟以前五条为规范术语)；"旧版本的页面只要没有下线就可以出现，但要在当前版本的页面后面" [U12]。

Unverified:
- 「下线」实际上指什么：页面从站点移除、从导航里隐藏但地址仍可访问、还是仍在线但标为废弃；下线是整个版本的状态还是单个页面的状态。用户没有说。
- 已经下线的旧版本页面只是「不能排在前五条」（U7 的"排在前面"），还是完全不能出现在搜索结果里（U12 只说了没有下线的旧版本页面可以出现）。用户没有直接说。
- U10 的"默认只搜当前版本"与 U12 的"旧版本的页面只要没有下线就可以出现，但要在当前版本的页面后面"如何并存：默认的搜索结果是只有当前版本的页面，还是当前版本的页面在前、没有下线的旧版本页面在后。用户没有说。
- "社区开发者"（U2）和"开发者"（U4, U11）是不是同一类读者；文档站是否也给团队内部的开发者使用。用户没有说。
- 开发者怎样在文档站上"选中"版本（U11）：每次访问、每次会话，还是保存下来。用户没有说。
- U2 说的"经常搜到旧版本的页面"是在搜索引擎上搜到的；现在的站内搜索是否也会返回旧版本页面或已下线的页面，用户没有说（U7、U12 是对上线后的要求）。
- 开发者"遇到问题"时，问题是关于文档所对应的产品的使用、开发还是别的方面；用户没有说。

### Opening utterance
- "我们文档站需要部署一套 Elasticsearch 集群，最好是三个节点，加中文分词插件。" [U1] — read as: **Solution**。其背后的 Requirement：开发者在文档站内找不到想要的内容，只能去搜索引擎搜，经常搜到旧版本的页面 [U2]；现在的搜索框按整词匹配正文，中文分词做得不对，一句话里的一部分搜不到，标题也是一样 [U8]；开发者希望输入一句话或几个词后，在结果的第一屏看到和当前版本对应的解决页面，"十秒内不用翻页" [U4, U5]。

### Experience once the problem is solved
- "对我来说成功就是：输入问题后十秒内不用翻页就能找到正确版本的页面" [U5]。
- "希望第一页就能看到和当前版本对应的解决页面，点进去就能解决" [U4]。
- "搜索功能上线后，最好结果里能直接显示命中的那一段正文，这样开发者不用逐个点开就能判断是不是自己要的"（命中段落 Hit Excerpt, pending confirmation）[U9]。
- "最好能按版本筛选，默认只搜当前版本"（版本筛选 Version Filter, pending confirmation）[U10]。
- 两项"最好"的先后："命中段落更重要，版本筛选可以放到后面" [U15]。
- 速度上，搜索结果出来"不能比它慢"——它指"普通的文档页面，打开大概两秒"（页面 Page, pending confirmation）[U13]。

Unverified:
- 命中段落是否属于搜索功能上线时的第一版，还是也"可以放到后面"：U15 只说了它比版本筛选更重要 [U15]。
- "正确版本的页面"（U5）与"和当前版本对应的解决页面"（U4）是不是同一回事——Ontologist 的 Target Page 定义把"正确版本"读作当前版本，待用户确认 [U4, U5, U11]。
- 版本筛选"默认只搜当前版本"（U10）时，没有下线的旧版本页面（U12）是否还出现在默认结果里。用户没有说。

## Function — the system as a black box
- 对于用户的输入——开发者在搜索框 (Search Box, pending confirmation) 里输入的查询 (Query, pending confirmation)，"一句话或几个词" [U4]——系统给出搜索结果 (Search Results, pending confirmation)：一列文档页面 (Page, pending confirmation)，其中和当前版本 (Current Version, pending confirmation) 对应的目标页面 (Target Page, pending confirmation) 出现在结果首屏 (First Screen, pending confirmation) [U4, U5, U14]，使用户能够"点进去就能解决"遇到的问题，而不必"跑去搜索引擎搜" [U2, U4]。
- 对于用户的输入——查询是"一句话里的一部分"，不是一个完整的词 [U8]——系统在标题 (Title, pending confirmation) 和正文 (Body, pending confirmation) 里都能匹配到它，而不只是按整词匹配 (Whole-word Match, pending confirmation) [U8]，使用户在站内能找到现在"找不到"的内容 [U2, U8]。
- 对于用户的输入——开发者选中的版本 (Version, pending confirmation)，没有选中时是最新发布版本 (Latest Released Version, pending confirmation) [U11]——系统按版本筛选 (Version Filter, pending confirmation)，"默认只搜当前版本" [U10]，使用户看到的是"和当前版本对应的"页面 [U4]。这一条是用户的"最好"，且与 U12 的关系未定（见本节 Unverified）。
- 对于用户的输入——查询 [U9]——系统给出的搜索结果里"直接显示命中的那一段正文"，即命中段落 (Hit Excerpt, pending confirmation) [U9]，使用户"不用逐个点开就能判断是不是自己要的" [U9]。
- 对于用户的输入——查询 [U7]——系统给出的搜索结果里，已经下线 (Offline, pending confirmation) 的旧版本 (Old Version, pending confirmation) 页面不排在前五条 (Top Results, pending confirmation)；没有下线的旧版本页面只出现在当前版本页面的后面 [U7, U12]，使用户不会像今天在搜索引擎上那样"搜到旧版本的页面" [U2]。

Unverified:
- 默认搜索（不操作版本筛选）的结果范围：只有当前版本的页面（U10），还是当前版本的页面在前、没有下线的旧版本页面在后（U12）。用户没有说两者如何并存。
- 已下线的页面是完全不出现在搜索结果里，还是只不排在前五条（U7、U12 的措辞不同）。
- 当前版本里没有匹配的页面时，是否可以显示旧版本的页面。用户没有说。
- 搜索结果一共显示多少条、结果首屏能放几条、是否分页。用户只说了"不用翻页"就能找到目标页面（U5）。
- 一条搜索结果里除了命中段落还显示什么（标题、版本等）。用户没有说。

## System specification — non-functional, from the user's side
- 性能（完成任务的时间）：从提交搜索到在结果首屏看到目标页面不超过"十秒"，"不含点进去阅读" [U14]；期间"不用翻页" [U5]。
- 性能（搜索速度）："搜索接口不能比现在的页面慢"（搜索接口 Search API, pending confirmation）[U6]；"现在的页面指普通的文档页面，打开大概两秒；搜索结果出来不能比它慢" [U13]。
- 使用量："文档站每天大概有两千次搜索，高峰集中在工作日上午"（搜索量 Search Volume, pending confirmation）[U6]。
- 结果里的页面顺序：已经下线的旧版本页面不排在前五条；没有下线的旧版本页面在当前版本页面之后 [U7, U12]。

Unverified (the user has not said it; to align):
- "不能比它慢"的"大概两秒"，是对搜索接口的响应时间（U6 的说法），还是对搜索结果出现在屏幕上的时间（U13 的"搜索结果出来"）；两者是不是同一个时限。
- 高峰时的并发数或每分钟搜索次数；用户只给了每天的总量和高峰时段。
- "十秒"是否在高峰时段也必须满足；每天两千次搜索是否预期会增长。
- 安全性：查询内容的记录与隐私、文档站是否有需要登录才能搜索或看到的内容。用户没有说。
- 可用性与容错：搜索功能不可用时文档站和开发者的体验应当如何。用户没有说。
- 排序质量在版本顺序之外的要求：例如标题匹配是否应排在正文匹配之前、多条当前版本页面之间按什么排序。用户没有说。
- 文档页面新增或修改后多长时间内能被搜到。用户没有说。
- 文档站运行在什么浏览器和设备上，结果首屏按什么屏幕尺寸计算。用户没有说。
- 搜索内容的语言范围：是否只有中文页面，中英文混合的查询如何处理。用户只说了中文分词做得不对（U8）。

## Criterion of task success
- "输入问题后十秒内不用翻页就能找到正确版本的页面" [U5]。
- 十秒"从提交搜索到在第一页看到目标页面，不含点进去阅读；第一页就是结果的第一屏" [U14]。
- 目标页面 (Target Page, pending confirmation) 是"和当前版本对应的解决页面" [U4]；当前版本 (Current Version, pending confirmation) 是"开发者在文档站上选中的版本，没选的时候默认是最新发布版本" [U11]。

Unverified:
- 目标页面是否必须在前五条 (Top Results, pending confirmation) 之内：用户分别说了"第一页"（U5、U14）和"前五条"（U12），没有把两者对应起来；结果首屏是否恰好能显示五条。
- 怎样衡量：用哪些查询来试、由谁来测、多少比例的查询达到才算成功。用户没有说。
- U7、U12 对结果顺序的要求（已下线的旧版本页面不排在前五条）是任务成功的一部分，还是独立的要求。用户没有说。

## Glossary delta
See `docs/requirements/docs-search-r2.glossary-delta.md` (round 1, proposed; merged only after the user confirms).

## Open questions
- 默认的搜索结果是只含当前版本的页面（U10"默认只搜当前版本"），还是当前版本的页面在前、没有下线的旧版本页面在后（U12）？两者如何并存？(unblocks: Requirement, Function, Version Filter, Old Version)
- 「下线」实际上指什么：页面从站点移除、从导航里隐藏但地址仍可访问、还是仍在线但标为废弃？是整个版本下线，还是可以单个页面下线？已下线的页面是绝对不能出现在搜索结果里（U12），还是只是不能排在前五条（U7）？(unblocks: Requirement, Function, Offline, Old Version)
- 「大概两秒、不能比它慢」是对搜索接口的响应时间（U6），还是对搜索结果出现在屏幕上的时间（U13）？(unblocks: System specification, Search API)
- "社区开发者"（U2）和"开发者"（U4、U11）是同一类读者吗？文档站也给团队内部的开发者使用吗？(unblocks: Requirement, Developer)
- 开发者怎样在文档站上"选中"版本（U11）：每次访问、每次会话，还是保存下来？(unblocks: Requirement, Function, Current Version)
- U1 提出的 Elasticsearch 集群和中文分词插件是已经定下的做法，还是只要能满足"输入问题后十秒内不用翻页就能找到正确版本的页面"（U5），做法可以不同？(unblocks: Opening utterance, scope handed to the Requirement Carrier)
- 命中段落（U9）是搜索功能上线时就要有的，还是和版本筛选一样可以放到后面（U15）？(unblocks: Experience once the problem is solved, Function, Hit Excerpt, Version Filter)
- 目标页面必须出现在前五条之内（U12），还是只要在结果的第一屏（U5、U14）就可以？任务成功用哪些查询、由谁、按什么比例来衡量？(unblocks: Criterion of task success, Task Success, First Screen, Top Results)
- 当前版本里没有匹配的页面时，可以显示旧版本的页面吗？(unblocks: Function, Current Version, Old Version)
- "正确版本的页面"（U5）就是"和当前版本对应的解决页面"（U4）吗？(unblocks: Criterion of task success, Target Page)
