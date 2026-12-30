# AGENTS.md

Instructions for AI agents working **in this repository** (`@jcmartinezma/jcbrand`). This file is the source of truth for how to change the design system itself.

For applying the brand inside **other** projects, use the agent skill in [`jcbrand-skill/`](jcbrand-skill/) — see [Agent skill](#agent-skill) below.

## How to use this file

1. Read this document before editing tokens, `styles/`, fonts, Storybook, components or docs in this repo.
2. Prefer the paths and commands listed here over inventing a parallel workflow.
3. If a value in `reference/` disagrees with generated CSS, **`styles/` wins** after a fresh `npm run build:tokens`. Do not invent hex, px, fonts or token names that are not in the tables.
4. Consumer-facing install and brand rules live in `reference/` and in the skill; do not duplicate long recipes here — link to them.

## What this repo is

Design system for José Carlos Martínez ([jcmartinez.net](https://jcmartinez.net)):

| Piece | Role |
|---|---|
| `tokens/` | Source of truth (W3C DTCG JSON) |
| `sd.config.mjs` + `scripts/` | Style Dictionary build and checks |
| `styles/` | Generated `css/tokens.css` (published; committed) |
| `src/fonts/` | Rethink Sans and IBM Plex Mono (`fonts.css`) |
| `src/icons/` | Brand and UI SVG icons |
| `src/components/` | Demo UI used in Storybook |
| `reference/` | Guide, token table, integration checklist |
| `pages/` + `.storybook/` | Storybook visual reference |
| `jcbrand-skill/` | Agent skill for **consumer** projects |

Published package name: `@jcmartinezma/jcbrand`. Consumers install from GitHub with a version pin (`#semver:…` or `#v…`). The package ships `styles/css/tokens.css`, `src/fonts/`, `src/components/` and `src/icons/` (`package.json` → `files` and `exports`).

## Design-system reference

Structural and Storybook reference: **[bravo-design-system](https://github.com/jcmartinezma/bravo-design-system)** (`jcmartinezma/bravo-design-system`).

Use it when shaping this repo — not as a brand or value source. JC keeps its own tokens, fonts, and visual language.

| Area | What to mirror from Bravo | What stays JC |
|---|---|---|
| Tokens | Layer model (core → semantic → theme → composite), DTCG JSON, Style Dictionary flow | Palette, type, spacing, radii, motion, names where brand differs |
| Storybook | Controls/Actions on (see `.storybook/preview.jsx`), `argTypes`, `autodocs`, one story per meaningful variant/state | Theme toolbar (dark default), docs chrome, brand preview |
| Components | Folder pattern under `src/components/` (`Component.jsx` + CSS + stories; optional `spec.md` / metadata), interactive demos | Props, CSS, copy, and tokens from this system |

When in doubt about component catalog depth or Storybook story structure, open Bravo’s `src/components/*` and `.storybook/preview.ts` and match the level of detail — with JC values.

## The token system

Layers match Bravo’s model; **values** are JC’s.

| Layer | Path | What it holds | CSS selector |
|---|---|---|---|
| Core | `tokens/core/color.core.json`, `tokens/core/opacity.core.json` | Raw palette and opacity | `:root` |
| Semantic | `tokens/semantic/*.semantic.json` | Roles. Color aliases core. Type, spacing, radius, motion, blur, border and shadow parts carry their own values. Dark color roles live here | `:root` |
| Theme | `tokens/theme/light/color.semantic.json` | Color roles that differ in light | `[data-theme="light"]` |
| Composite | `tokens/composite/*.composite.json` | Typography, shadow, transition, border, gradient shorthands | `:root` |

Naming: path joined with `-`, prefixed with `--`  
(`color.bg.canvas` → `--color-bg-canvas`).

Aliases emit as `var(--target)`. A string that mixes an alias and a literal (`{font.family.font-1}, sans-serif`, `color-mix(...)`) keeps the literal and replaces each `{path}`. The light file uses the same paths as dark; the build nests it under `theme-light` so Style Dictionary does not overwrite `:root` — that prefix does not reach the CSS.

Rules when changing tokens:

- Edit JSON under `tokens/`, never hand-edit `styles/`.
- Run `npm run check:tokens` then `npm run build:tokens`.
- Commit the updated `styles/` together with the token change.
- Keep `reference/tokens.md` in sync with semantic/composite names and resolved values.
- If a rename or removal affects consumers, update `CHANGELOG.md` and bump `package.json` when the published surface changes. Skill- or README-only edits do not need a version bump.
- Dark is the default (`:root`). Light is opt-in via `data-theme="light"` on `<html>`. Do not wire `prefers-color-scheme` as the theme switch.

Every semantic and composite name, with its resolved value: [`reference/tokens.md`](reference/tokens.md).

## Development commands

Requires **Node 22+**.

```bash
npm install
npm run check:tokens    # validate JSON, types and aliases
npm run build:tokens    # write styles/css/tokens.css (+ verify)
npm run clean:tokens    # Style Dictionary clean
npm run storybook       # http://localhost:6006 (runs build:tokens first)
npm run build-storybook
```

Storybook and docs pages under `pages/` are the visual catalog. Demo components under `src/components/` must use **semantic** (and composite) tokens only — same rules as consumer UI.

## Using the system in UI (this repo or consumers)

- Import once in the global entry, **fonts first**, then tokens.
- In components, use semantic/composite custom properties only (`--color-bg-*`, `--color-text-*`, `--typo-*`, `--spacing-*`, `--radius-*`, …).
- Forbidden in component styles: raw hex/`rgb(`/`hsl(`, brand px, hand-written `font-family`, core primitives (`--color-gray-*`, `--color-yellow-*`, `--opacity-*`), and another design system’s scale (Tailwind gray/indigo, default `rounded-md`, etc.).
- Typography: no scale classes in HTML (`text-xl`, `font-bold`). Prefer `font: var(--typo-…)` plus a `--text-letterSpacing-*`, or compose face/size/weight/leading/tracking in the component rule.
- Accent (yellow): at most one emphasis per view. Respect WCAG AA and the contrast pairs in the guide.
- Keep keyboard focus: `:focus-visible`.

Full recipes (CSS, Tailwind, Next.js, Astro) and brand rules: [`reference/guide.md`](reference/guide.md).  
Token catalog: [`reference/tokens.md`](reference/tokens.md).  
Done checklist: [`reference/checklist.md`](reference/checklist.md).

## Agent skill

**Location:** [`jcbrand-skill/SKILL.md`](jcbrand-skill/SKILL.md)

That skill is for agents working in **target projects** that install `@jcmartinezma/jcbrand`. It covers install, imports, which tokens to use, what not to do, and how to audit hardcoded values. It does **not** tell the agent to copy `styles/`, `src/fonts/`, `src/components/` or `src/icons/` into the target repo.

| Doc | Audience |
|---|---|
| `AGENTS.md` (this file) | Agents maintaining **this** design-system repo |
| `jcbrand-skill/SKILL.md` | Agents applying the brand in **other** apps |

When token names, install ranges or brand rules change in a consumer-visible way, update **`jcbrand-skill/SKILL.md`** in the same change (and `reference/` as needed).

The skill points agents at `reference/guide.md`, `reference/tokens.md`, `reference/checklist.md` and `CHANGELOG.md`. Keep those accurate.

## Do not

- Hand-edit generated files under `styles/`.
- Copy this package’s `styles/`, `src/fonts/`, `src/components/` or `src/icons/` into a consumer codebase as a substitute for the dependency.
- Change brand values in `node_modules` of a consumer project.
- Ship generic UI defaults (Inter/system-ui as primary, generic link blue, foreign radii/shadows) in Storybook demos or docs examples.
- Treat `AGENTS.md` as a substitute for the consumer skill — point consumer work at `jcbrand-skill/`.

## Quick map

```
jcbrand/
├── AGENTS.md              ← you are here (maintain this repo)
├── jcbrand-skill/SKILL.md ← agent skill (apply brand elsewhere)
├── tokens/                ← edit here
├── styles/css/tokens.css  ← generated; commit with token changes
├── src/
│   ├── fonts/
│   ├── icons/
│   └── components/        ← Storybook demos
├── reference/             ← guide, tokens table, checklist
├── pages/ + .storybook/   ← Storybook docs
├── scripts/ + sd.config.mjs
├── CHANGELOG.md
└── README.md
```
