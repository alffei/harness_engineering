# AGENTS.md

Status: current
Updated: 2026-03-26
Owner: engineering
Purpose: Provide a stable map for coding agents working in this repository.

这个仓库按 agent 可读性来设计。把仓库本身当成真相来源（source of truth）。如果某条规则、决策或产品约束会影响后续实现，就把它写回仓库，而不是假设下一个 agent 还能记得聊天上下文。

## 入口文件

在进行非平凡修改前，按这个顺序读取：

1. [README.md](/Users/chenpf/Documents/workspace/harness_engineering/README.md)
2. [ARCHITECTURE.md](/Users/chenpf/Documents/workspace/harness_engineering/ARCHITECTURE.md)
3. [docs/design-docs/core-beliefs.md](/Users/chenpf/Documents/workspace/harness_engineering/docs/design-docs/core-beliefs.md)
4. [docs/PRODUCT_SENSE.md](/Users/chenpf/Documents/workspace/harness_engineering/docs/PRODUCT_SENSE.md)
5. [docs/QUALITY_SCORE.md](/Users/chenpf/Documents/workspace/harness_engineering/docs/QUALITY_SCORE.md)

更深入的上下文从 [docs/design-docs/index.md](/Users/chenpf/Documents/workspace/harness_engineering/docs/design-docs/index.md) 和 [docs/product-specs/index.md](/Users/chenpf/Documents/workspace/harness_engineering/docs/product-specs/index.md) 进入。

## 计划（Planning）

如果改动跨多个文件、引入新架构、实现周期较长，或需要多轮推进，就在 [docs/exec-plans/](/Users/chenpf/Documents/workspace/harness_engineering/docs/exec-plans) 下创建或更新 ExecPlan，并遵守 [docs/PLANS.md](/Users/chenpf/Documents/workspace/harness_engineering/docs/PLANS.md)。

ExecPlan 是活文档。推进过程中持续维护 `Progress`、`Surprises & Discoveries`、`Decision Log`、`Outcomes & Retrospective` 这几个章节。

## 工作规则

- 不要依赖隐藏上下文。凡是有长期价值的信息，都要沉淀到仓库。
- 保持 `AGENTS.md` 短小；细节下沉到 `docs/`。
- 行为变化时，同步更新相关 spec 或 design doc。
- 优先做可观察、可验证的增量修改。
- 遵守现有分层架构，不要从 UI 直接绕过 service 访问底层状态。
- provider 实现在 `src/providers`，注入发生在 `src/app/wiring.js`；领域代码不要直接 import provider 实现。
- 代码优先显式、朴素、可读，不追求炫技抽象。
- 保留结构化日志和 metrics，让运行时持续可检查。

## 常用命令

在 `/Users/chenpf/Documents/workspace/harness_engineering` 下运行：

- `npm run verify`：生成文档并执行 guardrail、测试、eval、质量评分。
- `npm start`：以 `PORT` 或默认 `3000` 启动示例应用。
- `npm run docs:garden`：扫描陈旧或缺失元数据的文档。
- `node scripts/run-evals.mjs`：直接运行可观察结果导向的验收场景。

## 架构护栏

- 领域层次严格单向流动：`types -> config -> repo -> service -> runtime -> ui`。
- 领域代码只能依赖同一领域中更早的层，或者共享 `src/utils`。
- provider 实现集中在 `src/providers`，由 `src/app/wiring.js` 负责接线。
- 这个模板不允许跨领域 import。
- 这些规则由 [scripts/check-architecture.mjs](/Users/chenpf/Documents/workspace/harness_engineering/scripts/check-architecture.mjs) 强制执行。

## 文档护栏

- Markdown 文档必须带 `Status`、`Updated`、`Owner`、`Purpose` 元数据。
- 索引文档必须链接到子文档。
- 生成式文档统一放在 [docs/generated/](/Users/chenpf/Documents/workspace/harness_engineering/docs/generated)。
- 文档新鲜度由 [scripts/check-docs.mjs](/Users/chenpf/Documents/workspace/harness_engineering/scripts/check-docs.mjs) 检查。

## 完成定义

一个改动在满足下面 4 条前不算完成：

1. 行为已经实现。
2. 相关文档或计划已经同步更新。
3. `npm run verify` 通过。
4. 一个只阅读仓库的新 agent 仍然可以理解并继续这项工作。
