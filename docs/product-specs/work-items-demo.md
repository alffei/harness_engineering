# Work Items 示例规格（Work Items Demo）

Status: current
Updated: 2026-03-26
Owner: engineering
Purpose: Define the user-visible behavior of the sample application that exercises the harness.

这个示例应用管理一个极小的 work item 队列。重点不在功能本身，而在于它提供了一个足够小的产品表面，能被 tests、eval 和结构化遥测共同验证。

## 用户可观察结果

1. 用户访问 `/` 时，可以看到当前 work item 摘要和列表。
2. 用户发送 `POST /api/work-items`，并在 JSON 中提供 `title`，即可创建新 work item。
3. 用户发送 `POST /api/work-items/:id/complete`，即可将 item 标记为已完成。
4. 运维者或 agent 可以通过 `/health` 和 `/api/metrics` 读取机器可读状态。

## 验收说明

`title` 去除首尾空白后必须非空，且不能超过配置的长度预算。重复完成同一个已完成 item 是幂等操作，接口返回当前记录，而不是报错。
