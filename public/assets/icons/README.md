# Brand icon library

Official / recognizable full-color brand marks used by the MIRAGE hero constellation and reusable elsewhere.

## Conventions

- One file per brand (`{id}.svg` preferred; crisp transparent `.png` when no clean official SVG exists).
- Store assets in **full vivid brand color** (or official dark-mode light variants for pure-black marks such as GitHub, Vercel, Next.js, Cursor, Notion, OpenAI).
- Runtime rest state dims/desaturates via CSS; hover / spotlight restores full color — do not bake grayscale into the files.
- Registry: `src/data/brand-icons.ts` (`id`, `label`, `src`, `brandColor`, `category`, `featured`).

## Sources (high level)

| Brand | File | Notes |
| --- | --- | --- |
| Grok Bot | `grok-bot.png` / `.svg` | Character mark (black disc + white eyes) |
| Muse | `muse.png` | Meta Muse charm (transparent HD) |
| Hermes Agent | `hermis-agent.png` | Nous Research official icon |
| Microsoft Teams | `microsoft-teams.png` / `.svg` | Fluent full-color mark |
| Figma / Slack / Gemini / Canva | `*.svg` | Official multi-color / gradient SVGs |
| Codex | `codex.svg` | UXWing Codex mark |
| API / Webhooks | `api-webhooks.png` | Flaticon API glyph |
| Remaining tools | `*.svg` | Official / svgl / simple-icons brand paths |
