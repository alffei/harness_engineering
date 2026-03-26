import { writeFile } from "node:fs/promises";
import path from "node:path";
import { createWorkItemsConfig } from "../src/domains/work-items/config.js";
import {
  WORK_ITEM_STATUSES,
  WORK_ITEMS_STORAGE_VERSION
} from "../src/domains/work-items/types.js";

const rootDirectory = process.cwd();
const config = createWorkItemsConfig();
const outputPath = path.join(rootDirectory, "docs/generated/domain-schema.md");

const contents = `# 领域结构（Domain Schema）

Status: current
Updated: 2026-03-26
Owner: generated
Purpose: Describe the generated domain contract for the sample work item application.

## Work Item 实体

- 存储版本：${WORK_ITEMS_STORAGE_VERSION}
- 合法状态：${WORK_ITEM_STATUSES.join("、")}
- 标题最大长度：${config.maxTitleLength}

## HTTP 接口面

- \`GET /\`：渲染 HTML 仪表盘
- \`GET /health\`：返回服务状态与摘要
- \`GET /api/metrics\`：返回结构化计数器、耗时与最近日志
- \`GET /api/work-items\`：列出当前 work item
- \`POST /api/work-items\`：用 \`{ "title": string }\` 创建 work item
- \`POST /api/work-items/:id/complete\`：将某个 item 标记为已完成
`;

await writeFile(outputPath, contents, "utf8");
console.log(`Wrote ${path.relative(rootDirectory, outputPath)}.`);
