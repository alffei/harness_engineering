# 技术债跟踪（Tech Debt Tracker）

Status: current
Updated: 2026-03-26
Owner: engineering
Purpose: Track known compromises in the harness so future agent runs can refine them deliberately instead of rediscovering them.

## 当前条目

- 示例应用目前只使用文件型持久化。真实系统一旦引入更复杂的数据层，应补充生成式 schema 文档。
- 架构检查器目前覆盖 import 方向和层次存在性，但尚未检查文件尺寸预算或命名规范。
- 质量评分器目前较为基础。成熟仓库可以进一步引入趋势存储和阈值告警。
