import { access, writeFile } from "node:fs/promises";
import path from "node:path";

const rootDirectory = process.cwd();

async function exists(relativePath) {
  try {
    await access(path.join(rootDirectory, relativePath));
    return true;
  } catch {
    return false;
  }
}

async function metric(name, weight, condition, note) {
  const passed = await condition();
  return {
    name,
    weight,
    passed,
    score: passed ? weight : 0,
    note
  };
}

const metrics = await Promise.all([
  metric(
    "系统记录",
    20,
    async () =>
      (await exists("AGENTS.md")) &&
      (await exists("docs/design-docs/core-beliefs.md")) &&
      (await exists("docs/product-specs/work-items-demo.md")) &&
      (await exists("docs/exec-plans/completed/harness-template-bootstrap.md")),
    "入口地图、规格与计划都已版本化沉淀在仓库中。"
  ),
  metric(
    "架构护栏",
    20,
    async () =>
      (await exists("scripts/check-architecture.mjs")) &&
      (await exists("src/domains/work-items/service.js")) &&
      (await exists("src/app/wiring.js")),
    "层次边界与 provider 注入已经被编码为可检查约束。"
  ),
  metric(
    "反馈回路",
    20,
    async () =>
      (await exists("tests/server.test.js")) &&
      (await exists("scripts/run-evals.mjs")) &&
      (await exists(".github/workflows/ci.yml")),
    "仓库可以在本地与 CI 中自我验证。"
  ),
  metric(
    "可观测性",
    20,
    async () =>
      (await exists("src/providers/telemetry/in-memory-telemetry.js")) &&
      (await exists("docs/RELIABILITY.md")),
    "运行时暴露了可检查的健康状态与遥测信息。"
  ),
  metric(
    "漂移治理",
    20,
    async () =>
      (await exists("scripts/check-docs.mjs")) &&
      (await exists("scripts/doc-gardener.mjs")) &&
      (await exists("docs/QUALITY_SCORE.md")),
    "仓库可以检测文档老化并发布质量评分。"
  )
]);

const totalScore = metrics.reduce((sum, item) => sum + item.score, 0);
const timestamp = new Date().toISOString();
const jsonOutputPath = path.join(rootDirectory, "docs/generated/quality-report.json");
const markdownOutputPath = path.join(rootDirectory, "docs/generated/quality-report.md");

await writeFile(
  jsonOutputPath,
  `${JSON.stringify(
    {
      generatedAt: timestamp,
      totalScore,
      metrics
    },
    null,
    2
  )}\n`,
  "utf8"
);

const markdown = `# 质量报告（Quality Report）

Status: current
Updated: 2026-03-26
Owner: generated
Purpose: Publish the latest harness quality score so drift can be inspected by humans and agents.

生成时间：${timestamp}

总分：${totalScore}/100

## 评分维度

${metrics
  .map(
    (item) =>
      `- ${item.name}: ${item.score}/${item.weight}. ${item.note}`
  )
  .join("\n")}
`;

await writeFile(markdownOutputPath, markdown, "utf8");

console.log(`Quality score: ${totalScore}/100`);
