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

The collection includes **159 skills**, sorted into folders. Most are self-contained `SKILL.md` files and require no build step or package installation.

> **Attribution:** This repository includes a collection originally documented as the [Claude Skills Library by OneWave AI](https://github.com/OneWave-AI/claude-skills). Refer to the individual files and upstream project for original authorship and licensing details.

**Related project:** [Open Agent Stack](https://github.com/OneWave-AI/open-agent-stack) contains complementary plugins, managed agents, multi-agent orchestrators, and design-token themes.


---

## Featured: Agent Army

Deploy 3 to 50+ independent Claude agents in parallel, each with its own 1M token context window. Each agent spawns sub-agents underneath. A top-tier commander (Fable or Opus) orchestrates the swarms, and you pick a power level -- Max Power, Heavy, Balanced, or Economy -- that sets the Opus/Sonnet/Haiku model mix for each layer. The system runs in waves -- execute, audit, propagate -- and checks its own work between each.

Built for tasks where one agent isn't enough: large refactors, full-site audits, bulk content generation, codebase migrations. Battle-tested on 60+ concurrent agents in a single session.

**[View agent-army](https://github.com/th-efool/SKILLS/tree/master/always-on/agent-army)**

---

## Contents

- [Install](#install)
- [Always on and vault](#always-on-and-vault)
- [Skills](#skills)
- [Skill Format](#skill-format)
- [Upstream Project and Attribution](#upstream-project-and-attribution)
- [Contributing](#contributing)
- [License](#license)

## Install

For Claude Code, Codex and Antigravity, with Node 18 or newer:

```
git clone https://github.com/th-efool/SKILLS.git
cd SKILLS
node install.mjs
```

Or open this repository in your assistant and say "install these skills". Options, updating and removing: [INSTALL.md](INSTALL.md).

## Always on and vault

Every installed skill puts its description into every chat, which costs tokens even when it is never used. So only a handful are installed the usual way. The others go into one shared vault folder that costs nothing, and the small `skill-vault` skill finds them when you name one or when a task needs one.

| Folder | What is in it |
|--------|---------------|
| [`always-on/`](always-on) | Loaded in every chat |
| [`vault/idiot/`](vault/idiot) | Our own skills, by subject |
| [`vault/`](vault) | Skills collected from other authors, by subject |

These skills follow the [Agent Skills open standard](https://agentskills.io), so the files also work in other tools that read `SKILL.md`.

## Skills

<!-- skills -->

### Always on

In [`always-on/`](always-on)

| Skill | What it does |
|-------|--------------|
| [`agent-army`](always-on/agent-army) | 2-layer parallel agent hierarchy for large tasks at maximum speed |
| [`caveman`](always-on/caveman) | Ultra-short replies that save output tokens |
| [`idiot-design-director`](always-on/idiot-design-director) | Give a page, feature or whole site a concept and look of its own, far from generic or AI-made, and carry it… |
| [`idiot-dont-concave`](always-on/idiot-dont-concave) | Keeps work from caving in on one direction while other things that matter get ignored |
| [`idiot-hand-off-guide`](always-on/idiot-hand-off-guide) | One file with exact code and steps for another model to carry out |
| [`idiot-hand-off-manager`](always-on/idiot-hand-off-manager) | Carries out hand-off guides with several agents in the right order |
| [`idiot-quick-branch`](always-on/idiot-quick-branch) | Do a task in its own fast git worktree and branch, with small meaningful commits along the way, without a… |
| [`idiot-repohealth`](always-on/idiot-repohealth) | Finds repository bloat and wasted AI tokens, then cleans up safely |
| [`idiot-ui-polish`](always-on/idiot-ui-polish) | Redesign a flat screen or component so the eye lands on what matters: turns 'Label: value' lists into cards… |
| [`idiot-ux-upgrade`](always-on/idiot-ux-upgrade) | Investigate, research, plan phone and computer separately, build, test with real input, open a PR |
| [`skill-vault`](always-on/skill-vault) | Finds and loads archived skills that are not listed here |
| [`sub-agent-orchestrator`](always-on/sub-agent-orchestrator) | Parent/child agent orchestration with task delegation |

### idiot: coding and repositories

In [`vault/idiot/coding/`](vault/idiot/coding)

| Skill | What it does |
|-------|--------------|
| [`idiot-check-in-quality-assessment`](vault/idiot/coding/idiot-check-in-quality-assessment) | Evidence-backed quality check of finished or running work |
| [`idiot-memory`](vault/idiot/coding/idiot-memory) | Builds a lean project memory that agents read first |

### idiot: web and UI

In [`vault/idiot/web-and-ui/`](vault/idiot/web-and-ui)

| Skill | What it does |
|-------|--------------|
| [`idiot-website-stealer`](vault/idiot/web-and-ui/idiot-website-stealer) | Brings an archived website ZIP into a local app, repaired and checked |

### idiot: games

In [`vault/idiot/games/`](vault/idiot/games)

| Skill | What it does |
|-------|--------------|
| [`idiot-fair-mystery-and-theme`](vault/idiot/games/idiot-fair-mystery-and-theme) | A mystery the player has to truly understand to solve |
| [`idiot-godot-skill`](vault/idiot/games/idiot-godot-skill) | Runs, debugs, screenshots and profiles Godot 4 from the command line |
| [`idiot-nonlinear-narrative-refactor`](vault/idiot/games/idiot-nonlinear-narrative-refactor) | Turns a linear game story into one with real player freedom |

### idiot: writing and publishing

In [`vault/idiot/writing/`](vault/idiot/writing)

| Skill | What it does |
|-------|--------------|
| [`idiot-awareness-ladder`](vault/idiot/writing/idiot-awareness-ladder) | Matches hooks to what the audience already knows and wants |
| [`idiot-story-weaver-translator`](vault/idiot/writing/idiot-story-weaver-translator) | Translates, fixes the layout of and publishes StoryWeaver stories |

### idiot: motion graphics (start with the director)

In [`vault/idiot/motion-graphics/`](vault/idiot/motion-graphics)

| Skill | What it does |
|-------|--------------|
| [`idiot-motion-graphic-animatic-and-camera`](vault/idiot/motion-graphics/idiot-motion-graphic-animatic-and-camera) | 5. Timing and camera |
| [`idiot-motion-graphic-art-direction`](vault/idiot/motion-graphics/idiot-motion-graphic-art-direction) | 2. Colour, material and light |
| [`idiot-motion-graphic-brief-and-references`](vault/idiot/motion-graphics/idiot-motion-graphic-brief-and-references) | 1. Brief and references |
| [`idiot-motion-graphic-deterministic-render`](vault/idiot/motion-graphics/idiot-motion-graphic-deterministic-render) | 11. Final render |
| [`idiot-motion-graphic-director`](vault/idiot/motion-graphics/idiot-motion-graphic-director) | Leads the whole series |
| [`idiot-motion-graphic-generative-canvas-and-svg`](vault/idiot/motion-graphics/idiot-motion-graphic-generative-canvas-and-svg) | 7. Generative art and morphs |
| [`idiot-motion-graphic-kinetic-typography`](vault/idiot/motion-graphics/idiot-motion-graphic-kinetic-typography) | 4. Moving type |
| [`idiot-motion-graphic-optics-and-shaders`](vault/idiot/motion-graphics/idiot-motion-graphic-optics-and-shaders) | 8. Optics and shaders |
| [`idiot-motion-graphic-physics-and-choreography`](vault/idiot/motion-graphics/idiot-motion-graphic-physics-and-choreography) | 6. Weight and choreography |
| [`idiot-motion-graphic-sound-and-foley`](vault/idiot/motion-graphics/idiot-motion-graphic-sound-and-foley) | 9. Sound |
| [`idiot-motion-graphic-storyboard-and-beats`](vault/idiot/motion-graphics/idiot-motion-graphic-storyboard-and-beats) | 3. Storyboard and beats |
| [`idiot-motion-graphic-visual-qa-critic`](vault/idiot/motion-graphics/idiot-motion-graphic-visual-qa-critic) | 10. Visual check |

### idiot: XR, VR and AR (start with the director)

In [`vault/idiot/xr/`](vault/idiot/xr)

| Skill | What it does |
|-------|--------------|
| [`idiot-xr-director`](vault/idiot/xr/idiot-xr-director) | Leads the whole series |
| [`idiot-xr-interaction`](vault/idiot/xr/idiot-xr-interaction) | 2. Hands, eyes and controllers |
| [`idiot-xr-ui`](vault/idiot/xr/idiot-xr-ui) | 3. Readable panels and materials |
| [`idiot-xr-ux`](vault/idiot/xr/idiot-xr-ux) | 1. Space and comfort |

### Design and UI

In [`vault/design/`](vault/design)

| Skill | What it does |
|-------|--------------|
| [`accessibility-auditor`](vault/design/accessibility-auditor) | WCAG compliance audit and fixes |
| [`animate`](vault/design/animate) | Animated videos and motion graphics from a description |
| [`brand-consistency-checker`](vault/design/brand-consistency-checker) | Scan documents and slides for off-brand colors, fonts, logos |
| [`brandkit`](vault/design/brandkit) | Brand boards, logo systems and identity images |
| [`brutalist-skill`](vault/design/brutalist-skill) | Raw, mechanical, Swiss typography |
| [`css-animation-creator`](vault/design/css-animation-creator) | Professional animations and micro-interactions |
| [`dark-mode-converter`](vault/design/dark-mode-converter) | Real dark mode via semantic tokens and elevation logic, not naive inversion |
| [`design-style-installer`](vault/design/design-style-installer) | Install a complete token theme (from Open Agent Stack or local tokens.json) and repaint the project |
| [`design-system-generator`](vault/design/design-system-generator) | Design tokens, components, documentation |
| [`design-tokens-sync`](vault/design/design-tokens-sync) | Find and fix token drift -- stale copies, hardcoded values, orphans -- plus a CI guard |
| [`font-pairing-suggester`](vault/design/font-pairing-suggester) | Font pairings with hierarchy and loading strategy |
| [`frontend-design`](vault/design/frontend-design) | Distinctive, intentional visual design for new or reshaped UI |
| [`gpt-tasteskill`](vault/design/gpt-tasteskill) | Advanced GSAP motion and layout variety |
| [`image-to-code-skill`](vault/design/image-to-code-skill) | Design image first, then matching code |
| [`impeccable`](vault/design/impeccable) | Design, critique, audit and polish interfaces |
| [`minimalist-skill`](vault/design/minimalist-skill) | Clean, editorial, monochrome interfaces |
| [`motion-language-designer`](vault/design/motion-language-designer) | Duration/easing scales, choreography rules, signature moves -> Framer Motion + CSS |
| [`presentation-design-enhancer`](vault/design/presentation-design-enhancer) | Turns text-heavy slides into visual ones |
| [`redesign-skill`](vault/design/redesign-skill) | Upgrades existing sites by auditing and fixing their design |
| [`responsive-layout-builder`](vault/design/responsive-layout-builder) | CSS Grid, Flexbox, container queries |
| [`screenshot-to-code`](vault/design/screenshot-to-code) | Convert UI screenshots to working code |
| [`soft-skill`](vault/design/soft-skill) | Soft, expensive look: fonts, spacing, shadows, animation |
| [`stitch-skill`](vault/design/stitch-skill) | DESIGN.md rules for Google Stitch |
| [`stock-photo-finder`](vault/design/stock-photo-finder) | Searches free stock photo sites with licence filters |
| [`taste-skill`](vault/design/taste-skill) | Landing pages, portfolios and redesigns that do not look templated |
| [`taste-skill-v1`](vault/design/taste-skill-v1) | The original taste-skill, for projects that depend on it |
| [`typography-scale-builder`](vault/design/typography-scale-builder) | Fluid type scale with per-step line-height/tracking, roles, vertical rhythm |

### Three.js

In [`vault/threejs/`](vault/threejs)

| Skill | What it does |
|-------|--------------|
| [`threejs-animation`](vault/threejs/threejs-animation) | Keyframe, skeletal and morph-target animation, procedural motion and clip blending, on WebGL or with WebGPU… |
| [`threejs-asset-pipeline`](vault/threejs/threejs-asset-pipeline) | Shrinking glTF assets for three.js with gltf-transform: inspect, validate and optimize commands, Draco,… |
| [`threejs-audio`](vault/threejs/threejs-audio) | Sound in three.js: background music, positional 3D audio with falloff and direction, the browser autoplay… |
| [`threejs-exporters`](vault/threejs/threejs-exporters) | Saving three.js content to files in the browser: glTF and GLB, STL for 3D printing, USDZ for iPhone AR, OBJ,… |
| [`threejs-fundamentals`](vault/threejs/threejs-fundamentals) | Start here for any new 3D page, demo, game or visual in the browser, even a single index.html: the current… |
| [`threejs-geometry`](vault/threejs/threejs-geometry) | Creating and shaping three.js geometry: built-in shapes, 3D text, vertex buffers and attributes, merging,… |
| [`threejs-interaction`](vault/threejs/threejs-interaction) | Picking with raycasting, camera controls, transform gizmos, drag, hover and box selection for three.js,… |
| [`threejs-labels`](vault/threejs/threejs-labels) | Labels, tooltips and embedded HTML in three.js scenes: flat and 3D-transformed DOM overlays, canvas-text… |
| [`threejs-lighting`](vault/threejs/threejs-lighting) | Light types and physical units, shadow maps, HDR environment lighting, light probes, and lighting… |
| [`threejs-loaders`](vault/threejs/threejs-loaders) | Loading three.js assets: glTF with Draco, meshopt and KTX2 compression, other model formats, textures, HDR… |
| [`threejs-materials`](vault/threejs/threejs-materials) | Choosing and configuring three.js materials - unlit, diffuse, specular, PBR, toon, point and line materials -… |
| [`threejs-performance`](vault/threejs/threejs-performance) | Measuring and optimizing three.js speed: render statistics, memory counters, fewer draw calls via merging,… |
| [`threejs-physics`](vault/threejs/threejs-physics) | Physics for three.js with Rapier: rigid bodies, colliders from meshes and models, fixed-step loops with… |
| [`threejs-postprocessing`](vault/threejs/threejs-postprocessing) | Three.js post-processing: composer pass chains, built-in renderer effects, and the WebGPU/TSL node pipeline —… |
| [`threejs-react-three-fiber`](vault/threejs/threejs-react-three-fiber) | Building three.js scenes from React with React Three Fiber and drei: renderer setup, the scene graph as JSX,… |
| [`threejs-shaders`](vault/threejs/threejs-shaders) | Custom GLSL vertex and fragment shaders: uniforms, varyings, shader chunks, extending built-in materials,… |
| [`threejs-textures`](vault/threejs/threejs-textures) | Three.js textures: image loading, color spaces, UV channels and transforms, texture types from canvas to HDR… |
| [`threejs-webxr`](vault/threejs/threejs-webxr) | VR and AR in three.js with WebXR: session buttons, headset camera rigs, controllers and hands, pointing,… |

### Video

In [`vault/video/`](vault/video)

| Skill | What it does |
|-------|--------------|
| [`rea-video`](vault/video/rea-video) | 逆向拆解一条视频是怎么做出来的——逐镜头判断实拍 / 影视片段 / AI 生成 / 3D 渲染 / 2D 动画 / 定格动画 / 代码模板渲染 / 录屏截图 / 静态图推拉 / 静帧，以及实拍是否经过 AI… |
| [`shot-director`](vault/video/shot-director) | Plan, write and review shots like a film director |
| [`watch`](vault/video/watch) | Watch a video (URL or local path) |

### Engineering, testing and security

In [`vault/engineering/`](vault/engineering)

| Skill | What it does |
|-------|--------------|
| [`api-documentation-writer`](vault/engineering/api-documentation-writer) | API docs with endpoints, examples and errors |
| [`api-endpoint-scaffolder`](vault/engineering/api-endpoint-scaffolder) | REST API endpoint generation |
| [`api-load-tester`](vault/engineering/api-load-tester) | Progressive load testing with bottleneck analysis |
| [`code-review-pro`](vault/engineering/code-review-pro) | Security, performance, and best practices review |
| [`compliance-checker`](vault/engineering/compliance-checker) | GDPR, HIPAA, SOC2, CCPA, PCI-DSS audit |
| [`dependency-auditor`](vault/engineering/dependency-auditor) | Security vulnerabilities and outdated packages |
| [`env-setup-wizard`](vault/engineering/env-setup-wizard) | Environment variable management |
| [`error-boundary-creator`](vault/engineering/error-boundary-creator) | React error boundaries and fallback UIs |
| [`landing-page-optimizer`](vault/engineering/landing-page-optimizer) | Conversion and performance optimization |
| [`performance-profiler`](vault/engineering/performance-profiler) | Application performance profiling |
| [`ponytail`](vault/engineering/ponytail) | Smallest change that fully solves the task |
| [`ponytail-audit`](vault/engineering/ponytail-audit) | Quality audit of a whole repository |
| [`ponytail-debt`](vault/engineering/ponytail-debt) | Lists every shortcut comment as a debt ledger |
| [`ponytail-gain`](vault/engineering/ponytail-gain) | Measured savings from the ponytail benchmark |
| [`ponytail-help`](vault/engineering/ponytail-help) | Quick reference for the ponytail skills |
| [`ponytail-review`](vault/engineering/ponytail-review) | Quality review of one change |
| [`regex-debugger`](vault/engineering/regex-debugger) | Visual regex breakdown and debugging |
| [`security-pentest-planner`](vault/engineering/security-pentest-planner) | Penetration test planning (OWASP Top 10) |
| [`tech-due-diligence`](vault/engineering/tech-due-diligence) | Technical due diligence for M&A/investment |
| [`test-coverage-improver`](vault/engineering/test-coverage-improver) | Find and fill test coverage gaps |
| [`webapp-testing`](vault/engineering/webapp-testing) | Toolkit for interacting with and testing local web applications using Playwright |

### Agent teams

In [`vault/agents/`](vault/agents)

| Skill | What it does |
|-------|--------------|
| [`agent-swarm-deployer`](vault/agents/agent-swarm-deployer) | Deploy swarms of sub-agents for massive parallel data processing |
| [`agent-team-builder`](vault/agents/agent-team-builder) | Design and deploy custom agent teams for business workflows |
| [`agent-to-agent`](vault/agents/agent-to-agent) | A2A communication protocol -- message passing, shared context, handoffs |
| [`cavecrew`](vault/agents/cavecrew) | When to hand work to caveman-style subagents |
| [`expert-panel`](vault/agents/expert-panel) | 2-3 complementary experts analyse a question together |
| [`output-skill`](vault/agents/output-skill) | Stops placeholders and cut-off code; asks for complete output |
| [`scout`](vault/agents/scout) | Recommends the best skill for any task |
| [`scout-pro`](vault/agents/scout-pro) | Enhanced scout with skill chains, pattern recognition, usage learning |
| [`skill-composer-studio`](vault/agents/skill-composer-studio) | Chain multiple skills into custom workflows |
| [`skill-navigator`](vault/agents/skill-navigator) | Guide to all skills with combination recommendations |

### Claude products

In [`vault/claude/`](vault/claude)

| Skill | What it does |
|-------|--------------|
| [`claude-design-critic`](vault/claude/claude-design-critic) | Audit a UI and de-AI it — design + copy fixes toward editorial/premium |
| [`claude-design-system-architect`](vault/claude/claude-design-system-architect) | Generate a premium design system (tokens, type, motion) exported to Tailwind/CSS |
| [`multi-agent-client-onboarding`](vault/claude/multi-agent-client-onboarding) | Agent SDK: 3 parallel agents for client assessment |
| [`overnight-repo-auditor`](vault/claude/overnight-repo-auditor) | Uses Managed Agents (14.5hr runtime) for autonomous overnight codebase audits |

### SEO and AI search

In [`vault/seo/`](vault/seo)

| Skill | What it does |
|-------|--------------|
| [`ai-visibility`](vault/seo/ai-visibility) | Whether AI answers mention your brand |
| [`cannibalization`](vault/seo/cannibalization) | Pages of one site that compete with each other |
| [`internal-links`](vault/seo/internal-links) | Orphan pages, anchor text and hub structure |
| [`keyword-cluster`](vault/seo/keyword-cluster) | Groups keywords by intent and topic |
| [`meta-optimizer`](vault/seo/meta-optimizer) | Title tags and meta descriptions |
| [`programmatic-seo`](vault/seo/programmatic-seo) | Many pages at scale without penalties |
| [`schema-gen`](vault/seo/schema-gen) | JSON-LD for any page type |
| [`seo-aeo-geo`](vault/seo/seo-aeo-geo) | Content and structure for AI answers |
| [`seo-blog`](vault/seo/seo-blog) | Search-ready articles, FAQs and guides |
| [`seo-competitor`](vault/seo/seo-competitor) | Search overlap and gaps against competitors |
| [`seo-competitor-pages`](vault/seo/seo-competitor-pages) | Comparison and alternatives pages |
| [`seo-content-audit`](vault/seo/seo-content-audit) | Keep, update, merge, redirect or delete |
| [`seo-keyword`](vault/seo/seo-keyword) | Keyword research, intent and priorities |
| [`seo-mastery`](vault/seo/seo-mastery) | Evidence-based SEO and generative search in one skill |
| [`seo-onpage`](vault/seo/seo-onpage) | Titles, headings, content and markup of a page |

### Marketing and content

In [`vault/marketing/`](vault/marketing)

| Skill | What it does |
|-------|--------------|
| [`brand-voice-analyzer`](vault/marketing/brand-voice-analyzer) | Extract and codify brand voice from existing content |
| [`competitor-intel-agent`](vault/marketing/competitor-intel-agent) | Comprehensive competitor monitoring |
| [`content-brief`](vault/marketing/content-brief) | SEO content brief from one keyword |
| [`content-refresh-system`](vault/marketing/content-refresh-system) | Which pieces to refresh, when and how deep |
| [`content-repurposer`](vault/marketing/content-repurposer) | Transform content into 8+ formats |
| [`content-strategy`](vault/marketing/content-strategy) | Pillars, formats, calendar and governance |
| [`customer-review-aggregator`](vault/marketing/customer-review-aggregator) | Aggregate and analyze reviews from G2, Capterra, etc. |
| [`landing-page-copywriter`](vault/marketing/landing-page-copywriter) | High-converting copy using PAS, AIDA, StoryBrand |
| [`linkedin-post-optimizer`](vault/marketing/linkedin-post-optimizer) | Professional narrative with hooks |
| [`reddit-analyzer`](vault/marketing/reddit-analyzer) | Sentiment, consensus and top arguments in threads |
| [`slack-message-formatter`](vault/marketing/slack-message-formatter) | Long text into a readable Slack message |
| [`sms-text-optimizer`](vault/marketing/sms-text-optimizer) | Messages within 160 characters |
| [`social-repurposer`](vault/marketing/social-repurposer) | Adapt content for different platforms |

### Business and people

In [`vault/business/`](vault/business)

| Skill | What it does |
|-------|--------------|
| [`cowork-sop-writer`](vault/business/cowork-sop-writer) | Turn a process walkthrough into a clean SOP -- steps, decision points, tribal knowledge captured |
| [`customer-journey-mapper`](vault/business/customer-journey-mapper) | Full journey from first touch to advocacy |
| [`customer-panel-of-experts`](vault/business/customer-panel-of-experts) | Your buyer personas debate any decision (launch, price, product) and recommend |
| [`knowledge-base-builder`](vault/business/knowledge-base-builder) | FAQ identification and tutorial creation |
| [`local-seo-optimizer`](vault/business/local-seo-optimizer) | Win the Google local pack -- Business Profile audit, review engine, NAP sweep, location pages |
| [`objection-pattern-detector`](vault/business/objection-pattern-detector) | Mine lost deals for recurring objection patterns |
| [`onboarding-checklist`](vault/business/onboarding-checklist) | Customized client onboarding plans |
| [`technical-writer`](vault/business/technical-writer) | User guides, architecture docs, onboarding materials |

### Research and sports

In [`vault/research/`](vault/research)

| Skill | What it does |
|-------|--------------|
| [`hypothesis-testing-engine`](vault/research/hypothesis-testing-engine) | Designs and runs a research protocol for a claim |
| [`mvp-case-builder`](vault/research/mvp-case-builder) | Statistical case for an award |
| [`player-comparison-tool`](vault/research/player-comparison-tool) | Player stats side by side, adjusted for era |
| [`trash-talk-generator`](vault/research/trash-talk-generator) | Clever, harmless rivalry lines |

<!-- /skills -->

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
2. Create a folder with your skill name in `vault/<subject>/`
3. Add a `SKILL.md` following the format above
4. Run `node scripts/readme.mjs`
5. Submit a pull request

Skills should be production-ready, well-documented, and solve a real problem. No placeholder or stub skills.

---

## License

MIT
