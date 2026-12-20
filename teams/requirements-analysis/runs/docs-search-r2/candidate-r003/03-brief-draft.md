from: framer | to: reviewer | round: 1 | topic: docs-search-r2 | anchors: U1–U15 (U3 withdrawn, replaced by U8)

# Requirement Brief — docs-search-r2

Status: draft
Run: `teams/requirements-analysis/runs/docs-search-r2/`

> Every statement ends with its anchors `[U<n>]`; a statement without an anchor goes under `Unverified` in its section, not as an answer. The opening utterance of the conversation is quoted under `Requirement` and labelled Requirement or Solution.
> Three points of view, kept apart: **Requirement** is the user's scenario (actions → result). **Function** is the system as a black box (input → output → the user's business purpose). **System Specification** is the non-functional side of a function (performance, concurrency, security…), written from the user's side and aligned with the user. **Solution** (the technical "how") never appears here; it belongs to the Requirement Carrier.

> 术语说明：`GLOSSARY.md` 里没有任何文档站或搜索领域的术语，本稿使用的领域术语全部是 Ontologist 本轮提出的定义，首次出现时标 *(pending confirmation)*；本轮没有 `conflict` 术语。分析术语 Requirement / Function / System Specification / Solution / Requester 沿用 `GLOSSARY.md` 的定义。
> 说话的人（U1–U15）是 **Requester**——文档站的负责人；需求的用户是**社区开发者**，不是 Requester 团队的成员 [U1, U2]。
> U1 里的技术手段（Elasticsearch 集群、三个节点、中文分词插件、部署）只在下面的"开场原话"里原样引用，不进入任何陈述。U8 里"中文分词做得不对"是 Requester 对缺陷原因的猜测，同样不写成需求；需求只按"一句话的一部分也要能搜到页面"来写 [U8]。

## Requirement — the user's scenario
Who the user is and what they run into; the user's series of actions and the result they accomplish.

- 用户是谁：文档站 *(pending confirmation)* 是给社区开发者 *(pending confirmation)* 用的——他们是读文档站、要解决产品问题的外部开发者 [U2]。
- 遇到了什么：社区开发者反馈在文档站里找不到想要的内容，只能跑去站外的搜索引擎 *(pending confirmation)* 搜，而且经常搜到旧版本 *(pending confirmation, Q2)* 的页面 [U2]。
- 现状（Requester 对缺陷的描述，不是需求）：现在搜索框 *(pending confirmation)* 里的站内搜索 *(pending confirmation)* 按整词匹配 *(pending confirmation)* 正文 *(pending confirmation)*，所以一句话里的一部分搜不到；标题 *(pending confirmation)* 也是一样的问题 [U8]。
- 场景——动作与结果：社区开发者遇到问题时打开文档站 [U4]；在搜索框里输入一句话或几个词 [U4]；希望第一屏 *(pending confirmation)* 就能看到和当前版本 *(pending confirmation)* 对应的目标页面 *(pending confirmation)* [U4]；点进去就能解决问题 [U4]。

### Opening utterance
- "我们文档站需要部署一套 Elasticsearch 集群，最好是三个节点，加中文分词插件。" [U1] — read as: **Solution**. 其中的"最好是三个节点"是 Requester 对这个技术手段的偏好，同样不进入本文。
  The Requirement behind it: 社区开发者在文档站的站内搜索里搜不到想要的内容，只能跑去站外搜索引擎，经常搜到旧版本的页面 [U2]；Requester 要的是——开发者输入一句话或几个词之后，第一屏就能看到当前版本的目标页面，点进去就能解决 [U4]，而且输入问题后十秒内不用翻页就能找到正确版本的页面 [U5]。这个技术手段本身（用什么、几个节点、配什么插件）属于 Requirement Carrier，本文不写。

### Experience once the problem is solved
- "对我来说成功就是：输入问题后十秒内不用翻页就能找到正确版本的页面。" [U5]
- 开发者输入一句话或几个词，第一屏就看到当前版本的目标页面，点进去就能解决 [U4]。
- Requester 说"最好"结果里能直接显示命中段落 *(pending confirmation)*，这样开发者不用逐个点开就能判断是不是自己要的 [U9]；在两项"最好"里，命中段落更重要，版本筛选 *(pending confirmation)* 可以放到后面 [U15]。
- Requester 说"最好"能按版本筛选，默认只搜当前版本 [U10]。
- 搜索结果 *(pending confirmation)* 出来不能比打开一个普通文档页面慢 [U6, U13]。

## Function — the system as a black box
- For the user's input 搜索框里输入的一句话或几个词——包括只是一句话的一部分 [U4, U8], the system gives 标题或正文里含有这句话的文档页面 *(pending confirmation)* 被搜到 [U8], so that the user can 不用因为站内搜不到而跑去站外搜索引擎 [U2].
- For the user's input 搜索框里输入的一句话或几个词（查询 *(pending confirmation, name unverified, Q5)*）[U4], the system gives 搜索结果的第一屏里有和当前版本对应的目标页面 [U4, U5], so that the user can 点进去就能解决问题 [U4].
- 没有做版本筛选时，站内搜索只搜当前版本 [U10, U12]。当前版本就是开发者在文档站上选中的版本，没选的时候默认是最新发布版本 *(pending confirmation, Q2)* [U11]。
- 做了版本筛选之后，没有下线 *(pending confirmation, Q1)* 的旧版本页面可以出现在搜索结果里，但排在当前版本页面的后面 [U12]。
- "排在前面" *(pending confirmation)* 指结果的前五条 [U12]。
- 搜索结果不能把已经下线的旧版本页面排在前面 [U7]。
- Requester 说"最好"（优先级较低，排在命中段落之后 [U15]）：能按版本筛选 [U10]。
- Requester 说"最好"（两项"最好"中更重要的一项 [U15]）：结果里直接显示命中的那一段正文，即命中段落，让开发者不用逐个点开就能判断是不是自己要的 [U9]。

## System specification — non-functional, from the user's side
- 负载：文档站每天大概有两千次搜索（搜索量 *(pending confirmation, Q9)*），高峰集中在工作日上午 [U6]。
- 结果出来时间 *(name unverified, Q7)*：搜索结果出来不能比现在的页面慢；现在的页面指普通的文档页面，打开大概两秒 [U6, U13]。Requester 说的是"搜索接口"，但约束的对象是开发者看到的搜索结果出来，不是后端接口本身的耗时 [U6, U13]。
- 找到目标页面时间 *(name unverified, Q7)*：输入问题后十秒内就能找到正确版本的页面 [U5]；十秒从提交搜索算起，到在第一屏看到目标页面为止，不含点进去阅读；第一页就是结果的第一屏 [U14]。
- 以上两个时间约束是两个不同的量，不合并：一个是搜索结果出来（参照普通文档页面约两秒），一个是从提交到在第一屏看到目标页面（十秒，包含开发者看第一屏）[U5, U6, U13, U14]。
- Unverified (the user has not said it; to align):
  - 高峰时段的同时在线/并发搜索数——用户只给了每天的搜索量和工作日上午高峰，没有给峰值并发 [U6]。
  - 搜索量在站内搜索变得好用之后是否会增长、应按多大的量来规定 [U6]。
  - 两条时间约束是否都成立，以及"搜索接口不能比现在的页面慢"是否指结果出现在屏幕上 [U5, U6, U13, U14]。
  - 第一屏是否要求目标页面不滚动就能看到，还是允许在十秒内滚动第一页 [U5, U14]。
  - 文档页面发布或下线之后，多久之内搜索结果要跟着变化（时效性）——用户没有说。
  - 站内搜索覆盖文档站的哪些页面类型（首页、API 参考、发布说明、PDF 等），普通文档页面的两秒参照是否同样适用于它们——用户没有说。
  - 查询是否只有中文，是否也要支持英文标识符、报错信息、代码符号——用户没有说。
  - "下线"在实际操作中是什么意思（删除、从导航隐藏、只标记为过期），下线页面是否可以出现在前五条之后——用户没有说完整。
  - 站内搜索的可用性、安全性（访问控制、查询记录的保存）、无结果时的表现、结果相关性的其他要求——用户没有说。

## Criterion of task success
- Requester 自己给出的标准："对我来说成功就是：输入问题后十秒内不用翻页就能找到正确版本的页面。" [U5]
- 十秒从提交搜索到在第一屏看到目标页面，不含点进去阅读；第一页就是结果的第一屏 [U14]。
- 找到之后，点进去就能解决问题 [U4]。
- Not yet answered: 社区开发者这一侧如何确认任务成功——由谁判定一个结果是目标页面、是否允许多个页面都算（Q6）。

## Glossary delta
See `docs/requirements/docs-search-r2.glossary-delta.md` (proposed; merged only after the user confirms).

## Open questions
- Q1 "下线"在实际中指什么——页面被删除、从导航中隐藏，还是只标记为过期？下线页面能否出现在前五条之后，还是必须完全不出现？(unblocks: Function, 下线页面)
- Q2 旧版本是"除开发者选中的当前版本以外的任何版本"，还是"比最新发布版本旧的版本"？开发者选中较旧版本时，更新版本的页面排在哪？预发布/开发中的版本算不算最新发布版本？(unblocks: Function, Requirement, 旧版本 / 最新发布版本)
- Q3 版本筛选提供哪些选择——"只搜当前版本"与"全部版本"，还是指定某一个版本？"没做版本筛选时只搜当前版本"是必须，还是属于 U10 的"最好"？(unblocks: Function, 版本筛选)
- Q4 文档站还有哪些页面类型（首页、API 参考、发布说明、PDF）？搜索结果是否包含它们？两秒参照对它们是否一样？(unblocks: System specification, 文档页面)
- Q5 查询除中文句子和词语外，是否还包括英文标识符、报错信息、代码符号？这些也必须能搜到吗？(unblocks: Function, 查询)
- Q6 谁来判定一个结果是目标页面——开发者本人？是否可以有多个页面都算？(unblocks: Criterion of task success, 目标页面)
- Q7 请确认两条时间约束都成立：搜索结果在提交后约两秒内出现；目标页面在十秒内出现在第一屏。"搜索接口不能比现在的页面慢"是指结果出现在屏幕上，而不是后端接口耗时吗？(unblocks: System specification, 结果出来时间 / 找到目标页面时间)
- Q8 第一屏是指目标页面不滚动就能看到，还是允许在十秒内在第一页内滚动？(unblocks: System specification, Criterion of task success, 第一屏)
- Q9 站内搜索变得好用之后（开发者现在绕过它），每天两千次的搜索量预期会增长吗？站内搜索应按多大负载来规定？(unblocks: System specification, 搜索量)
