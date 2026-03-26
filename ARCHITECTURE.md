# 架构说明（Architecture）

Status: current
Updated: 2026-03-26
Owner: engineering
Purpose: Define the repository-level structure and dependency rules that keep the codebase legible to coding agents.

## 仓库形态

仓库被分成四类资产：

- `src/`：产品代码。
- `scripts/`：可执行的 guardrail 与维护工具。
- `docs/`：版本化知识库与执行计划。
- `.github/`：CI 定义，保证远端也执行同一套 harness。

## 领域分层模型

每个业务领域遵循固定层次：

1. `types`：输入校验与持久领域数据结构。
2. `config`：从环境或默认值推导领域配置。
3. `repo`：面向持久化的读写操作。
4. `service`：业务规则与流程编排。
5. `runtime`：传输适配、请求处理、页面模型。
6. `ui`：纯展示层。

依赖方向只能单向前进。后层可以依赖前层，前层绝不能反向依赖后层。

## Providers

时钟、持久化、遥测等实现型能力放在 `src/providers/`。它们在 `src/app/wiring.js` 中创建并以接口形式注入领域层。这样领域逻辑更易测试，也让 agent 可以在不先读完全部基础设施代码的情况下理解业务。

## 共享工具

只有真正低层、与产品无关的帮助函数才允许进入 `src/utils/`。如果某个工具已经携带明显领域语义，就应该移回对应领域，而不是让 `utils` 变成杂物抽屉。

## 护栏

- [scripts/check-architecture.mjs](/Users/chenpf/Documents/workspace/harness_engineering/scripts/check-architecture.mjs) 负责校验层次与 import 方向。
- [scripts/check-docs.mjs](/Users/chenpf/Documents/workspace/harness_engineering/scripts/check-docs.mjs) 负责校验文档质量与新鲜度。
- [scripts/run-evals.mjs](/Users/chenpf/Documents/workspace/harness_engineering/scripts/run-evals.mjs) 负责校验用户可观察行为。
- [scripts/quality-score.mjs](/Users/chenpf/Documents/workspace/harness_engineering/scripts/quality-score.mjs) 负责生成机器可读的质量快照。
