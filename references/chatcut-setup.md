# ChatCut 网页版 MCP

默认通过 [ChatCut 网页版](https://app.chatcut.io/zh/)编辑云端工程。

1. 检查宿主已有的 ChatCut MCP 工具或执行 `codex mcp get chatcut`。
2. 首次配置时遵循 ChatCut 官方连接入口。Codex CLI 支持 `codex mcp add chatcut --url https://api.chatcut.io/api/external-mcp/mcp`。已有官方连接配置（包括所需请求头）应复用。
3. 若需要 OAuth 登录，运行 `codex mcp login chatcut`，由用户完成授权。按宿主提示刷新工具。
4. 使用可用的项目列表或工程读取工具验证连接，例如 `list_projects`、`read_project`。已有工程按用户指定的工程 ID 或链接操作。
5. 本地文件导入优先通过 ChatCut 当前支持的编辑器导入能力。确认上传范围，按实际结果检查资产和转录状态。

ChatCut Desktop 仅在用户明确选择桌面端时使用。已配置但工具未出现在当前会话时，检查宿主刷新机制及连接状态，必要时在新会话继续。连接不可用时明确指出具体阻碍。
