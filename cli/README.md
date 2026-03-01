# GitHub Copilot Enhancer CLI

> The official CLI — uses `degit` under the hood, no npm account needed.

## Usage

```bash
npx degit piyushkghosh/GithubCopilotEnhancer/.github .github
```

That's it. This downloads **only** the `.github` folder into your project using [degit](https://github.com/Rich-Harris/degit) — no publishing, no login, just Node.js.

## What Gets Installed

```
.github/
├── copilot-instructions.md  ← auto-loaded by Copilot
├── agents/                  ← 20 specialist agents
├── skills/                  ← 36 domain skills
├── prompts/                 ← 11 prompt files
└── scripts/                 ← validation scripts
```

## How It Works

`degit` fetches a tarball of a specific subdirectory from GitHub without cloning the full repo. It:
- Downloads only what you need (the `.github` folder)
- Requires no authentication
- Works offline-friendly (caches the tarball)
- Is the same tool used by frameworks like SvelteKit for scaffolding
