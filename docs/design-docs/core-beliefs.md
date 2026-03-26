# 核心信念（Core Beliefs）

Status: current
Updated: 2026-03-26
Owner: engineering
Purpose: Capture the engineering beliefs that shape the harness and keep coding agents productive over time.

这个仓库默认“人负责引导，agent 负责执行”。真正稀缺的是人的注意力，所以系统应该让 agent 低成本理解代码库、验证行为、修复漂移。

## 信念

1. 仓库是系统记录。如果知识不在仓库里，后续 agent 就无法稳定使用它。
2. `AGENTS.md` 是地图，不是说明书。细节应该放进被链接的文档，而不是堆在一大块提示词里。
3. 计划是第一类资产。复杂任务应留下可继续执行的自包含 ExecPlan。
4. 可观察结果比“内部自我陈述”更重要。验证应针对行为，而不是只针对实现细节。
5. 架构约束是效率乘数。能机械检查的规则，就不要只靠人类自觉。
6. provider 注入优于环境式依赖。基础设施显式后，领域推理会简单得多。
7. 漂移是常态。持续清理和打分应该成为稳态流程，而不是专项运动。
