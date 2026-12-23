# ChatCut 网页版 MCP

所有剪辑及云端工程修改通过 [ChatCut 网页版](https://app.chatcut.io/zh/) MCP 执行。

1. 检查宿主已有的 ChatCut MCP 工具或执行 `codex mcp get chatcut`。
2. 首次配置时遵循 ChatCut 官方连接入口。Codex CLI 支持 `codex mcp add chatcut --url https://api.chatcut.io/api/external-mcp/mcp`。已有官方连接配置（包括所需请求头）应复用。
3. 若 MCP 握手返回 `Auth required` 或缺少授权，运行 `codex mcp login chatcut`，由用户完成 MCP OAuth 授权。网页登录和 MCP 授权是两个步骤。CLI 显示登录成功后，按宿主机制刷新 MCP 工具。
4. 确认当前会话实际出现 ChatCut MCP 工具，并成功调用项目列表或工程读取工具（如 `list_projects`、`read_project`）验证连接。若登录成功而当前会话仍缺少工具或保留初始化认证错误，尝试刷新工具；宿主不支持刷新时，在新会话继续执行原剪辑任务。已有工程按用户指定的工程 ID 或链接操作。
5. 本地文件导入优先通过 MCP 支持的导入方式；需要网页编辑器或用户手动选择本地文件时，只用它完成素材导入，随后回到 MCP 剪辑。确认上传范围，按实际结果检查资产和转录状态。

ChatCut Desktop 仅在用户明确选择桌面端时使用。连接不可用时明确指出具体阻碍及已完成的授权步骤。
