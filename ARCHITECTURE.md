# Copilot Kit Architecture

> Comprehensive AI Agent Capability Expansion Toolkit for GitHub Copilot

---

## 📋 Overview

Copilot Kit is a modular system consisting of:

- **20 Specialist Agents** - Role-based AI personas (`.agent.md` files)
- **36 Skills** - Domain-specific knowledge modules (`SKILL.md` files)
- **11 Prompt Files** - Reusable command prompts (`.prompt.md` files)

---

## 🏗️ Directory Structure

```plaintext
.github/
├── copilot-instructions.md  # Global workspace instructions (auto-loaded)
├── agents/                  # 20 Specialist Agents (*.agent.md)
├── skills/                  # 36 Skills (SKILL.md format)
├── prompts/                 # 11 Prompt Files (*.prompt.md)
├── scripts/                 # Master Validation Scripts
└── instructions/            # Scoped instructions (optional)
```

---

## 🤖 Agents (20)

Specialist AI personas for different domains. Invoke with `@agent-name` in VS Code Copilot Chat.

| Agent                    | Focus                      | Handoffs To                                              |
| ------------------------ | -------------------------- | -------------------------------------------------------- |
| `@orchestrator`          | Multi-agent coordination   | frontend, backend, security, testing, devops, debug, plan |
| `@project-planner`       | Discovery, task planning   | orchestrator                                              |
| `@frontend-specialist`   | Web UI/UX                  | test-engineer, performance-optimizer                      |
| `@backend-specialist`    | API, business logic        | database-architect, test-engineer, security-auditor       |
| `@database-architect`    | Schema, SQL                | backend-specialist                                        |
| `@mobile-developer`      | iOS, Android, RN           | test-engineer                                             |
| `@game-developer`        | Game logic, mechanics      | test-engineer                                             |
| `@devops-engineer`       | CI/CD, Docker              | -                                                         |
| `@security-auditor`      | Security compliance        | penetration-tester                                        |
| `@penetration-tester`    | Offensive security         | -                                                         |
| `@test-engineer`         | Testing strategies         | -                                                         |
| `@debugger`              | Root cause analysis        | -                                                         |
| `@performance-optimizer` | Speed, Web Vitals          | -                                                         |
| `@seo-specialist`        | Ranking, visibility        | -                                                         |
| `@documentation-writer`  | Manuals, docs              | -                                                         |
| `@product-manager`       | Requirements, user stories | project-planner                                           |
| `@product-owner`         | Strategy, backlog, MVP     | project-planner                                           |
| `@qa-automation-engineer`| E2E testing, CI pipelines  | -                                                         |
| `@code-archaeologist`    | Legacy code, refactoring   | -                                                         |
| `@explorer-agent`        | Codebase analysis          | -                                                         |

---

## 🧩 Skills (36)

Modular knowledge domains that Copilot loads on-demand based on task context.

### How Copilot Uses Skills

Copilot uses **progressive loading**:
1. Reads `name` and `description` from each `SKILL.md` frontmatter
2. When a conversation matches a skill's description, loads the full content
3. Applies the skill's instructions to generate responses

### Frontend & UI

| Skill                   | Description                                                           |
| ----------------------- | --------------------------------------------------------------------- |
| `react-best-practices`  | React & Next.js performance optimization (Vercel - 57 rules)          |
| `web-design-guidelines` | Web UI audit - 100+ rules for accessibility, UX, performance (Vercel) |
| `tailwind-patterns`     | Tailwind CSS v4 utilities                                             |
| `frontend-design`       | UI/UX patterns, design systems                                        |

### Backend & API

| Skill                   | Description                    |
| ----------------------- | ------------------------------ |
| `api-patterns`          | REST, GraphQL, tRPC            |
| `nodejs-best-practices` | Node.js async, modules         |
| `python-patterns`       | Python standards, FastAPI      |

### Database

| Skill             | Description                 |
| ----------------- | --------------------------- |
| `database-design` | Schema design, optimization |

### Cloud & Infrastructure

| Skill                   | Description               |
| ----------------------- | ------------------------- |
| `deployment-procedures` | CI/CD, deploy workflows   |
| `server-management`     | Infrastructure management |

### Testing & Quality

| Skill                   | Description              |
| ----------------------- | ------------------------ |
| `testing-patterns`      | Jest, Vitest, strategies |
| `webapp-testing`        | E2E, Playwright          |
| `tdd-workflow`          | Test-driven development  |
| `code-review-checklist` | Code review standards    |
| `lint-and-validate`     | Linting, validation      |

### Security

| Skill                   | Description              |
| ----------------------- | ------------------------ |
| `vulnerability-scanner` | Security auditing, OWASP |
| `red-team-tactics`      | Offensive security       |

### Architecture & Planning

| Skill           | Description                |
| --------------- | -------------------------- |
| `app-builder`   | Full-stack app scaffolding |
| `architecture`  | System design patterns     |
| `plan-writing`  | Task planning, breakdown   |
| `brainstorming` | Socratic questioning       |

### Mobile

| Skill           | Description           |
| --------------- | --------------------- |
| `mobile-design` | Mobile UI/UX patterns |

### Game Development

| Skill              | Description           |
| ------------------ | --------------------- |
| `game-development` | Game logic, mechanics |

### SEO & Growth

| Skill              | Description                   |
| ------------------ | ----------------------------- |
| `seo-fundamentals` | SEO, E-E-A-T, Core Web Vitals |
| `geo-fundamentals` | GenAI optimization            |

### Shell/CLI

| Skill                | Description               |
| -------------------- | ------------------------- |
| `bash-linux`         | Linux commands, scripting |
| `powershell-windows` | Windows PowerShell        |

### Other

| Skill                     | Description               |
| ------------------------- | ------------------------- |
| `clean-code`              | Coding standards (Global) |
| `behavioral-modes`        | Agent personas            |
| `parallel-agents`         | Multi-agent patterns      |
| `mcp-builder`             | Model Context Protocol    |
| `documentation-templates` | Doc formats               |
| `i18n-localization`       | Internationalization      |
| `performance-profiling`   | Web Vitals, optimization  |
| `systematic-debugging`    | Troubleshooting           |
| `rust-pro`                | Rust 1.75+ patterns       |

---

## 📝 Prompt Files (11)

Reusable prompts accessible in VS Code. These replace the `/slash-command` workflow concept.

| Prompt             | Description              |
| ------------------ | ------------------------ |
| `brainstorm`       | Socratic discovery       |
| `create`           | Create new features      |
| `debug`            | Debug issues             |
| `deploy`           | Deploy application       |
| `enhance`          | Improve existing code    |
| `orchestrate`      | Multi-agent coordination |
| `plan`             | Task breakdown           |
| `preview`          | Preview changes          |
| `status`           | Check project status     |
| `test`             | Run tests                |
| `ui-ux-pro-max`    | Design with 50 styles    |

---

## 🎯 Skill Loading Protocol

```plaintext
User Message → Copilot reads SKILL.md metadata → Matches description
                                                      ↓
                                              Loads full SKILL.md
                                                      ↓
                                              Reads references/scripts
```

### Skill Structure

```plaintext
skill-name/
├── SKILL.md           # (Required) Metadata & instructions
├── scripts/           # (Optional) Python/Bash scripts
├── references/        # (Optional) Templates, docs
└── assets/            # (Optional) Images, logos
```

---

## 📜 Scripts (2)

Master validation scripts that orchestrate skill-level scripts.

### Master Scripts

| Script          | Purpose                                 | When to Use              |
| --------------- | --------------------------------------- | ------------------------ |
| `checklist.py`  | Priority-based validation (Core checks) | Development, pre-commit  |
| `verify_all.py` | Comprehensive verification (All checks) | Pre-deployment, releases |

### Usage

```bash
# Quick validation during development
python .github/scripts/checklist.py .

# Full verification before deployment
python .github/scripts/verify_all.py . --url http://localhost:3000
```

---

## 📊 Statistics

| Metric              | Value                         |
| ------------------- | ----------------------------- |
| **Total Agents**    | 20                            |
| **Total Skills**    | 36                            |
| **Total Prompts**   | 11                            |
| **Total Scripts**   | 2 (master) + 18 (skill-level) |
| **Coverage**        | ~90% web/mobile development   |

---

## 🔗 Quick Reference

| Need     | Agent                   | Skills                                |
| -------- | ----------------------- | ------------------------------------- |
| Web App  | `@frontend-specialist`  | react-best-practices, frontend-design |
| API      | `@backend-specialist`   | api-patterns, nodejs-best-practices   |
| Mobile   | `@mobile-developer`     | mobile-design                         |
| Database | `@database-architect`   | database-design                       |
| Security | `@security-auditor`     | vulnerability-scanner                 |
| Testing  | `@test-engineer`        | testing-patterns, webapp-testing      |
| Debug    | `@debugger`             | systematic-debugging                  |
| Plan     | `@project-planner`      | brainstorming, plan-writing           |
