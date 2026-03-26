# 质量评分（Quality Score）

Status: current
Updated: 2026-03-26
Owner: engineering
Purpose: Define the rubric used to score repository readiness and detect harness drift over time.

当前评分由 [scripts/quality-score.mjs](/Users/chenpf/Documents/workspace/harness_engineering/scripts/quality-score.mjs) 生成，并写入 [docs/generated/quality-report.md](/Users/chenpf/Documents/workspace/harness_engineering/docs/generated/quality-report.md)。

## 评分维度

1. 系统记录：关键设计、规格和计划是否已经在仓库中版本化。
2. 架构护栏：依赖方向和层次规则是否由脚本机械检查。
3. 反馈回路：tests、eval 和 CI 是否验证用户可观察结果。
4. 可观测性：运行系统是否暴露健康状态、日志和 metrics。
5. 漂移治理：仓库是否能发现文档老化并发布质量快照。
