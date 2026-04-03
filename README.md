🌐 [Português (Brasil)](README.pt_BR.md) | [Español](README.es.md)

<div align="center">

# 🎮 Mona Mayhem

### *Who contributes more? There's only one way to find out.*

[![Astro](https://img.shields.io/badge/Astro-v5-FF5D01?logo=astro&logoColor=white)](https://astro.build/)
[![Node.js](https://img.shields.io/badge/Node.js-22%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![GitHub Copilot](https://img.shields.io/badge/Built%20with-GitHub%20Copilot-8957E5?logo=github&logoColor=white)](https://github.com/features/copilot)

![Mona Mayhem Screenshot](https://github.com/user-attachments/assets/5eca79e2-cb9f-4e93-aa0d-23666ebde3b7)

**A VS Code & GitHub Copilot CLI Workshop** — Build a GitHub Contribution Battle Arena from scratch, powered by AI.

[🚀 Use This Template](#-quick-start) · [📚 Browse the Workshop](workshop/00-overview.md) · [🌐 Español](README.es.md) · [🇧🇷 Português](README.pt_BR.md)

</div>

---

## ✨ What is Mona Mayhem?

Mona Mayhem is a **retro arcade battle arena** where two GitHub users go head-to-head based on their contribution graphs. Think Street Fighter, but for developers. 🕹️

This repo is a **workshop starting point** — it comes with the scaffolding, and you build the rest using **GitHub Copilot**. By the end, you'll have a fully working app *and* hands-on experience with Copilot's most powerful features.

## 🎯 What You'll Learn

| Skill | What You'll Do |
|-------|----------------|
| 🏗️ **Context Engineering** | Set up Copilot instructions and workspace context |
| 📋 **Plan Mode** | Let Copilot design the architecture before you write code |
| 🤖 **Agent Mode** | Delegate full feature implementation to an AI agent |
| 🎨 **Design Vibes** | Prompt for visual themes and CSS without writing it by hand |
| 🚀 **Parallel Agents** | Run background agents to tackle multiple tasks at once |
| 🔍 **AI Code Review** | Use Copilot to catch bugs and polish before shipping |

## 📚 Workshop

The workshop supports **two tracks** — pick the one that fits your workflow:

- **VS Code track** — Chat, Plan Mode, Agent Mode, background agents, and editor-native review loops
- **CLI track** — `copilot`, `@file` context, `/plan`, autonomous edits, `/fleet`, `/delegate`, and `/review`

| Part | Title | Copilot Focus |
|------|-------|---------------|
| [00](workshop/00-overview.md) | Overview | Track selection and learning goals |
| [01](workshop/01-setup.md) | Setup & Context Engineering | Instructions, permissions, and environment setup |
| [02](workshop/02-plan-and-scaffold.md) | Plan & Scaffold | Planning the API and page architecture |
| [03](workshop/03-agent-mode.md) | Build the Game | Agentic implementation and iteration |
| [04](workshop/04-design-vibes.md) | Design-First Theming | Visual design planning and implementation |
| [05](workshop/05-polish.md) | Polish & Parallel Work | Parallelism, reviews, and quality passes |
| [06](workshop/06-bonus.md) | Bonus & Extensions | Open-ended feature ideas and extra Copilot experiments |

## 🚀 Quick Start

1. **Create your own repo** — click **[Use this template](../../generate)** at the top of this page, or fork it.
2. **Choose your track:**
   - 🖥️ **VS Code** — clone your repo and open it in VS Code (v1.107+)
   - 💻 **CLI** — clone your repo, install `copilot` CLI, and work from your terminal
3. **Follow the workshop** — open [Part 00: Overview](workshop/00-overview.md) and go!

> 💡 **Tip:** If you're not sure which track to pick, start with VS Code. It has the most guided experience.

## 🛠️ Prerequisites

<table>
<tr>
<th>All tracks</th>
<th>VS Code track</th>
<th>CLI track</th>
</tr>
<tr>
<td>

- GitHub Copilot (Pro, Business, or Enterprise)
- Git
- Node.js

</td>
<td>

- VS Code v1.107+
- GitHub Copilot extension

</td>
<td>

- GitHub Copilot CLI (`copilot`)
- Node.js 22+
- Homebrew / WinGet (optional)

</td>
</tr>
</table>

## 🧰 Technology Stack

| Technology | Role |
|-----------|------|
| [Astro v5](https://astro.build/) | Web framework with file-based routing and SSR |
| [@astrojs/node](https://docs.astro.build/en/guides/integrations-guide/node/) | Node.js adapter for server-side rendering |
| Press Start 2P | Retro gaming font for that arcade feel |
| GitHub Contribution API | Powers the head-to-head comparison |

## License

MIT
