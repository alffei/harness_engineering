# 启动 Harness 模板仓库（Bootstrap Harness Template）

Status: completed
Updated: 2026-03-26
Owner: engineering
Purpose: Record the initial plan, decisions, and outcomes for bootstrapping this harness engineering template.

本 ExecPlan 依照 [docs/PLANS.md](/Users/chenpf/Documents/workspace/harness_engineering/docs/PLANS.md) 维护。未来的贡献者应该只读这份文档，就能理解这个仓库为何被搭成现在的样子。

## Purpose / Big Picture（目标与全局）

构建一个 starter repository，让 harness engineering 以可执行模式落地，而不是停留在理念层。完成后，贡献者应能通过一条命令启动验证链路，看到一个可运行的样例应用、机器可读的遥测接口，以及清晰的文档入口。

## Progress（进度）

- [x] 定义仓库结构与短小的 `AGENTS.md`
- [x] 建立设计、产品、计划、质量、可靠性、安全文档体系
- [x] 实现带 provider 注入的分层样例应用
- [x] 增加架构和文档 guardrail 脚本
- [x] 增加 eval 场景与 CI 入口
- [x] 生成质量报告与领域结构文档

## Surprises & Discoveries（意外与发现）

最小但有用的模板既不能只有文档，也不能只有代码。只有当仓库同时具备“可运行表面”和“仓库自我约束脚本”时，harness 才真正可信。

保持零外部依赖显著降低了样板的理解成本。使用 Node 原生运行时、测试器和 fetch，使模板更便于复制与验证。

## Decision Log（决策记录）

2026-03-26：选择零依赖的 Node 24 方案，让模板能在最小安装成本下同时展示 HTTP、tests、eval 和生成式文档。

2026-03-26：只保留单个示例领域，而不是多领域并存，以确保早期 agent 能快速完整摄入整个仓库。

2026-03-26：把质量评分写成生成式产物，而不是手写表格，便于后续演进为自动漂移监控。

## Outcomes & Retrospective（结果与复盘）

仓库已经具备 harness 的核心形态：入口地图、持久记忆、架构约束、可观察行为与持续整理。后续新增的工作主要会是产品特定内容，而不是重复发明 harness 本身。
