# ExecPlan 规范（Plans）

Status: current
Updated: 2026-03-26
Owner: engineering
Purpose: Define how to write self-contained execution plans for complex work in this repository.

ExecPlan 是面向复杂任务的“设计 + 交付”活文档。一个好的计划应该足够自包含，让新的 agent 只读这份计划和仓库，就能继续推进，而不需要回到聊天历史里考古。

## 什么时候使用

当工作涉及明显研究、多文件修改、架构变化、不确定实现路径，或者预计需要不止一轮编码推进时，就应该创建或更新 ExecPlan。

## 必需章节

每个 ExecPlan 都必须包含：

- `Purpose / Big Picture`
- `Progress`
- `Surprises & Discoveries`
- `Decision Log`
- `Outcomes & Retrospective`

## 写作规则

- 写清楚改动完成后，用户或运维者能观察到什么。
- 写明推进所依赖的文件、命令和验证输出。
- 用平实语言定义项目内术语。
- 随实现进展持续更新，而不是结束时一次性补文档。
- 除 `Progress` 章节外，优先写连贯叙述而不是散碎 checklist。

## 实施规则

- 不要在“代码改了”时停下，要一直做到行为可验证。
- 如果能合理消除歧义，就直接把答案写回计划。
- 把高风险工作拆成独立可验证的里程碑。
- 记录关键设计决策的原因，让后续贡献者不用靠猜测接手。
