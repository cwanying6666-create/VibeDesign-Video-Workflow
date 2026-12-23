---
name: vibedesign-video-workflow
description: 用 ChatCut 网页版 MCP 剪辑设计教程、AI 工具演示、产品录屏和口播视频，提供粗剪、B-roll、字幕、章节进度条、混音、遮罩及可编辑工程交付。也用于已有 ChatCut 工程的局部修改。
---

# VibeDesign-Video-Workflow

将原片、口播稿与演示素材制作成可编辑的 ChatCut 工程。默认采用粉紫渐变录屏包装和黄色章节进度条。已有工程或用户指定的视觉参考优先。

## 第一步：连接 ChatCut 网页版 MCP

按 [ChatCut 连接说明](references/chatcut-setup.md) 验证网页 MCP、账户与指定工程的访问权限。首次连接按官方入口完成配置和 OAuth 授权，再验证工具。已连接则直接复用。

## 第二步：明确需求和输入

- 判断用户要新建工程、局部修改、剪辑思路还是导出成片。用户只要方案时，先交付方案。
- 核对原片、对应口播稿、B-roll、目标时长、画幅与可选包装素材。只问影响剪辑且无法从现有信息判断的问题。
- 读取 [配置示例](config.example.json)；如存在 `config.local.json`，用它作为本机默认素材和模板配置。用户本轮提供的素材优先。默认日期文件夹规则见剪辑规范。

## 第三步：粗剪和 B-roll

按 [剪辑流程](references/editing-workflow.md) 核对原片参数、转录、口播结构与剪点。基于实际口播选择 B-roll，保留重要演示和有意义的原声试听。按实际需要安排时间，不为固定片长牺牲演示效果。

## 第四步：视觉包装和字幕

按 [视觉规范](references/visual-style.md) 应用字幕、章节进度条、头像、推荐卡片等组件。可复用 [字幕预设](templates/caption-style.json) 和 [章节进度条 JSX](templates/chapter-progress.jsx)。参考用户提供的画面优先；本机已有视觉参考时按配置读取。

## 第五步：音频和隐私处理

按 [混音规则](references/audio-rules.md) 区分口播、设备原声、BGM、片尾音效。对用户要求隐藏的信息添加独立遮罩并覆盖其完整出现时段。

## 第六步：验收和交付

按 [验收清单](references/checklist.md) 实际核查时间线、预览、剪点与音频。局部修改时保持其余内容并同步移动相关轨道。默认给出可编辑工程链接；仅在用户要求导出时生成 MP4，保留旧成片版本。清楚说明无法实际核查的项目。
