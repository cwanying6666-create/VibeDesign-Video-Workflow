# VibeDesign Video Workflow

An Agent Skill for editing narrated design tutorials and screen recordings into editable ChatCut projects.

[中文说明](README.md)

## Getting started

```sh
git clone https://github.com/cwanying6666-create/VibeDesign-Video-Workflow.git ~/.codex/skills/vibedesign-video-workflow
```

1. Copy the skill directory into `~/.codex/skills/vibedesign-video-workflow` or install it using a compatible Agent Skills host.
2. Connect to ChatCut Web MCP and authorize access. See [setup](references/chatcut-setup.md).
3. Provide a source video and ask your agent to use the skill. The agent checks whether you have a narration script and related assets, such as B-roll or screenshots. Both are optional.

## Features

- Remove repeated speech and unnecessary pauses.
- Match B-roll to narration, add chapter progress and styled captions.
- Configure branded assets, audio levels and dynamic privacy masks.
- Keep timeline layers synchronized and deliver an editable project or export MP4 on request.

Copy `config.example.json` to `config.local.json` to supply optional media and template settings. The [visual specification](references/visual-style.md) and [checklist](references/checklist.md) document the default style and verification workflow. The full workflow instructions are currently in Simplified Chinese.

## License

[MIT](LICENSE)
