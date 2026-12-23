# VibeDesign-Video-Workflow

让 AI Agent 自动完成设计类口播与录屏视频剪辑，从原片到可编辑的 ChatCut 工程。

[English](README.en.md)

![默认视觉预设示意](assets/style-preview.svg)

示意图展示章节条、粉紫录屏窗口、单行字幕和可选头像的相对位置。

## 快速开始

克隆安装：

```sh
git clone https://github.com/cwanying6666-create/VibeDesign-Video-Workflow.git ~/.codex/skills/vibedesign-video-workflow
```

1. 将本仓库中的 Skill 目录复制到 Codex 的 `~/.codex/skills/vibedesign-video-workflow`，或使用支持 Agent Skills 的宿主安装。
2. 按 [连接说明](references/chatcut-setup.md) 添加 ChatCut 网页版 MCP 并完成授权。
3. 提供原片并发出剪辑指令。Agent 会询问是否有口播稿和相关素材（例如 B-roll、截图或参考视频），两项均可省略。示例：

> 用 VibeDesign-Video-Workflow 剪辑这段录屏，控制在三分钟左右，按口播稿插入 B-roll。

也可以直接要求「把截图里这两帧之间的内容删掉，并同步字幕」或者「给画面中的二维码加遮罩」。

## 功能

- 口播粗剪、重复句及卡顿清理
- B-roll 匹配、章节进度条、统一字幕
- 自定义头像、片尾、混音和设备原声处理
- 二维码动态遮罩、剪点与多轨同步
- 默认交付可编辑 ChatCut 工程，按需导出 MP4

## 自定义

复制 [config.example.json](config.example.json) 为 `config.local.json`，填写素材路径及本账户可访问的模板。相对视频及品牌素材路径以 workspace 为基准，参考帧相对 Skill 目录。各项可留空。默认粉紫录屏风格见 [视觉规范](references/visual-style.md)。

## 预览与验收

[验收清单](references/checklist.md) 覆盖实际画面、口播、字幕、音轨、遮罩和导出参数。

## 更新

若以 Git 仓库安装，在 Skill 目录查看上游更新，确认工作区没有未提交改动后进行快进更新（`git pull --ff-only`）。本机配置单独保存。参阅 [版本记录](CHANGELOG.md)。

## 适用环境

需要支持 Agent Skills、ChatCut 网页版 MCP 和必要的文件导入能力。账户权限及产品功能以实际工具为准。

## License

[MIT](LICENSE)
