# 生成文档目录（Generated Docs）

Status: current
Updated: 2026-03-26
Owner: engineering
Purpose: Explain which artifacts in this directory are generated and which scripts own them.

这个目录中的内容由脚本生成，可安全覆盖：

- `domain-schema.md` 由 `npm run generate:docs` 生成
- `quality-report.md` 和 `quality-report.json` 由 `npm run quality:score` 生成
