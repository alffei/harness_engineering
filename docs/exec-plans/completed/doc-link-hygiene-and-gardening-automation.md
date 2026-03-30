# 文档链接清理与整理自动化（Doc Link Hygiene And Gardening Automation）

Status: completed
Updated: 2026-03-27
Owner: engineering
Purpose: Record the plan for replacing workspace-specific absolute doc links and closing the automation gap around document gardening.

本 ExecPlan 依照 [docs/PLANS.md](../../PLANS.md) 维护。目标不是只修复一个链接，而是把这类问题纳入仓库自身的自动发现与验证回路。

## Purpose / Big Picture（目标与全局）

当前仓库中的若干 Markdown 文档把绝对路径写死成旧工作区前缀，导致在当前 checkout 中不可导航。同时，`docs:garden` 虽然存在，但未进入 `verify` 与 CI 闭环，文档整理仍依赖人工单独运行。完成后，仓库应使用相对路径表达内部导航，并能在本地与 CI 中自动执行文档整理检查。

## Progress（进度）

- [x] 修复 `AGENTS.md` 以及相关索引文档中的工作区绝对路径
- [x] 增加能发现工作区绝对路径的自动化检查
- [x] 将 `docs:garden` 接入 `npm run verify`
- [x] 同步更新相关文档并完成验证

## Surprises & Discoveries（意外与发现）

- 审计时发现不只 `AGENTS.md`，还有若干文档索引和说明文档使用了旧工作区前缀。
- `check-docs.mjs` 当前只检查文件存在、元数据和索引包含关系，并不会验证链接目标是否与当前工作区一致。

## Decision Log（决策记录）

2026-03-27：优先使用相对路径修复仓库内导航，避免把本地工作区布局编码进文档。

2026-03-27：将“发现硬编码工作区绝对路径”做成文档 guardrail，而不是靠人工 review 兜底。

2026-03-27：把 `docs:garden` 纳入 `npm run verify`，让文档整理进入默认验证闭环；CI 继续调用 `npm run verify` 即可继承该行为。

## Outcomes & Retrospective（结果与复盘）

仓库内部导航现在统一使用相对路径，避免了对本地工作区布局的隐式依赖。文档整理也不再是“记得再跑一下”的人工动作，而是进入了默认 `verify` 闭环，并在 CI 中经由 `npm run verify` 自动执行。

新增的文档链接卫生 helper 让这类问题变成可重复检查的仓库规则，而不是一次性清理。实施过程中还顺手补齐了 `README.en.md` 的元数据，说明扩大自动整理范围能够帮助仓库更早暴露被忽略的文档债务。
