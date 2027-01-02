# Changelog

Changes to `@jcmartinezma/jcbrand`, which is installed directly from this public GitHub repo. The version is the one in `package.json`. The Release tag is `v` plus that version, and it is what `#semver:` and `#v…` see in the projects that install it.

A change that only touches the skill or the README does not need a new version.

## 0.4.0

### Changed

- **Breaking:** token layers follow the Figma file. Core is only `color` and `opacity`. The orange ramp is `color.yellow` (`--color-yellow-*`). Gray steps use the Figma hex values. Opacity steps are `--opacity-0` … `--opacity-90`.
- **Breaking:** semantic color roles use the Figma names (`--color-bg-canvas`, `--color-bg-brand`, `--color-text-primary`, `--color-border-primary`, `--color-icon-primary`, `--color-outline`, …). The previous intent × emphasis × state names (`--color-bg-surface-canvas`, `--color-text-neutral-base-idle-strong`, …) are gone.
- **Breaking:** type, spacing, radius, motion, blur, border width and shadow parts are semantic values. They no longer alias a core scale (`--spacing-100`, `--font-size-*`, `--radius-100`, …). Spacing runs `--spacing-2xs` … `--spacing-11xl`. `--radius-sm` is 6px and `--radius-md` is 10px.
- Typography, gradient and shadow composites follow the Figma styles. `--typo-label` is medium. `--typo-overline` is 14px. Each elevation shadow is one layer, colored with `--color-shadow-*`.
- `--border-default` uses `--color-border-primary`. `--border-strong` uses `--color-border-active`. `--transition-*` still points at the motion semantics.
- Every token JSON entry carries a `$description`.
- **Breaking:** Button roles are `brand`, `primary`, `secondary`, `tertiary` and `danger`. `ghost` is gone. Brand is the yellow fill, primary is the inverse fill, secondary is the outlined control, tertiary is the quiet control, and danger is the red fill. Default role is `brand`.
- **Breaking:** Badge statuses are `neutral`, `brand`, `success`, `error` and `info`. `tone`, `appearance` and `size` are gone. Neutral, success, error and info sit on `--color-bg-canvas` with a status border and matching text. Brand is the yellow fill with `--color-text-on-brand`. An optional leading icon is off by default.
- Storybook `Modal` follows the Figma Modal set. Default is the confirm layout. Feature is What's new, with the media band and step dots. The dialog uses `--color-bg-raised`, `--color-border-tertiary`, `--radius-md` and `--shadow-xl`. Close is the tertiary icon button. What's new SVGs paint with `--color-illustration-*`, so they follow the theme.
- Light `--color-illustration-fill-subtle` is `{color.gray.300}`.
- Light `--color-border-tertiary` is `{color.gray.100}` (was `{color.gray.50}`).
- Storybook `Popover` follows the Figma Popover. The panel uses `--color-bg-raised`, `--color-border-tertiary`, `--radius-md` and `--shadow-xl`, and grows with the number of options. Menu items are 36px rows in `--typo-body-small`, with an optional leading icon. Hover and keyboard focus use `--color-bg-highlight` and the square focus ring. Destructive items use `--color-text-error`. Dividers use `--color-border-tertiary`.
- **Breaking:** Storybook `SystemCard` follows the Figma System Card. The card shows the color ramp and type specimen, name, status, version and date. Favorite and the overflow menu sit on the title row. The menu opens a `Popover`. The color accent rail is gone. Hover uses `--color-border-hover` and `--shadow-sm`. Keyboard focus uses the square outline with corner marks. Disabled and loading states are included. Loading skeleton blocks sweep a narrow shine mixed from `--color-text-primary` and `--color-bg-canvas`.
- **Breaking:** Storybook `Snackbar` follows the Figma Snackbar set. Statuses are `neutral`, `success`, `warning`, `error` and `info`. The surface uses `--color-bg-raised`, `--color-border-secondary`, `--radius-md` and `--shadow-md`. Each status has its own icon. An optional description sits under the message. Close is the small tertiary icon button.
- Core `--color-gray-50` is `#F2F2F2` (was `#E3E3E3`). Light canvas, highlight, inverse icon, illustration backdrop, and the dark inverse fill, active border, primary icon and illustration strong fill/line/text follow that step.

### Added

- `--color-bg-highlight`.
- Storybook `SegmentedControl` follows the Figma Segmented Control set. Sizes are small (32) and medium (40). The selected segment uses `--color-bg-inverse`, `--color-text-on-inverse` and `--shadow-xs`. An idle segment on hover or keyboard focus uses `--color-bg-canvas` and `--color-text-primary`. Keyboard focus draws the square outline with corner marks. Labels and the leading icon are optional.
- Storybook `Input` follows the Figma Input set. The field is 32px tall on `--color-bg-raised`, with `--radius-sm` and `--typo-body-small`. Placeholder uses `--color-text-placeholder` and filled text uses `--color-text-primary`. Hover, focus, error and disabled change the border. The leading search icon and the `⌘K` shortcut are optional and on by default.
- Storybook `CommandPalette` follows the Figma Command Palette set. The panel uses `--color-bg-raised`, `--color-border-tertiary`, `--radius-md` and `--shadow-xl`. The empty query shows grouped actions. A typed query shows matches under Results, or the empty state when nothing matches. The selected row uses `--color-bg-highlight` and a `--color-border-brand` rail.

## Earlier unreleased notes

### Added

- Package exports for Storybook components and icons: `@jcmartinezma/jcbrand/components/<Name>` and `@jcmartinezma/jcbrand/icons/…`. `files` now ships `src/components` and `src/icons` with the tokens and fonts. React 19 is a peer dependency.
- Semantic illustration colors: `--color-illustration-backdrop`, `--color-illustration-fill(-subtle|-strong)`, `--color-illustration-highlight(-subtle)`, `--color-illustration-line(-subtle|-strong)`, `--color-illustration-text(-subtle|-accent)`, with light overrides. Mapped to the Z-index What's new SVG primitives (`gray.800` / `gray.50` / `gray.300`, …).

### Changed

- Core letter spacing (`font.spacing`): `xs` `-0.4px`, `sm` `0px`, `md` `0.4px`, `lg` `0.8px` (was `-1` / `0` / `1` / `2`).
- **Breaking:** removed `--color-text-accent-{green|red|blue}-*` (decorative accent text failed contrast on canvas, especially in light). Use `--color-text-action-base-*` (green), `--color-text-feedback-error-*` / `--color-text-action-error-*` (red), `--color-text-feedback-info-*` / `--color-text-data-base-*` (blue). For a readable green emphasis in light, put `--color-text-neutral-base-idle-strong` on `--color-bg-action-base-idle-default`.
- Core color ramps rebuilt (OKLCH): gray, green, red and blue steps `50`–`950` with new hex values; orange ramp added (`--color-orange-*`).
- Semantic color roles remapped to the new ramp: dark surfaces use `900`/`950` (e.g. canvas → `gray.950`, raised → `gray.900`); light/dark text and chromatic roles follow luminance-matched steps.
- **Breaking:** Style Dictionary publishes a single CSS file (`styles/css/tokens.css`). Per-layer CSS sheets and the SCSS tree (`styles/scss/**`) are gone. Import remains `@jcmartinezma/jcbrand/styles/css/tokens.css`.
- **Breaking:** published CSS move from `dist/` to `styles/` (`@jcmartinezma/jcbrand/styles/css/tokens.css`). Fonts live under `src/fonts/` (export paths `./fonts.css` and `./fonts/*` are unchanged for consumers).
- **Breaking:** token paths now follow the Bravo layers: `tokens/core`, `tokens/semantic`, `tokens/composite` and `tokens/theme/light`. Dark stays on `:root`. Light overrides move from `color.semantic.light.json` to `tokens/theme/light/color.semantic.json`.
- **Breaking:** semantic color roles are intent × emphasis × state (`--color-bg-surface-canvas`, `--color-text-neutral-base-idle-strong`, `--color-border-action-base-idle-default`, …). The old `--color-bg-primary` / `--color-text-primary` / `--color-surface-*` names are gone. Values for the previous roles are unchanged.
- **Breaking:** type roles are `--text-face-*`, `--text-leading-*` and `--text-letterSpacing-*`. Sizes shift one step (`--text-size-sm` is now 14px; body 16px is `--text-size-md`). Composites `--typo-*` ship the font shorthand. Tracking stays a separate `--text-letterSpacing-*` token.
- **Breaking:** radius is `--radius-*` (`sm` 4px, `lg` 16px, `rounded` for pills). Motion roles are `--motion-speed-*`, `--motion-easing-out|in|in-out` and `--transition-*`. Shadows stay `--shadow-xs` … `--shadow-xl`, now composed from core parts, plus `--shadow-focus`.
- Storybook and demos read components, fonts and icons from `src/`. Brand chrome uses `src/icons/icon-brand.svg` instead of the removed `jc_logo.svg`.
- Docs cleanup: font weight coverage and origin notes live in `reference/guide.md` and `LICENSE`; removed root `FONTS.md` and `tokens/README.md`. Storybook Introduction no longer repeats install recipes.

### Added

- Storybook component `Modal` aligned to the Portfolio Figma frame: media band, label/lg eyebrow, display/md title, body/md copy, centered actions and step dots, Escape/scrim dismiss and focus trap.
- Typography composites declare `letterSpacing` in JSON (which `--text-letterSpacing-*` pairs with each `--typo-*`). The published CSS does not emit `--typo-*-letterSpacing` companions.

### Changed

- **Breaking:** the core color variables now include the group name, derived from the token path: `--gray-100` → `--color-gray-100`, `--red-*`, `--green-*`, `--blue-*`, `--white` → `--color-white`, `--black` → `--color-black`. Semantic names (`--color-bg-primary`, …) and all non-color core names are unchanged.
- Core token files renamed to `<name>.core.json` (e.g. `tokens/core/color.core.json`) with the new structure: `$schema`, `$description` per group, `$type` declared once per group, and no `cssVar` per token.
- Semantic token files renamed to `<name>.semantic.json` (`color.semantic.dark.json` and `color.semantic.light.json` for the themes) with the same structure. The per-token `cssVar` and the root `$extensions` (`source`, `selector`, `theme`) are gone: names come from the path and the light selector from the file name. The published CSS is unchanged.
- `shadow.semantic.json` now uses DTCG 2025.10 values (color object, `{value, unit}` dimensions, explicit zero `spread`). The generated CSS is identical.

## 0.2.0 — 2026-10-26

First public version. Release `v0.2.0`.

### Changed

- The repo goes from private to **public** and is installed as a direct GitHub dependency: `npm install github:jcmartinezma/jcbrand#semver:^0.2.0`.
- `.github/workflows/publish.yml` replaced by `ci.yml`: it no longer publishes; it checks that `dist/` matches `tokens/` and, on a Release, that the tag is `v<version>`.
- `package.json`: `publishConfig` removed.
- `.npmignore` removed.

### Added

- `LICENSE` with a mixed license: the skeleton (code, tooling, token structure, variable names and technical documentation) under MIT; the brand (names, logos, token values and brand rules) with all rights reserved; fonts under their original SIL OFL 1.1. `package.json` declares `"license": "SEE LICENSE IN LICENSE"`.
- Storybook 10 with React and Vite, as a devDependency only, to view the tokens. `storybook` and `build-storybook` scripts. Before opening or building, `prestorybook` / `prebuild-storybook` run `build:tokens`.
- Theme switch in the toolbar: dark by default (`data-theme="dark"` on the canvas and the docs) and light (`data-theme="light"`).
- Foundations pages read from `tokens/`: introduction, color, typography, spacing, radius, shadow, motion, blur, opacity, and a contrast story for the accessibility addon.
- `@storybook/addon-a11y`. Pairs that do not reach WCAG AA are documented; the token values do not change.

## 0.1.0 — 2026-10-19

First published version. Release `v0.1.0`.

### Added

- DTCG tokens in `tokens/core` (primitives) and `tokens/semantic` (dark theme in `:root`, 26 overrides in `[data-theme="light"]`).
- `dist/`: CSS (`tokens.css`, `core/` and `semantic/` sheets) and SCSS partials, generated with Style Dictionary 5. (Later moved to `styles/`.)
- Brand fonts in `fonts/`: Rethink Sans (variable, 400–800, normal and italic) and IBM Plex Mono (300, 400, 500, 600, 700), with `fonts.css` and the SIL OFL 1.1 licenses. (Later moved to `src/fonts/`.)
- Package exports: `./fonts.css`, `./fonts/*`, `./dist/css/tokens.css`, `./dist/css/*`, `./dist/scss`, `./dist/scss/core`, `./dist/scss/semantic`, `./dist/scss/*`.
