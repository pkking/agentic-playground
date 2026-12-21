from: framer | to: reviewer | round: 1 | topic: docs-search | anchors: U1–U15

# Requirement Brief — docs-search

Status: draft（round 1，待 Reviewer）
Run: `teams/requirements-analysis/runs/docs-search/`

> Every statement ends with its anchors `[U<n>]`; a statement without an anchor goes under `Unverified` in its section, not as an answer. The opening utterance of the conversation is quoted under `Requirement` and labelled Requirement or Solution.
> Three points of view, kept apart: **Requirement** is the user's scenario (actions → result). **Function** is the system as a black box (input → output → the user's business purpose). **System Specification** is the non-functional side of a function (performance, concurrency, security…), written from the user's side and aligned with the user. **Solution** (the technical "how") never appears here; it belongs to the Requirement Carrier.

> Framer 说明（round 1）
> - 更正：U3 已被 U8 取代（Corrections: U8 replaces U3）。本文没有任何陈述以 U3 为锚点。
> - 术语：Ontologist 本轮没有把任何文档站领域的术语标为 `defined`，也没有 `conflict`。下文的领域术语全部是 Ontologist 的提议名，各节首次出现处标 *(pending confirmation)*。其中 **当前版本** [U11]、**前五条**（用户说"排在前面"）[U12]、**第一页**（用户说"第一页就是结果的第一屏"）[U14] 的含义是用户自己在话语里给出的，名字仍是提议名。
> - Solution：U1 里说的各项技术手段（见开头话语的引用），以及 U8 里对今天匹配方式及其原因的描述，都是技术手段（Solution）。它们只出现在开头话语的引用和标注里，不写入任何一节；U8 由此说出的系统行为（一句话里的一部分、标题，都能搜到）按 Function 写入。
> - 用户用"最好"说出的两项（U9 命中段落、U10 版本筛选）是愿望，U15 是用户对这两项的先后偏好。本稿照实写成愿望和偏好，不改写成禁止、指标或零容忍。
> - 用户原话用直引号照录；其余是对原话的转述。

## Requirement — the user's scenario
Who the user is and what they run into; the user's series of actions and the result they accomplish.
- 文档站 *(pending confirmation)* 是给社区开发者用的；"开发者"和"社区开发者"指同一种人，规范名取 **开发者 *(pending confirmation)*** [U2]。
- 开发者反馈：在文档站内找不到想要的内容 [U2]。
- 开发者今天只能跑去文档站以外的搜索引擎去搜 [U2]。
- 这样搜，他们经常搜到旧版本的页面，即旧版本页面 *(pending confirmation)* [U2]。
- 在现在的搜索框 *(pending confirmation)* 里，一句话里的一部分搜不到；标题也是一样的问题 [U8]。
- 开发者解决问题的过程：遇到问题时打开文档站 [U4]；在搜索框里输入一句话或几个词 [U4]；希望第一页 *(pending confirmation)* 上就能看到和当前版本 *(pending confirmation)* 对应的解决页面（目标页面 *(pending confirmation)***）[U4]；点进去就能解决 [U4]。
- 当前版本是开发者在文档站上选中的版本；没有选的时候，默认是最新发布版本 *(pending confirmation)* [U11]。
- 对两项愿望的先后，用户的偏好是：命中段落 *(pending confirmation)* 更重要，版本筛选 *(pending confirmation)* 可以放到后面 [U15]。

### Opening utterance
- "我们文档站需要部署一套 Elasticsearch 集群，最好是三个节点，加中文分词插件。" [U1] — read as: **Solution**。逐句标注：
  - "我们文档站需要部署一套 Elasticsearch 集群" — **Solution**（技术手段）[U1]。
  - "最好是三个节点" — **Solution**（对技术手段规模的偏好，不是对使用体验的偏好）[U1]。
  - "加中文分词插件" — **Solution**（技术手段）[U1]。
  - U1 没有随同说出任何 Function 或 System Specification；整句不写入下文。
  - 它背后的 Requirement：文档站是给开发者用的，开发者反馈在站内找不到想要的内容，只能跑去搜索引擎搜，经常搜到旧版本的页面 [U2]；开发者遇到问题时打开文档站，在搜索框里输入一句话或几个词，希望第一页上就能看到和当前版本对应的解决页面，点进去就能解决 [U4]；而现在一句话里的一部分搜不到，标题也是一样的问题 [U8]。
- Not yet answered — U1 说的技术手段是已经定下、不在本次分析范围内的，还是仍由 Requirement Carrier 决定；Requirement Carrier 是谁。用户没有说。

### Experience once the problem is solved
- 用户说，对他来说成功就是：输入问题后，十秒内不用翻页就能找到"正确版本的页面"（目标页面）[U5]。
- 十秒从提交搜索算起，到在第一页看到目标页面为止，不含点进去阅读；第一页就是结果的第一屏 [U14]。
- 用户的愿望（"最好"）：搜索结果 *(pending confirmation)* 里能直接显示命中段落 *(pending confirmation)*，也就是命中的那一段正文；这样开发者不用逐个点开就能判断是不是自己要的 [U9]。
- 用户的愿望（"最好"）：能按版本筛选，默认只搜当前版本 [U10]。
- 两项愿望之中，命中段落更重要，版本筛选可以放到后面 [U15]。

## Function — the system as a black box
- For the user's input 在搜索框里输入的一句话或几个词 [U4], the system gives 搜索功能 *(pending confirmation)* 的搜索结果，其第一页上有和当前版本对应的目标页面 [U4, U5, U14], so that the user can 点进去就解决遇到的问题 [U4].
- For the user's input 一句话里的一部分 [U8], the system gives 正文 *(pending confirmation)* 里含有这部分的文档页面 *(pending confirmation)*，以及标题 *(pending confirmation)* 里含有这部分的文档页面 [U8], so that the user can 在文档站内找到想要的内容，不必只靠文档站以外的搜索引擎 [U2].
- For the user's input 没有做版本筛选时提交的搜索 [U10, U12], the system gives 只包含当前版本的文档页面的搜索结果 [U10, U12]（当前版本是开发者选中的版本，没选时是最新发布版本 [U11]）, so that the user can 第一页看到和当前版本对应的解决页面，点进去就能解决 [U4].
- For the user's input 做了版本筛选之后提交的搜索 [U12], the system gives 这样的搜索结果：没有下线 *(pending confirmation)* 的旧版本页面可以出现，并且排在当前版本页面的后面 [U12]；"排在前面"指搜索结果的前五条 *(pending confirmation)* [U12]。用户没有单独说这一条的目的。
- For the user's input 任何一次搜索 [U7], the system gives 不把已经下线的旧版本页面排在前五条的搜索结果 [U7, U12]。用户没有单独说这一条的目的。
- For the user's input 在搜索框里输入的一句话或几个词 [U4], the system（用户希望）gives 在搜索结果里直接显示命中段落的搜索结果 [U9], so that the user can 不用逐个点开就能判断是不是自己要的 [U9]。这是用户的愿望（"最好"），不是必须 [U9, U15]。
- For the user's input 开发者想搜索当前版本以外的版本 [U10, U12], the system（用户希望）gives 按版本筛选 *(pending confirmation)* 的搜索结果，默认只搜当前版本 [U10, U12]。这同样是愿望（"最好"），不是必须 [U10, U15]。
- Not yet answered — 版本筛选一次只能选一个版本，还是可以选多个；是否有"全部版本"的选项。
- Not yet answered — 已经下线的旧版本页面是否可以出现在搜索结果里（不论是否做了版本筛选）；用户只说了它们不能排在前五条。
- Not yet answered — "一句话里的一部分"是否指正文和标题里的任意连续片段；有没有希望只按完整的词来匹配的情况。
- Not yet answered — 一个搜索结果里显示的命中段落大概多长，一个结果可以显示几段。

## System specification — non-functional, from the user's side
- 负载：文档站每天大概有两千次搜索，高峰集中在工作日上午 [U6]。
- 响应时间：用户说搜索结果出来不能比现在的页面慢 [U6, U13]；"现在的页面"指普通文档页面 *(pending confirmation)*，打开大概两秒 [U13]。
- 任务用时：从提交搜索到在第一页看到目标页面，在十秒以内；十秒不含点进去阅读 [U5, U14]。
- Unverified (the user has not said it; to align):
  - 高峰时每分钟大约多少次搜索（把"每天两千次"换成并发量所需的数字）。
  - "打开大概两秒"是典型值还是最坏情况；在哪个网络、哪个地区测得。
  - "不能比现在的页面慢"是否在高峰时同样要求；是否以开发者浏览器里看到搜索结果的时间来度量。
  - "十秒以内"是对每一次搜索的要求，还是对多数搜索的要求。
  - 搜索功能的安全与隐私要求（例如是否记录开发者的输入）。
  - 搜索功能出错或不可用时，文档站其余部分应表现为什么样。
  - 搜索结果在第一屏显示多少条、每页一共多少条（"前五条"和"第一屏"的读法取决于它）。

## Criterion of task success
- 用户知道任务成功的标志：输入问题后十秒内，不用翻页，在第一页看到目标页面（用户的原话是"正确版本的页面"）[U5, U14]。
- 十秒从提交搜索起算，到在第一页看到目标页面为止，不含点进去阅读；第一页就是结果的第一屏 [U14]。
- Not yet answered — "正确版本的页面"是否总是当前版本的页面，还是开发者用版本筛选选中的那个版本的页面。
- Not yet answered — 目标页面已经在第一页上、但开发者没有认出它来（例如没有命中段落可看）时，算不算"找到"。

## Glossary delta
See `docs/requirements/docs-search.glossary-delta.md` (proposed; merged only after the user confirms).

## Open questions
- 文档站的使用者是否都是开发者，还是还有其他读者（例如内部员工、评估者）也需要搜索功能服务？(unblocks: Requirement, 开发者)
- 已经下线的旧版本页面是否可以出现在搜索结果里（不做版本筛选时、做了版本筛选时），还是必须完全排除？(unblocks: Function, 下线 / 旧版本页面)
- U5 的"正确版本的页面"是否总是当前版本的页面，还是开发者用版本筛选选中的那个版本的页面？(unblocks: Criterion of task success, 目标页面)
- 开发者在文档站的版本选择器里选了一个旧版本之后，搜索是否就默认只搜这个旧版本？(unblocks: Requirement, 当前版本)
- 版本筛选一次只能选一个版本还是可以选多个？是否有"全部版本"的选项？(unblocks: Function, 版本筛选)
- 符合条件的当前版本页面不足五条时，旧版本页面是否补足前五条，还是结果少于五条？(unblocks: Function, 前五条)
- "不能比现在的页面慢"（约两秒）：是否指开发者在浏览器里约两秒内看到搜索结果，高峰时也一样？"两秒"是典型值还是最坏情况？(unblocks: System specification, 普通文档页面)
- 工作日上午高峰时大约每分钟多少次搜索？(unblocks: System specification, 日搜索量 / 高峰)
- 第一屏能显示多少条结果，每页一共多少条？(unblocks: System specification, 搜索结果 / 前五条 / 第一页)
- 命中段落大概多长（一句话、一段、若干字）？一个结果可以显示几段？(unblocks: Function, 命中段落)
- 作为 Function：正文和标题里一句话的任意连续部分都必须能搜到吗？有没有希望只按完整的词来匹配的情况？(unblocks: Function, 标题 / 正文)
- U1 提议的技术手段是已经决定、不在本次分析范围内的，还是仍由 Requirement Carrier 选择？Requirement Carrier 是谁？(unblocks: Requirement — opening utterance)
- 十秒是对每一次搜索的保证，还是对多数搜索？目标页面在第一页上但开发者没有认出它时，算不算"找到"？(unblocks: Criterion of task success, 任务成功标准)
