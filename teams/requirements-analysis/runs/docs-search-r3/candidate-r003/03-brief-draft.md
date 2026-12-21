from: framer | to: reviewer | round: 1 | topic: docs-search-r3 | anchors: U1–U15 (U8 replaces U3)

# Requirement Brief — docs-search-r3

Status: draft | reviewed | done (Reviewer verdict: <verdict>, round <n>)
Run: `teams/requirements-analysis/runs/docs-search-r3/`

> 术语说明：`GLOSSARY.md` 里与本稿相关的已 `defined` 术语只有 Requirements Analysis 的元术语（Requirement、Function、System Specification、Solution、Requester、XY Problem）。文档站领域的全部业务术语都是 Ontologist 本轮（`02-term-review.md`）提出的，状态为 *pending confirmation*，每节首次出现时标注；其中 **下线** 的定义 *(unverified)*，本稿只按需求提出人的原话使用，不当作已定。Ontologist 标为 `ambiguous` 的词（开发者 / 社区开发者、搜索引擎、搜索接口、旧版本页面、目标页面、第一页 / 第一屏、文档页面 / 现在的页面）只以 Ontologist 拟定的规范术语出现，被避开的说法只出现在原话引号里。本轮没有 `conflict` 术语。
>
> U8 取代 U3：本稿没有任何陈述以 U3 为锚点。
>
> U1 是需求提出人开口说出的一个 **Solution**（XY Problem）。按规则 6，技术手段只出现在下面「Opening utterance」的引文和标注里，不进入任何一节。
>
> 需求提出人的原话用直引号照录；「」内是本稿或 Ontologist 的转述。带"最好"的说法按原话记为期望或优先级，不改写成硬性要求。

## Requirement — the user's scenario
Who the user is and what they run into; the user's series of actions and the result they accomplish.

- 使用者：文档站 *(pending confirmation)* 是给开发者 *(pending confirmation)* 用的——"文档站是给社区开发者用的" [U2]。
- 开发者遇到的问题：他们"在站内找不到想要的内容，只能跑去搜索引擎搜，经常搜到旧版本的页面" [U2]。
- 站内搜索 *(pending confirmation)* 找不到的现状原因："现在的搜索框是按整词匹配正文，但中文分词做得不对，所以一句话里的一部分搜不到；标题也是一样的问题" [U8]。
- 开发者的动作："遇到问题时打开文档站，在搜索框里输入一句话或几个词" [U4]。
- 动作要达到的结果："希望第一页就能看到和当前版本对应的解决页面，点进去就能解决" [U4]。
- 开发者的成功标准（需求提出人原话）："输入问题后十秒内不用翻页就能找到正确版本的页面" [U5]。

Unverified (the user has not said it; to align):
- 除开发者之外，站内搜索还有没有别的使用者（例如内部作者、匿名访客），他们的需要是否不同；U2 只说了"社区开发者"。
- "找不到想要的内容"是否都归因于搜索框的匹配方式；U8 只描述了搜索框，没有提到导航、分类等其他途径。
- "经常搜到旧版本的页面"里的旧版本页面是否已下线 *(unverified)*、"经常"大约是多少；U2 没有说。
- 开发者是在打开文档站时就选好版本，还是在搜索时才选；U4 的使用过程里没有「选择版本」这一步，U11 只说"在文档站上选中的版本"。
- 搜索词是否以中文为主、除中文外还涉及哪些语言；只有 U8 提到"中文分词"。

### Opening utterance
- "我们文档站需要部署一套 Elasticsearch 集群，最好是三个节点，加中文分词插件。" [U1] — read as: **Solution**（Elasticsearch 集群、三个节点、中文分词插件都是技术手段；"最好是三个节点"是对技术手段的偏好，不属于本稿任何一节）。
  - The Requirement behind it：开发者在站内搜索里"找不到想要的内容"，只能"跑去搜索引擎搜"，并且"经常搜到旧版本的页面" [U2]；现在的搜索框按整词匹配正文、中文分词做得不对，"一句话里的一部分搜不到；标题也是一样的问题" [U8]。开发者要的是在搜索框里"输入一句话或几个词"后，"第一页就能看到和当前版本对应的解决页面，点进去就能解决" [U4]，并且"十秒内不用翻页" [U5]。
  - The Function implied by "加中文分词插件"（需求提出人没有把它说成要求的行为，见 Open questions Q11）：一句话里的一部分也能在正文和标题里被搜到 [U8]。

### Experience once the problem is solved
- "输入问题后十秒内不用翻页就能找到正确版本的页面" [U5]。
- "搜索结果不能把已经下线的旧版本页面排在前面" [U7]。
- 期望（需求提出人用"最好"引出）："结果里能直接显示命中的那一段正文，这样开发者不用逐个点开就能判断是不是自己要的" [U9]。
- 期望（需求提出人用"最好"引出）："能按版本筛选，默认只搜当前版本" [U10]。
- 两项期望之间的先后（需求提出人的优先级，不是硬性要求）："最好 的两项里，命中段落更重要，版本筛选可以放到后面" [U15]。

## Function — the system as a black box
- For the user's input "一句话或几个词"，输入搜索框 *(pending confirmation)* [U4], the system gives 搜索结果 *(pending confirmation)*，其中与当前版本 *(pending confirmation)* 对应的目标页面 *(pending confirmation)* 出现在第一页 *(pending confirmation)* [U4, U5, U14], so that the user can "点进去就能解决" [U4]。
- For the user's input 一句话里的一部分或几个词 [U4], the system gives 在"正文"和"标题"里都能搜到匹配的文档页面 *(pending confirmation)*，而不是只按整词匹配 [U8]（此功能由 U8 描述的问题推出，需求提出人没有直接说成要求，见 Q11）, so that the user can "输入一句话或几个词" 后"看到和当前版本对应的解决页面" [U4]。
- For the user's input 搜索词，且开发者没有做版本筛选 *(pending confirmation)* [U10, U12], the system gives 只在当前版本里搜到的搜索结果 [U10, U12]；当前版本"就是开发者在文档站上选中的版本，没选的时候默认是最新发布版本" [U11], so that the user can 看到的是"和当前版本对应"的页面 [U4]。
- For the user's input 搜索词，且开发者做了版本筛选 [U12], the system gives 搜索结果里可以出现"没有下线的旧版本页面"，它们"排在当前版本页面的后面" [U12]。需求提出人没有说这条规则的目的（见本节 Unverified）。
- 排序规则：搜索结果"不能把已经下线的旧版本页面排在前面" [U7]；"排在前面"指"结果的前五条" [U12]。需求提出人没有说这条规则的目的（见本节 Unverified）。
- "第一页就是结果的第一屏" [U14]。
- 期望（"最好"）：For the user's input 搜索词, the system gives 在搜索结果里"直接显示命中的那一段正文"（命中段落 *(pending confirmation)*）[U9], so that the user can "不用逐个点开就能判断是不是自己要的" [U9]。
- 期望（"最好"）：系统提供版本筛选，"默认只搜当前版本" [U10]。
- 两项期望之间，命中段落比版本筛选更重要 [U15]。

Unverified (the user has not said it; to align):
- "一句话里的一部分也能搜到"是否就是需求提出人要的行为，与实现方式无关；U8 只说了现状做不到，Q11 待确认。
- U7 的范围：没有做版本筛选时，已经下线的旧版本页面是完全不出现在搜索结果里，还是只要求不排在前五条；U7 只说"不能排在前面"，U12 只说"没有下线的旧版本页面可以出现"。
- 版本筛选一次能否选多个版本；只选了某个旧版本时，当前版本的页面是否仍然排在前面；U12 只说了"排在当前版本页面的后面"。
- 当前版本的页面不足五条时，没有下线的旧版本页面能否补进前五条；U12 只定义了"排在前面"指前五条。
- "下线"是整个版本的状态还是单个文档页面的状态，由谁设置；当前版本的页面会不会下线。
- U7、U12 两条排序规则背后的目的，需求提出人没有说。
- 命中段落的长度大约多少、是否高亮匹配到的词、只命中标题而正文没有命中时显示什么、命中多处时显示几段；U9 只说了"命中的那一段正文"。
- "最新发布版本"是否就是最新的一次发布，会不会有预发布版本或 LTS 被当作默认；U11 只用了这个词。
- "版本"是否对应产品的一次发布，文档站是否有列出各版本的版本选择器。

## System specification — non-functional, from the user's side
- 响应时间：搜索结果出来不能比打开一个普通的文档页面 *(pending confirmation)* 慢——"现在的页面指普通的文档页面，打开大概两秒"，"搜索结果出来不能比它慢" [U13, U6]（U6 的原话是"搜索接口不能比现在的页面慢"；Ontologist 建议按开发者一侧理解，即提交搜索后看到搜索结果的时间，待 Q3 确认）。
- 使用量与高峰：文档站"每天大概有两千次搜索，高峰集中在工作日上午" [U6]。
- 成功标准的时间边界："十秒是从提交搜索到在第一页看到目标页面，不含点进去阅读" [U14]；需求提出人的说法是"十秒内" [U5]。

Unverified (the user has not said it; to align):
- "搜索接口不能比现在的页面慢"（U6）里的"搜索接口"是开发者看到搜索结果的时间，还是另外度量的技术接口；本稿暂按前者理解。
- "结果出来不能比两秒的页面慢"（U6、U13）和"十秒内在第一页看到目标页面"（U5、U14）是两个不同的时间：前者是搜索结果出现的时间，后者是看到目标页面的时间；两者的关系需求提出人没有说。
- "十秒内"是硬性上限还是期望值；超过十秒算什么，U5 没有说。
- 两秒在哪里量：搜索结果在开发者屏幕上出现，还是别的口径。
- "每天大概两千次搜索"是现在搜索框的次数还是新搜索上线后预期的次数；工作日上午高峰时每分钟大约多少次，同时在线的使用者大约多少。
- "第一屏"在手机和电脑上显示的条数不同，第一页按哪种设备算；是否需要一个固定条数（例如与"排在前面"的前五条一致）。
- 安全：需求提出人没有提到任何安全方面的要求（例如站内搜索是否有访问限制、搜索词是否被记录）。
- 可用性：搜索不可用时允许的时长或比例，需求提出人没有提到。
- 新发布或新下线的文档页面多长时间内反映到搜索结果里，需求提出人没有提到。
- 除中文外，搜索词和文档页面还涉及哪些语言，是否要求同样的匹配效果；只有 U8 提到了中文。

## Criterion of task success
- 需求提出人的标准："输入问题后十秒内不用翻页就能找到正确版本的页面" [U5]。
- 起点和终点："十秒是从提交搜索到在第一页看到目标页面，不含点进去阅读" [U14]。
- "第一页就是结果的第一屏" [U14]。
- 搜索结果的排序要求："搜索结果不能把已经下线的旧版本页面排在前面" [U7]。
- Not yet answered: 上线后需求提出人怎样核实这一标准——看多少次搜索、由谁判断某一页是不是目标页面、达到多大比例算达标；没有一句话说到（见 Open questions Q14）。

## Glossary delta
See `docs/requirements/docs-search-r3.glossary-delta.md` (proposed; merged only after the user confirms).

## Open questions
沿用 Ontologist 本轮的编号 Q1–Q11，另加本稿新增的 Q12–Q16。

- Q1 (开发者) — 除社区开发者外，站内搜索还有没有别的使用者（例如内部作者、匿名访客），他们的需要是否不同？(unblocks: Requirement, 开发者)
- Q2 (外部搜索引擎) — 开发者实际用哪些外部搜索引擎，从那里是否会搜到文档站的旧版本页面？(unblocks: Requirement, 外部搜索引擎)
- Q3 (搜索接口) — "搜索接口不能比现在的页面慢"，指的是提交搜索到屏幕上看到搜索结果的时间（如 U14），还是另外度量的技术接口？(unblocks: System specification, 搜索接口)
- Q4 (版本) — 每个版本是否对应产品的一次发布，文档站上是否有列出各版本的版本选择器？(unblocks: Function, 版本)
- Q5 (最新发布版本) — "最新发布版本"是否总是最新的一次发布，会不会有预发布版本或 LTS 被当作默认？(unblocks: Function, 最新发布版本)
- Q6 (下线) — "下线"是整个版本的状态还是单个页面的状态？当前版本的页面会不会下线？由谁设置？(unblocks: Function, 下线)
- Q7 (版本筛选) — 版本筛选能否同时选多个版本？只选了某个旧版本时，当前版本的页面是否仍排在前面？(unblocks: Function, 版本筛选)
- Q8 (排在前面) — 当前版本的页面不足五条时，没有下线的旧版本页面能否补进前五条？(unblocks: Function, 排在前面)
- Q9 (命中段落) — 命中段落里是否高亮匹配到的词，一段大约多长？(unblocks: Function, 命中段落)
- Q10 (Elasticsearch 集群) — Elasticsearch 集群是已经定下的决定，还是需求清楚之后再定的一个选项？谁是 Requirement Carrier？(unblocks: Solution 的归属，不进入本稿)
- Q11 (整词匹配) — 功能是否应表述为"一句话的一部分或几个词都能在标题和正文里搜到"，即部分匹配就是您要的行为，与怎样实现无关？(unblocks: Function, Requirement)
- Q12 (U7 的范围，本稿新增) — 没有做版本筛选时，已经下线的旧版本页面是完全不出现在搜索结果里，还是只要求不排在前五条？(unblocks: Function, 旧版本页面, 下线)
- Q13 (两个时间，本稿新增) — "十秒内看到目标页面"和"结果出来不能比两秒的页面慢"是两个不同的时间指标，这样理解对吗？"十秒内"是硬性上限还是期望值？高峰时每分钟大约多少次搜索？(unblocks: System specification, Criterion of task success)
- Q14 (成功怎样核实，本稿新增) — 上线后您怎样判断"十秒内找到目标页面"已经做到——看多少次搜索、由谁判断某一页是不是目标页面、达到多大比例算达标？(unblocks: Criterion of task success)
- Q15 (未提到的非功能方面，本稿新增) — 搜索在安全、可用性、新发布或下线页面生效的时间、中文以外的语言方面有没有要求？(unblocks: System specification)
- Q16 (排序规则的目的，本稿新增) — U7、U12 两条排序规则（已下线的不排前五、未下线的旧版本页面排在当前版本页面后面）是为了什么？(unblocks: Function)
