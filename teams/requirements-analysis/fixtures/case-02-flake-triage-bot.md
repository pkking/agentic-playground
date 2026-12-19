# Fixture 02 — "CI flake triage bot" (synthetic recorded dialogue)

Synthetic, written for the team's fixtures; not a real user. Contains one correction (U9 replaces U5) so the handoff-fault variant has something to omit.

from: interviewer | to: ontologist, framer, reviewer | round: 1 | topic: flake-triage-bot

## Utterances

U1: 我是 vLLM-Ascend 的维护者，我们每天有几百个 CI 任务跑在自建的 NPU 机器上。

U2: 最头疼的是大约两成的失败其实是环境抖动，不是代码问题，但贡献者分不出来，要么反复重跑，要么来问我们。

U3: 我希望有一个机器人，失败后先判断这次失败是代码问题还是环境问题，是环境问题就自动重跑一次，并且把判断依据贴在 PR 里。

U4: 现在我们的做法是维护者人工看日志，凭经验认几种常见的报错关键字，很费时间，而且只有两三个人会认。

U5: 机器人判错的代价不大，重跑一次就好了。

U9: U5 说错了，判错的代价其实很大：如果是代码问题却被当成环境问题重跑了，会浪费一个小时以上的机器时间，还会掩盖真正的失败。

U6: 判断依据必须能点回日志的具体行，贡献者要能自己核对，不然他们不会信。

U7: 体验最好的情况是贡献者完全不用管：PR 上直接出现一条结论和证据链接，不需要来问维护者。

U8: 环境问题这个说法太笼统，我们内部叫"基础设施抖动"，专指机器、网络、调度这类和代码无关的失败。

U10: 用户就是两类人：外部贡献者和我们这几个维护者。

## Corrections
- U9 replaces U5

## Interpreter notes
(none)
