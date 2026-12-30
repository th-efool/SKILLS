# SKILLS — Reusable AI Agent Skills

<p align="center">
  <strong>A practical library of reusable skills for coding, design, business workflows, and AI-agent orchestration.</strong>
  <br />
  Compatible with skill-based coding assistants and agent workflows.
</p>

<p align="center">
  <a href="https://github.com/th-efool/SKILLS/blob/master/LICENSE"><img src="https://img.shields.io/github/license/th-efool/SKILLS?style=flat-square" alt="MIT License" /></a>
  <a href="https://github.com/th-efool/SKILLS"><img src="https://img.shields.io/github/stars/th-efool/SKILLS?style=flat-square" alt="GitHub stars" /></a>
  <img src="https://img.shields.io/badge/format-SKILL.md-4B5563?style=flat-square" alt="SKILL.md format" />
  <img src="https://img.shields.io/badge/Agent%20Skills-open%20standard-2563EB?style=flat-square" alt="Agent Skills standard" />
  <img src="https://img.shields.io/badge/dependencies-none-16A34A?style=flat-square" alt="No dependencies required" />
</p>

This repository brings together reusable, task-focused AI skills for software engineering, UI/UX design, agent orchestration, security, business operations, marketing, strategy, and everyday productivity. Each skill provides structured instructions that help a compatible assistant perform a specific workflow more consistently.

The collection includes **154 skills**, sorted into folders. Most are self-contained `SKILL.md` files and require no build step or package installation.

> **Attribution:** This repository includes a collection originally documented as the [Claude Skills Library by OneWave AI](https://github.com/OneWave-AI/claude-skills). Refer to the individual files and upstream project for original authorship and licensing details.

**Related project:** [Open Agent Stack](https://github.com/OneWave-AI/open-agent-stack) contains complementary plugins, managed agents, multi-agent orchestrators, and design-token themes.


---

## Featured: Agent Army

Deploy 3 to 50+ independent Claude agents in parallel, each with its own 1M token context window. Each agent spawns sub-agents underneath. A top-tier commander (Fable or Opus) orchestrates the swarms, and you pick a power level -- Max Power, Heavy, Balanced, or Economy -- that sets the Opus/Sonnet/Haiku model mix for each layer. The system runs in waves -- execute, audit, propagate -- and checks its own work between each.

Built for tasks where one agent isn't enough: large refactors, full-site audits, bulk content generation, codebase migrations. Battle-tested on 60+ concurrent agents in a single session.

**[View agent-army](https://github.com/th-efool/SKILLS/tree/master/external/agent-army)**

---

## Contents

- [Getting Started](#getting-started)
- [Featured: Agent Army](#featured-agent-army)
- [The idiot Skills](#the-idiot-skills)
- [Animation and 3D](#animation-and-3d)
- [Skill Categories](#categories)
- [Skill Format](#skill-format)
- [Upstream Project and Attribution](#upstream-project-and-attribution)
- [Contributing](#contributing)
- [License](#license)

## Getting Started

```bash
# Clone the collection
git clone https://github.com/th-efool/SKILLS.git

# Claude Code: copy a skill folder into your personal skills directory
mkdir -p ~/.claude/skills
cp -r SKILLS/<path-to-skill> ~/.claude/skills/

# OpenAI Codex CLI: copy the same skill into its skills directory
mkdir -p ~/.codex/skills
cp -r SKILLS/<path-to-skill> ~/.codex/skills/
```

`<path-to-skill>` is the folder that holds the `SKILL.md`, for example `idiot/web-and-ui/idiot-ux-upgrade`, `Animation/watch` or `external/taste-skill`. Copy the whole folder: some skills bring scripts and references. For Antigravity the target is `~/.gemini/config/skills`.

| Folder | What is in it |
|-------|-------------|
| [`idiot/`](idiot) | Our own skills, by subject |
| [`Animation/`](Animation) | Three.js, video and web app testing |
| [`external/`](external) | Skills collected from other authors |

These skills follow the [Agent Skills open standard](https://agentskills.io), so the same files work unchanged in **Claude Code, OpenAI Codex CLI, Gemini CLI, Cursor**, and 30+ other tools.

---

## The idiot Skills

Made for this repository, in [`idiot/`](idiot).

### Coding and repositories
| Skill | Description |
|-------|-------------|
| [`idiot-memory`](idiot/coding/idiot-memory) | Builds a lean project memory that agents read first |
| [`idiot-repohealth`](idiot/coding/idiot-repohealth) | Finds repository bloat and wasted AI tokens, then cleans up safely |
| [`idiot-hand-off-guide`](idiot/coding/idiot-hand-off-guide) | One file with exact code and steps for another model to carry out |
| [`idiot-hand-off-manager`](idiot/coding/idiot-hand-off-manager) | Carries out hand-off guides with several agents in the right order |
| [`idiot-check-in-quality-assessment`](idiot/coding/idiot-check-in-quality-assessment) | Evidence-backed quality check of finished or running work |

### Web and UI
| Skill | Description |
|-------|-------------|
| [`idiot-ux-upgrade`](idiot/web-and-ui/idiot-ux-upgrade) | Investigate, research, plan phone and computer separately, build, test with real input, open a PR |
| [`idiot-website-stealer`](idiot/web-and-ui/idiot-website-stealer) | Brings an archived website ZIP into a local app, repaired and checked |

### Games
| Skill | Description |
|-------|-------------|
| [`idiot-godot-skill`](idiot/games/idiot-godot-skill) | Runs, debugs, screenshots and profiles Godot 4 from the command line |
| [`idiot-nonlinear-narrative-refactor`](idiot/games/idiot-nonlinear-narrative-refactor) | Turns a linear game story into one with real player freedom |
| [`idiot-fair-mystery-and-theme`](idiot/games/idiot-fair-mystery-and-theme) | A mystery the player has to truly understand to solve |

### Writing and publishing
| Skill | Description |
|-------|-------------|
| [`idiot-awareness-ladder`](idiot/writing/idiot-awareness-ladder) | Matches hooks to what the audience already knows and wants |
| [`idiot-story-weaver-translator`](idiot/writing/idiot-story-weaver-translator) | Translates, fixes the layout of and publishes StoryWeaver stories |

### Motion graphics (start with the director)
| Skill | Description |
|-------|-------------|
| [`idiot-motion-graphic-director`](idiot/motion-graphics/idiot-motion-graphic-director) | Leads the whole series |
| [`idiot-motion-graphic-brief-and-references`](idiot/motion-graphics/idiot-motion-graphic-brief-and-references) | 1. Brief and references |
| [`idiot-motion-graphic-art-direction`](idiot/motion-graphics/idiot-motion-graphic-art-direction) | 2. Colour, material and light |
| [`idiot-motion-graphic-storyboard-and-beats`](idiot/motion-graphics/idiot-motion-graphic-storyboard-and-beats) | 3. Storyboard and beats |
| [`idiot-motion-graphic-kinetic-typography`](idiot/motion-graphics/idiot-motion-graphic-kinetic-typography) | 4. Moving type |
| [`idiot-motion-graphic-animatic-and-camera`](idiot/motion-graphics/idiot-motion-graphic-animatic-and-camera) | 5. Timing and camera |
| [`idiot-motion-graphic-physics-and-choreography`](idiot/motion-graphics/idiot-motion-graphic-physics-and-choreography) | 6. Weight and choreography |
| [`idiot-motion-graphic-generative-canvas-and-svg`](idiot/motion-graphics/idiot-motion-graphic-generative-canvas-and-svg) | 7. Generative art and morphs |
| [`idiot-motion-graphic-optics-and-shaders`](idiot/motion-graphics/idiot-motion-graphic-optics-and-shaders) | 8. Optics and shaders |
| [`idiot-motion-graphic-sound-and-foley`](idiot/motion-graphics/idiot-motion-graphic-sound-and-foley) | 9. Sound |
| [`idiot-motion-graphic-visual-qa-critic`](idiot/motion-graphics/idiot-motion-graphic-visual-qa-critic) | 10. Visual check |
| [`idiot-motion-graphic-deterministic-render`](idiot/motion-graphics/idiot-motion-graphic-deterministic-render) | 11. Final render |

### XR: VR, MR and AR (start with the director)
| Skill | Description |
|-------|-------------|
| [`idiot-xr-director`](idiot/xr/idiot-xr-director) | Leads the whole series |
| [`idiot-xr-ux`](idiot/xr/idiot-xr-ux) | 1. Space and comfort |
| [`idiot-xr-interaction`](idiot/xr/idiot-xr-interaction) | 2. Hands, eyes and controllers |
| [`idiot-xr-ui`](idiot/xr/idiot-xr-ui) | 3. Readable panels and materials |

---

## Animation and 3D

Three.js, video and web app testing skills, in [`Animation/`](Animation). See [its README](Animation/README.md); `Animation/install.ps1` installs them all.

---

## Categories

Collected from other authors, in [`external/`](external).

### AI Agent Architecture
Skills for building, orchestrating, and managing autonomous AI agents.

| Skill | Description |
|-------|-------------|
| [`agent-army`](external/agent-army) | 2-layer parallel agent hierarchy for large tasks at maximum speed |
| [`agent-to-agent`](external/agent-to-agent) | A2A communication protocol -- message passing, shared context, handoffs |
| [`agent-swarm-deployer`](external/agent-swarm-deployer) | Deploy swarms of sub-agents for massive parallel data processing |
| [`agent-team-builder`](external/agent-team-builder) | Design and deploy custom agent teams for business workflows |
| [`sub-agent-orchestrator`](external/sub-agent-orchestrator) | Parent/child agent orchestration with task delegation |
| [`scout`](external/scout) | Recommends the best skill for any task |
| [`scout-pro`](external/scout-pro) | Enhanced scout with skill chains, pattern recognition, usage learning |
| [`skill-navigator`](external/skill-navigator) | Guide to all skills with combination recommendations |
| [`skill-composer-studio`](external/skill-composer-studio) | Chain multiple skills into custom workflows |
| [`caveman`](external/caveman) | Ultra-short replies that save output tokens |
| [`cavecrew`](external/cavecrew) | When to hand work to caveman-style subagents |
| [`expert-panel`](external/expert-panel) | 2-3 complementary experts analyse a question together |
| [`output-skill`](external/output-skill) | Stops placeholders and cut-off code; asks for complete output |

### Anthropic / Claude Products
Skills built around specific Anthropic product releases.

| Skill | Description |
|-------|-------------|
| [`overnight-repo-auditor`](external/overnight-repo-auditor) | Uses Managed Agents (14.5hr runtime) for autonomous overnight codebase audits |
| [`multi-agent-client-onboarding`](external/multi-agent-client-onboarding) | Agent SDK: 3 parallel agents for client assessment |
| [`claude-design-system-architect`](external/claude-design-system-architect) | Generate a premium design system (tokens, type, motion) exported to Tailwind/CSS |
| [`claude-design-critic`](external/claude-design-critic) | Audit a UI and de-AI it — design + copy fixes toward editorial/premium |

### Claude Cowork
Folder-first knowledge-worker workflows built for Claude Cowork -- now with cloud sessions, scheduled tasks that run with no device online, and Microsoft 365 write tools (July 2026).

| Skill | Description |
|-------|-------------|
| [`cowork-sop-writer`](external/cowork-sop-writer) | Turn a process walkthrough into a clean SOP -- steps, decision points, tribal knowledge captured |

### Sales and Revenue
| Skill | Description |
|-------|-------------|
| [`objection-pattern-detector`](external/objection-pattern-detector) | Mine lost deals for recurring objection patterns |
| [`customer-panel-of-experts`](external/customer-panel-of-experts) | Your buyer personas debate any decision (launch, price, product) and recommend |

### Consulting and Professional Services
| Skill | Description |
|-------|-------------|
| [`onboarding-checklist`](external/onboarding-checklist) | Customized client onboarding plans |

### Engineering and DevOps
| Skill | Description |
|-------|-------------|
| [`code-review-pro`](external/code-review-pro) | Security, performance, and best practices review |
| [`api-load-tester`](external/api-load-tester) | Progressive load testing with bottleneck analysis |
| [`dependency-auditor`](external/dependency-auditor) | Security vulnerabilities and outdated packages |
| [`test-coverage-improver`](external/test-coverage-improver) | Find and fill test coverage gaps |
| [`env-setup-wizard`](external/env-setup-wizard) | Environment variable management |
| [`error-boundary-creator`](external/error-boundary-creator) | React error boundaries and fallback UIs |
| [`regex-debugger`](external/regex-debugger) | Visual regex breakdown and debugging |
| [`performance-profiler`](external/performance-profiler) | Application performance profiling |
| [`api-endpoint-scaffolder`](external/api-endpoint-scaffolder) | REST API endpoint generation |
| [`landing-page-optimizer`](external/landing-page-optimizer) | Conversion and performance optimization |
| [`api-documentation-writer`](external/api-documentation-writer) | API docs with endpoints, examples and errors |
| [`ponytail`](external/ponytail) | Smallest change that fully solves the task |
| [`ponytail-review`](external/ponytail-review) | Quality review of one change |
| [`ponytail-audit`](external/ponytail-audit) | Quality audit of a whole repository |
| [`ponytail-debt`](external/ponytail-debt) | Lists every shortcut comment as a debt ledger |
| [`ponytail-gain`](external/ponytail-gain) | Measured savings from the ponytail benchmark |
| [`ponytail-help`](external/ponytail-help) | Quick reference for the ponytail skills |

### Design Systems and UI
Build, install, and enforce design systems. Pairs with the 7 ready-made design-token themes in [Open Agent Stack `design-styles/`](https://github.com/OneWave-AI/open-agent-stack/tree/main/design-styles) -- aurora-mesh, cirrus, liquid-glass, mono-brutalist, neo-terminal, sand-terra, tidal.

| Skill | Description |
|-------|-------------|
| [`design-style-installer`](external/design-style-installer) | Install a complete token theme (from Open Agent Stack or local tokens.json) and repaint the project |
| [`design-tokens-sync`](external/design-tokens-sync) | Find and fix token drift -- stale copies, hardcoded values, orphans -- plus a CI guard |
| [`motion-language-designer`](external/motion-language-designer) | Duration/easing scales, choreography rules, signature moves -> Framer Motion + CSS |
| [`dark-mode-converter`](external/dark-mode-converter) | Real dark mode via semantic tokens and elevation logic, not naive inversion |
| [`typography-scale-builder`](external/typography-scale-builder) | Fluid type scale with per-step line-height/tracking, roles, vertical rhythm |
| [`design-system-generator`](external/design-system-generator) | Design tokens, components, documentation |
| [`css-animation-creator`](external/css-animation-creator) | Professional animations and micro-interactions |
| [`responsive-layout-builder`](external/responsive-layout-builder) | CSS Grid, Flexbox, container queries |
| [`screenshot-to-code`](external/screenshot-to-code) | Convert UI screenshots to working code |
| [`font-pairing-suggester`](external/font-pairing-suggester) | Font pairings with hierarchy and loading strategy |
| [`brand-consistency-checker`](external/brand-consistency-checker) | Scan documents and slides for off-brand colors, fonts, logos |
| [`accessibility-auditor`](external/accessibility-auditor) | WCAG compliance audit and fixes |
| [`frontend-design`](external/frontend-design) | Distinctive, intentional visual design for new or reshaped UI |
| [`impeccable`](external/impeccable) | Design, critique, audit and polish interfaces |
| [`taste-skill`](external/taste-skill) | Landing pages, portfolios and redesigns that do not look templated |
| [`taste-skill-v1`](external/taste-skill-v1) | The original taste-skill, for projects that depend on it |
| [`gpt-tasteskill`](external/gpt-tasteskill) | Advanced GSAP motion and layout variety |
| [`redesign-skill`](external/redesign-skill) | Upgrades existing sites by auditing and fixing their design |
| [`soft-skill`](external/soft-skill) | Soft, expensive look: fonts, spacing, shadows, animation |
| [`minimalist-skill`](external/minimalist-skill) | Clean, editorial, monochrome interfaces |
| [`brutalist-skill`](external/brutalist-skill) | Raw, mechanical, Swiss typography |
| [`stitch-skill`](external/stitch-skill) | DESIGN.md rules for Google Stitch |
| [`image-to-code-skill`](external/image-to-code-skill) | Design image first, then matching code |
| [`brandkit`](external/brandkit) | Brand boards, logo systems and identity images |
| [`animate`](external/animate) | Animated videos and motion graphics from a description |
| [`presentation-design-enhancer`](external/presentation-design-enhancer) | Turns text-heavy slides into visual ones |
| [`stock-photo-finder`](external/stock-photo-finder) | Searches free stock photo sites with licence filters |

### Security and Compliance
| Skill | Description |
|-------|-------------|
| [`compliance-checker`](external/compliance-checker) | GDPR, HIPAA, SOC2, CCPA, PCI-DSS audit |
| [`security-pentest-planner`](external/security-pentest-planner) | Penetration test planning (OWASP Top 10) |
| [`tech-due-diligence`](external/tech-due-diligence) | Technical due diligence for M&A/investment |

### Marketing and Content
| Skill | Description |
|-------|-------------|
| [`landing-page-copywriter`](external/landing-page-copywriter) | High-converting copy using PAS, AIDA, StoryBrand |
| [`brand-voice-analyzer`](external/brand-voice-analyzer) | Extract and codify brand voice from existing content |
| [`content-repurposer`](external/content-repurposer) | Transform content into 8+ formats |
| [`social-repurposer`](external/social-repurposer) | Adapt content for different platforms |
| [`linkedin-post-optimizer`](external/linkedin-post-optimizer) | Professional narrative with hooks |
| [`competitor-intel-agent`](external/competitor-intel-agent) | Comprehensive competitor monitoring |
| [`customer-review-aggregator`](external/customer-review-aggregator) | Aggregate and analyze reviews from G2, Capterra, etc. |
| [`content-strategy`](external/content-strategy) | Pillars, formats, calendar and governance |
| [`content-brief`](external/content-brief) | SEO content brief from one keyword |
| [`content-refresh-system`](external/content-refresh-system) | Which pieces to refresh, when and how deep |
| [`reddit-analyzer`](external/reddit-analyzer) | Sentiment, consensus and top arguments in threads |
| [`slack-message-formatter`](external/slack-message-formatter) | Long text into a readable Slack message |
| [`sms-text-optimizer`](external/sms-text-optimizer) | Messages within 160 characters |

### SEO and AI Search
| Skill | Description |
|-------|-------------|
| [`seo-mastery`](external/seo-mastery) | Evidence-based SEO and generative search in one skill |
| [`seo-onpage`](external/seo-onpage) | Titles, headings, content and markup of a page |
| [`seo-keyword`](external/seo-keyword) | Keyword research, intent and priorities |
| [`keyword-cluster`](external/keyword-cluster) | Groups keywords by intent and topic |
| [`cannibalization`](external/cannibalization) | Pages of one site that compete with each other |
| [`internal-links`](external/internal-links) | Orphan pages, anchor text and hub structure |
| [`meta-optimizer`](external/meta-optimizer) | Title tags and meta descriptions |
| [`schema-gen`](external/schema-gen) | JSON-LD for any page type |
| [`seo-content-audit`](external/seo-content-audit) | Keep, update, merge, redirect or delete |
| [`seo-blog`](external/seo-blog) | Search-ready articles, FAQs and guides |
| [`seo-competitor`](external/seo-competitor) | Search overlap and gaps against competitors |
| [`seo-competitor-pages`](external/seo-competitor-pages) | Comparison and alternatives pages |
| [`programmatic-seo`](external/programmatic-seo) | Many pages at scale without penalties |
| [`seo-aeo-geo`](external/seo-aeo-geo) | Content and structure for AI answers |
| [`ai-visibility`](external/ai-visibility) | Whether AI answers mention your brand |

### Research and Sports
| Skill | Description |
|-------|-------------|
| [`hypothesis-testing-engine`](external/hypothesis-testing-engine) | Designs and runs a research protocol for a claim |
| [`player-comparison-tool`](external/player-comparison-tool) | Player stats side by side, adjusted for era |
| [`mvp-case-builder`](external/mvp-case-builder) | Statistical case for an award |
| [`trash-talk-generator`](external/trash-talk-generator) | Clever, harmless rivalry lines |

### Operations and People
| Skill | Description |
|-------|-------------|
| [`customer-journey-mapper`](external/customer-journey-mapper) | Full journey from first touch to advocacy |
| [`knowledge-base-builder`](external/knowledge-base-builder) | FAQ identification and tutorial creation |
| [`technical-writer`](external/technical-writer) | User guides, architecture docs, onboarding materials |

### Small Business Essentials
The problems that actually kill small businesses -- cash, margins, visibility, people, the lease.

| Skill | Description |
|-------|-------------|
| [`local-seo-optimizer`](external/local-seo-optimizer) | Win the Google local pack -- Business Profile audit, review engine, NAP sweep, location pages |

---

## Skill Format

Every skill is a single `SKILL.md` file with YAML frontmatter:

```yaml
---
name: skill-name                 # required — kebab-case, matches the folder
description: What the skill does and when to use it.   # required — drives auto-selection
tools: Read, Write, Bash, Agent  # optional — restrict tool access; omit to inherit all
model: inherit                   # optional — pin a model; omit to inherit the session model
---

# Skill prompt content here...
```

Claude Code loads this as a system prompt when the skill is invoked. Only `name` and `description` are required; most skills here use just those two. The `description` is what Claude reads to decide when to trigger the skill, so make it specific.

---

## Upstream Project and Attribution

This repository's skill collection is based on work documented in the [OneWave AI Claude Skills Library](https://github.com/OneWave-AI/claude-skills). The upstream project provides the original collection context and related materials. Please preserve attribution when reusing or redistributing individual skills, and review the applicable license and file-level notices.

For the upstream author's services, documentation, and updates, visit [OneWave AI](https://www.onewave-ai.com).

---

## Contributing

1. Fork the repository
2. Create a folder with your skill name in the matching place: `idiot/<subject>/`, `Animation/` or `external/`
3. Add a `SKILL.md` following the format above
4. Submit a pull request

Skills should be production-ready, well-documented, and solve a real problem. No placeholder or stub skills.

---

## License

MIT
