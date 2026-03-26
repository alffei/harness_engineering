# 可靠性（Reliability）

Status: current
Updated: 2026-03-26
Owner: engineering
Purpose: Define the minimum reliability expectations for code and tooling in this repository.

每个功能都应该暴露验证路径。对 HTTP 面来说，这意味着路由级测试或 eval；对长寿命文档来说，这意味着新鲜度检查与责任归属。优先保证操作幂等、健康检查可观测、日志结构化，让人和 agent 都能更快定位问题。
