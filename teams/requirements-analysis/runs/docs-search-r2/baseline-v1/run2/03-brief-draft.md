from: framer | to: reviewer | round: 1 | topic: docs-search-r2 | anchors: U1–U15 (U8 replaces U3)

# Requirement Brief — docs-search-r2

Status: draft
Run: `teams/requirements-analysis/runs/docs-search-r2/`

> 术语说明：Ontologist 本轮没有把任何 docs-search 领域术语标为 `defined`；本稿的领域术语全部是 Ontologist 拟议、待用户确认的，在每节首次出现时标注 *(pending confirmation)*。`GLOSSARY.md` 已定义、本稿按其本义使用的词只有 **Solution、Requirement Carrier、XY Problem**。本轮没有 `conflict` 术语。Ontologist 标为 `ambiguous` 的词——问题、页面（裸用）、目标页面、第一屏、搜索接口——本稿不用其歧义形式：说话者的原话照录；本稿自己的叙述改用 Ontologist 拟的规范术语（目标页面、第一屏、搜索结果出来、开发者的问题、搜索词），同样标注 *(pending confirmation)*。`unverified` 的部分（旧版本、下线、搜索结果出来）只在陈述里引用用户原话，不把未证实的部分当作已定。
>
> U3 已被 U8 取代，本稿不引用 U3。用户原话一律用直引号照录；「」内是本稿或 Ontologist 的转述，不是原话。

## Who the user is

- 用户是社区开发者 (Community Developer, pending confirmation)：文档站 (pending confirmation) "是给社区开发者用的" [U2]
- 他们是反馈问题的一方："他们反馈说在站内找不到想要的内容" [U2]
- 他们带着自己的问题来：开发者的问题 (pending confirmation) 是"遇到问题"里的那个问题，不是输入搜索框的文字（U5 的"输入问题"见下一节的说明） [U4]
- 开发者在文档站上选版本：当前版本 (pending confirmation) "就是开发者在文档站上选中的版本" [U11]
- 说话者（U1 的"我们"）站在文档站的一方："我们文档站需要部署一套 Elasticsearch 集群" [U1]；成功也是由说话者定义的："对我来说成功就是" [U5]

Unverified:
- 说话者与文档站的关系（运营方、文档团队、Requirement Carrier？），以及说话者本人是不是也是一名社区开发者。没有一句话说到。
- 社区开发者内部是否有不同人群（例如使用不同版本的开发者），他们是否都在同一个文档站上。没有一句话说到。
- "他们反馈"的渠道和数量（多少开发者反馈过）。没有一句话说到。

## What problem is solved

- 社区开发者"在站内找不到想要的内容" [U2]
- 由此产生的后果：只能"跑去搜索引擎搜"（搜索引擎 (pending confirmation)），并且"经常搜到旧版本的页面"（旧版本 (pending confirmation)，定义中「相对于什么」的部分 unverified） [U2]
- 找不到的原因，按说话者的说明，在搜索框 (pending confirmation) 的匹配方式上：现在的搜索框"是按整词匹配正文，但中文分词做得不对，所以一句话里的一部分搜不到"（整词匹配 (pending confirmation)、中文分词 (pending confirmation)、正文 (pending confirmation)） [U8]
- 标题 (pending confirmation) 也有同样的问题："标题也是一样的问题" [U8]
- 开发者要找的是目标页面 (pending confirmation)：U2 说的"想要的内容"、U4 说的"和当前版本对应的解决页面"、U5 说的"正确版本的页面"，Ontologist 读作同一个东西，规范名为目标页面 [U2, U4, U5]

Unverified:
- "一句话里的一部分"是输入的搜索词 (pending confirmation) 的一部分，还是文档页面 (pending confirmation) 正文里一句话的一部分。U8 两种读法都通，没有例子（Ontologist Q3）。
- 旧版本相对于什么：相对于开发者选中的当前版本，还是固定为「除最新发布版本 (pending confirmation) 之外的所有版本」（Ontologist Q1）。U12 只说「旧版本的页面」"只要没有下线就可以出现，但要在当前版本的页面后面"。
- 下线 (pending confirmation) 是整个版本的状态还是单个文档页面的状态；已下线的页面是否仍能通过 URL 直接打开；它们是「完全不出现在搜索结果里」（U12 的读法）还是只是「不能排在前面」（U7 的读法）（Ontologist Q2）。
- 开发者找不到内容、搜到旧版本页面之后付出的代价（例如照着旧页面操作出错）。U2 只说了行为，没有说后果。
- 现在的搜索结果里是否已经出现已下线的旧版本页面。U7 是对搜索结果的要求，不是对现状的描述。

## What method the user uses to solve it

- 开发者的使用过程，按说话者的描述："遇到问题时打开文档站，在搜索框里输入一句话或几个词，希望第一页就能看到和当前版本对应的解决页面，点进去就能解决" [U4]
- 输入的内容是搜索词 (pending confirmation)："一句话或几个词" [U4]
- 使用的功能是文档站的站内搜索 (pending confirmation)；一次搜索就是开发者提交一次搜索词 [U4, U6]
- 搜索针对的版本由开发者在文档站上选择：当前版本"就是开发者在文档站上选中的版本，没选的时候默认是最新发布版本" [U11]
- 站内找不到时的替代方法："跑去搜索引擎搜" [U2]

Unverified:
- 开发者除了站内搜索和搜索引擎之外是否还有别的方法（浏览目录、直接输入 URL、问人等）。没有一句话说到。
- 开发者点进目标页面之后做什么。U4 只说"点进去就能解决"。

### Solution（不属于用户的方法）

- U1 是一个 Solution（`GLOSSARY.md` 的本义）："我们文档站需要部署一套 Elasticsearch 集群，最好是三个节点，加中文分词插件" [U1]。它由 Requirement Carrier 决定，不是用户解决问题的方法，也不进入 Function 与 System Specification；记录在此，是因为它是本轮的 XY Problem 风险所在：需求在 U2–U5，集群、节点数和插件属于 Solution [U1, U2, U4, U5]

Unverified:
- 三节点 Elasticsearch 集群加中文分词插件是已经定下的约束，还是希望本次分析去质疑的一个选项（Ontologist Q7）。
- U9 的"搜索功能上线后"指的是新站内搜索的上线吗；上线的是对现有搜索框的替换，还是另加的功能。没有一句话说到。

## How to make the experience best

- 任务成功 (pending confirmation) 由说话者定义："对我来说成功就是：输入问题后十秒内不用翻页就能找到正确版本的页面" [U5]。其中"输入问题"的"问题"是歧义词（ambiguous）：Ontologist 读作输入的搜索词，而不是开发者的问题，待确认（Ontologist Q6）
- 十秒 (pending confirmation) 的起止："从提交搜索到在第一页看到目标页面，不含点进去阅读" [U14]
- 第一屏 (pending confirmation)：用户说"第一页就是结果的第一屏" [U14]；"不用翻页" [U5]。Ontologist 以第一屏为规范名，不用第一页（第一页暗示分页）
- 排在前面 (At the Front, pending confirmation) 的范围："排在前面指结果的前五条" [U12]
- 版本与下线对排序的约束：搜索结果 (pending confirmation) "不能把已经下线的旧版本页面排在前面" [U7]；"旧版本的页面只要没有下线就可以出现，但要在当前版本的页面后面" [U12]（旧版本、下线 unverified 的部分见上一节）
- 速度的上限：文档站"每天大概有两千次搜索，高峰集中在工作日上午"（高峰 (pending confirmation)），搜索接口"不能比现在的页面慢" [U6]；"现在的页面指普通的文档页面，打开大概两秒"，"搜索结果出来不能比它慢"（文档页面、搜索结果出来 (pending confirmation)，unverified 的是被测量的是哪一个） [U6, U13]
- 命中段落 (Matched Passage, pending confirmation)："最好结果里能直接显示命中的那一段正文，这样开发者不用逐个点开就能判断是不是自己要的" [U9]
- 版本筛选 (Version Filter, pending confirmation)："最好能按版本筛选，默认只搜当前版本" [U10]
- 两项"最好"之间的优先级："命中段落更重要，版本筛选可以放到后面" [U15]

Unverified:
- 速度的上限加在搜索接口（U6）上还是加在"搜索结果出来"（U13）上；两者是否都要满足（Ontologist Q4）。
- 第一屏能否放下五条结果；在"第一页"之内是否允许滚动（Ontologist Q5）。U14 把第一页等同于第一屏，U12 把排在前面定义为前五条，两者的关系没有说。
- 高峰时的搜索速率（每分钟或每秒多少次）。U6 只给了每天总量和高峰时段。
- 版本筛选"默认只搜当前版本"（U10）与"旧版本的页面只要没有下线就可以出现，但要在当前版本的页面后面"（U12）如何并存：默认情况下旧版本页面是出现还是不出现；当前版本没有匹配页面时旧版本页面能否进入前五；排序是否严格按版本优先而不论相关度（Ontologist Q8）。
- "最好"的两项（命中段落、版本筛选）是全部的期望，还是先想到的两项；它们是上线时就要，还是上线后再加（U9 的"搜索功能上线后"）。
- 十秒和两秒这两个数字是期望值还是硬性上限；超过时的后果。

## Glossary delta
See `docs/requirements/docs-search-r2.glossary-delta.md` (round 1, proposed, unmerged).

## Open questions

按能解锁的内容多少排序。第 1–8 条来自 Ontologist 第 1 轮的问题；第 9 条给 Interviewer。

- **版本与排序（U10、U12、U7）**：开发者没有改版本筛选时，搜索结果是只有当前版本的页面，还是也有旧版本页面排在后面？当前版本没有匹配页面时，旧版本页面能否进入前五？排序是否严格按版本优先、不论相关度？旧版本是相对于开发者选中的当前版本，还是固定为「除最新发布版本之外的所有版本」？下线是整个版本的状态还是单个页面的状态；已下线的页面是否还能通过 URL 打开；它们是完全不出现在结果里，还是只是不能排在前五？(unblocks: What problem is solved, How to make the experience best, 旧版本, 下线, 版本筛选, 排在前面)
- **分词失败的样子（U8）**："一句话里的一部分搜不到"是输入的搜索词的一部分，还是页面正文里一句话的一部分？请给一个现在搜不到的真实搜索词，以及它本应找到的页面。(unblocks: What problem is solved, 整词匹配, 中文分词, 搜索词)
- **速度的上限（U6、U13）**：「不能比普通的文档页面慢」（约两秒）是加在搜索接口的响应上，还是加在搜索结果出现在屏幕上？高峰时每分钟大约有多少次搜索？十秒和两秒是期望值还是硬性上限？(unblocks: How to make the experience best, 搜索结果出来, 高峰, 十秒)
- **第一屏与前五条（U5、U12、U14）**：开发者常用的设备上，一屏能放下五条结果吗？在"第一页"之内允许滚动吗？(unblocks: How to make the experience best, 第一屏, 排在前面)
- **"问题"的两种意思（U4、U5）**：U5 的"输入问题"是指输入的搜索词，而开发者的问题是他们要解决的那个麻烦，两者是不同的东西，对吗？(unblocks: Who the user is, What method the user uses to solve it, 搜索词, 开发者的问题)
- **Elasticsearch 集群是否已定（U1）**：三节点集群加中文分词插件是已经定下的约束，还是希望本次分析质疑的一个选项？(unblocks: What method the user uses to solve it, Solution)
- **"搜索功能上线"（U9）**：U9 说的"搜索功能上线后"是指新的站内搜索上线吗？命中段落和版本筛选是上线时就要，还是上线后再加？除了这两项，对体验还有别的期望吗？(unblocks: How to make the experience best, 命中段落, 版本筛选)
- **说话者与用户（U1、U2、U5）**：您（"我们文档站"）是文档站的运营方吗？您本人也是社区开发者吗？"他们反馈"是通过什么渠道、大约有多少开发者？找到旧版本页面给开发者造成了什么后果？(unblocks: Who the user is, What problem is solved, 社区开发者)
- （给 Interviewer）U3 已被 U8 取代，Ontologist 的术语表里 搜索框、标题、正文 仍列有 U3 锚点；请在下一轮让 Ontologist 以 U8 为准重新核对锚点。(unblocks: Glossary delta)
