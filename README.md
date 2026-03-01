# 🚀 GitHub Copilot Enhancer

> AI Agent Capability Expansion Toolkit for GitHub Copilot in VS Code

**20 Specialist Agents** · **36 Skills** · **11 Prompt Files** · **20 Validation Scripts**

---

## What is GitHub Copilot Enhancer?

GitHub Copilot Enhancer supercharges GitHub Copilot by adding:

- **Specialist Agents** — Role-based AI personas (frontend, backend, security, testing, etc.) that you invoke with `@agent-name` in Copilot Chat
- **Skills** — Domain-specific knowledge modules auto-loaded by Copilot when relevant
- **Prompt Files** — Reusable command prompts for common workflows (brainstorm, debug, deploy, etc.)
- **Validation Scripts** — Python scripts for automated code quality, security, and performance checks

---

## ⚡ Quick Install

Run this in any project directory:

```bash
npx degit piyushkghosh/GithubCopilotEnhancer/.github .github
```

This downloads **only** the `.github/` folder. No npm account needed — just Node.js.

**Alternative (curl):**

```bash
curl -sL https://api.github.com/repos/piyushkghosh/GithubCopilotEnhancer/tarball/main \
  | tar -xz --strip-components=2 --wildcards '*/copilot-kit/.github/*' -C .
```

---

## 🚀 Usage

### Use agents in VS Code

Open Copilot Chat and type:

```
@orchestrator Review and improve the authentication system
@frontend-specialist Build a responsive dashboard
@backend-specialist Create a REST API for user management
@debugger Fix the memory leak in the data processing pipeline
```

### Use prompt files

Prompt files are accessible in VS Code Copilot Chat. They provide structured workflows:

- **brainstorm** — Explore options before committing to implementation
- **create** — Create new features from scratch
- **debug** — Systematic debugging workflow
- **deploy** — Production deployment checklist
- **plan** — Task breakdown and planning

---

## 📂 Directory Structure

```
.github/
├── copilot-instructions.md    # Auto-loaded workspace instructions
├── agents/                    # 20 specialist agents
│   ├── orchestrator.agent.md
│   ├── frontend-specialist.agent.md
│   ├── backend-specialist.agent.md
│   └── ... (17 more)
├── skills/                    # 36 domain skills
│   ├── clean-code/SKILL.md
│   ├── react-best-practices/SKILL.md
│   └── ... (34 more)
├── prompts/                   # 11 prompt files
│   ├── brainstorm.prompt.md
│   ├── debug.prompt.md
│   └── ... (9 more)
└── scripts/                   # Validation scripts
    ├── checklist.py
    └── verify_all.py
```

---

## 🤖 Available Agents

| Agent | Use For | Invoke With |
|-------|---------|-------------|
| **Orchestrator** | Multi-agent coordination | `@orchestrator` |
| **Frontend Specialist** | React, Next.js, UI/UX | `@frontend-specialist` |
| **Backend Specialist** | APIs, Node.js, server logic | `@backend-specialist` |
| **Database Architect** | Schema design, SQL, migrations | `@database-architect` |
| **Mobile Developer** | React Native, Flutter | `@mobile-developer` |
| **Security Auditor** | OWASP, vulnerability review | `@security-auditor` |
| **Test Engineer** | Unit, E2E, coverage | `@test-engineer` |
| **Debugger** | Root cause analysis | `@debugger` |
| **DevOps Engineer** | CI/CD, Docker, deployment | `@devops-engineer` |
| **Project Planner** | Task breakdown, roadmap | `@project-planner` |
| **Performance Optimizer** | Web Vitals, profiling | `@performance-optimizer` |
| **SEO Specialist** | Search ranking, meta tags | `@seo-specialist` |
| **Game Developer** | Unity, Godot, Phaser | `@game-developer` |
| **Penetration Tester** | Active security testing | `@penetration-tester` |
| **Documentation Writer** | Docs, README, API docs | `@documentation-writer` |
| **Product Manager** | Requirements, user stories | `@product-manager` |
| **Product Owner** | Strategy, backlog, MVP | `@product-owner` |
| **QA Automation** | E2E automation, CI pipelines | `@qa-automation-engineer` |
| **Code Archaeologist** | Legacy code, refactoring | `@code-archaeologist` |
| **Explorer Agent** | Codebase discovery | `@explorer-agent` |

---

## 🧩 How It Works

### Auto-Detection (Skills)

Copilot uses **progressive loading** to auto-detect which skills are relevant:

1. On every chat, Copilot reads the `name` and `description` from each `SKILL.md`
2. When your conversation matches a skill's description, Copilot loads the full instructions
3. The skill's rules and patterns are applied to generate better responses

**You don't need to manually select skills — Copilot does it automatically.**

### Agent Routing

The `copilot-instructions.md` file includes an **intelligent routing protocol** that guides Copilot to:

1. Analyze your request's domain (frontend, backend, security, etc.)
2. Select the most appropriate agent
3. Apply that agent's specialized persona and rules
4. Announce which agent expertise is being applied

### Agent Handoffs

Agents can delegate tasks to other agents using Copilot's **handoff** feature. For example:
- `@orchestrator` can hand off to `@frontend-specialist` for UI work
- `@backend-specialist` can hand off to `@database-architect` for schema changes
- `@frontend-specialist` can hand off to `@test-engineer` for component tests

---

## 🛠️ Validation Scripts

Run quality checks from your terminal:

```bash
# Quick validation
python .github/scripts/checklist.py .

# Full pre-deployment check
python .github/scripts/verify_all.py . --url http://localhost:3000
```

---

## 📊 Coverage

| Category | Agents | Skills |
|----------|--------|--------|
| Frontend | 1 | 4 |
| Backend | 1 | 3 |
| Database | 1 | 1 |
| Mobile | 1 | 1 |
| Security | 2 | 2 |
| Testing | 2 | 3 |
| DevOps | 1 | 2 |
| Planning | 3 | 3 |
| Other | 8 | 17 |
| **Total** | **20** | **36** |

---

## 🔗 Credits

Adapted from [Antigravity Kit](https://github.com/vudovn/antigravity-kit) — the original AI agent toolkit for Gemini/Claude Code.

---

## 📄 License

MIT
