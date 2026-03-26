# 安全默认值（Security）

Status: current
Updated: 2026-03-26
Owner: engineering
Purpose: Capture the default security stance for this starter repository.

所有外部输入都应在边界处校验。避免在仓库受控范围之外做隐式文件写入。优先显式配置而不是神秘默认值。如果后续引入 secrets 或外部服务，要明确记录其进入系统的位置，并提供不依赖生产凭证的验证路径。
