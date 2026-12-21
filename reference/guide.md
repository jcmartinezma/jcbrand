# Usage guide

How to integrate jcbrand into a project and how to apply the brand. The name and value of each token are in [tokens.md](tokens.md); they are not repeated here.

> License ([LICENSE](../LICENSE)): the **Integration** part (installation and per-stack recipes) is MIT. The **Brand rules** part (palette, contrast, typography and use of the values) belongs to JC: all rights reserved.

## Integration

### Install

```bash
npm install github:jcmartinezma/jcbrand#semver:^0.3.0
```

The repo is public: no `.npmrc`, token or registry is needed. Always use `#semver:…` or `#v<version>`; without `#` it installs `main`, which has no version. If the project still has the old GitHub Packages `.npmrc`, uninstall the package, install with the command above and delete those lines.

What gets installed lives in `node_modules/@jcmartinezma/jcbrand/` (`styles/`, `src/fonts/`, `src/components/` and `src/icons/`). Do not edit it or copy its files: the next `npm install` overwrites it.

### Import and base

Fonts first, tokens after, **once** in the global entry. In a CSS Module the bundler may encapsulate the `@import`, and the variables will not reach the rest of the page.

```js
import '@jcmartinezma/jcbrand/fonts.css';
import '@jcmartinezma/jcbrand/styles/css/tokens.css';
import { Button } from '@jcmartinezma/jcbrand/components/Button';
```

Icons use the same package. One path segment for the root set, two for `social/` and `stack/`:

```js
import brand from '@jcmartinezma/jcbrand/icons/icon-brand.svg';
import github from '@jcmartinezma/jcbrand/icons/social/icon-github.svg';
```

```css
@import "@jcmartinezma/jcbrand/fonts.css";
@import "@jcmartinezma/jcbrand/styles/css/tokens.css";
```

The `body` cannot keep the Tailwind or browser preflight. This is the base, and it goes **after** any preflight:

```css
body {
  background: var(--color-bg-surface-canvas);
  color: var(--color-text-neutral-base-idle-strong);
  font-family: var(--text-face-base);
  font-size: var(--text-size-md);
  font-weight: var(--text-weight-normal);
  line-height: var(--text-leading-md);
  letter-spacing: var(--text-letterSpacing-sm);
}
```

Without an attribute the theme is dark. Light, only if the project asks for it: `<html data-theme="light">`.

### Plain CSS

A component has no type utility: the rule gathers the tokens.

```css
.card {
  background: var(--color-bg-surface-raised);
  color: var(--color-text-neutral-base-idle-strong);
  padding: var(--spacing-md);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.card-title {
  font-family: var(--text-face-display);
  font-size: var(--text-size-2xl);
  font-weight: var(--text-weight-semibold);
  line-height: var(--text-leading-2xl);
  letter-spacing: var(--text-letterSpacing-sm);
}

.card a {
  color: var(--color-text-neutral-base-idle-strong);
  transition: color var(--motion-speed-fast) var(--motion-easing-out);
}

.card a:hover {
  color: var(--color-text-neutral-base-hover-default);
}
```

```html
<article class="card">
  <h2 class="card-title">Title</h2>
</article>
```

The HTML does not say `text-xl` or `font-semibold`.

### SCSS projects

The package ships CSS only. Import `tokens.css` (and fonts) as above; keep mixins in the target project and use `var(--…)` inside them.

```scss
@mixin text-title {
  font-family: var(--text-face-display);
  font-size: var(--text-size-2xl);
  font-weight: var(--text-weight-semibold);
  line-height: var(--text-leading-2xl);
  letter-spacing: var(--text-letterSpacing-sm);
}

.card-title {
  @include text-title;
}
```

### Tailwind

Map **only** semantic tokens to the theme, always with `var(--token)` and never with the hex. The `jc-` prefix avoids overriding Tailwind's default scale. The pattern is the same for every token in [tokens.md](tokens.md): the Tailwind name is the token name with `jc-` in front of the rest.

| jcbrand family | Tailwind 4 (`@theme inline`) | Tailwind 3 (`extend`) |
|---|---|---|
| `--color-*` | `--color-jc-bg-surface-canvas` | `colors` → `"jc-bg-surface-canvas"` |
| `--spacing-*` | `--spacing-jc-md` | `spacing` → `"jc-md"` |
| `--radius-*` | `--radius-jc-lg` | `borderRadius` → `"jc-lg"` |
| `--shadow-*` | `--shadow-jc-sm` | `boxShadow` → `"jc-sm"` |
| `--blur-*` | `--blur-jc-md` | not mapped |
| `--motion-easing-*` | `--ease-jc-out` | `transitionTimingFunction` → `"jc-out"` |
| `--motion-speed-*` | not mapped: goes in the component CSS | `transitionDuration` → `"jc-fast"` |

Do not create type utilities (`text-jc-xl`, `font-jc-bold`) or add `fontSize` or `fontFamily` to the theme: type is composed in CSS, as above. Even if you map `bg-jc-bg-primary`, do not use `bg-zinc-900`, `text-white`, `rounded-md` or `shadow-md`: those scales are not jcbrand.

#### Tailwind 4

`@theme inline` makes the utility point to jcbrand's `var(--color-…)`. Without `inline`, the theme may keep a copy that does not react to `[data-theme="light"]`. `tokens.css` goes before `@import "tailwindcss"`.

```css
@import "@jcmartinezma/jcbrand/fonts.css";
@import "@jcmartinezma/jcbrand/styles/css/tokens.css";
@import "tailwindcss";

@theme inline {
  --color-jc-bg-primary: var(--color-bg-surface-canvas);
  --color-jc-text-primary: var(--color-text-neutral-base-idle-strong);
  --spacing-jc-md: var(--spacing-md);
  --radius-jc-sm: var(--radius-lg);
  --shadow-jc-sm: var(--shadow-sm);
  --blur-jc-md: var(--blur-md);
  --ease-jc-standard: var(--motion-easing-out);
  /* … one line for each token of each family */
}

/* here, after the preflight, the `body` from above */
```

It gives utilities such as `bg-jc-bg-primary`, `text-jc-text-primary`, `p-jc-md`, `rounded-jc-sm`, `shadow-jc-sm`.

#### Tailwind 3

Same idea in `tailwind.config.js`, with `var()` so the light theme keeps working. The entry CSS imports the sheets and then the Tailwind directives; the `body` goes in a layer after `base`.

```js
/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      colors: { "jc-bg-primary": "var(--color-bg-surface-canvas)" /* … */ },
      spacing: { "jc-md": "var(--spacing-md)" /* … */ },
      borderRadius: { "jc-sm": "var(--radius-lg)" /* … */ },
      boxShadow: { "jc-sm": "var(--shadow-sm)" /* … */ },
      transitionTimingFunction: { "jc-standard": "var(--motion-easing-out)" /* … */ },
      transitionDuration: { "jc-fast": "var(--motion-speed-fast)" /* … */ },
    },
  },
};
```

```css
@import "@jcmartinezma/jcbrand/fonts.css";
@import "@jcmartinezma/jcbrand/styles/css/tokens.css";

@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Next.js and React

Do not use `next/font/google` or `next/font/local` for these families: you would declare the `@font-face` rules again and lose the weights and the `font-display: swap` from `fonts.css`. Import the sheets.

App Router, in the root layout so it covers every route:

```tsx
import "@jcmartinezma/jcbrand/fonts.css";
import "@jcmartinezma/jcbrand/styles/css/tokens.css";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

`globals.css` holds the `body` and the [focus](#focus) rule. The light theme, if it exists, is the attribute on `<html>`, not a provider that rewrites hex values.

Pages Router: the same `import` lines in `pages/_app.tsx`. With Vite + React, in `main.tsx`, before the render. The `url('./files/...')` entries in `fonts.css` are resolved by the bundler inside `node_modules`: do not copy the `.woff2` files to `public/`.

### Astro

In the base layout, so every page inherits the variables. Do not put `tokens.css` in a single page: the next route would come out without the brand.

```astro
---
import "@jcmartinezma/jcbrand/fonts.css";
import "@jcmartinezma/jcbrand/styles/css/tokens.css";
import "../styles/global.css";
---
<html lang="en">
  <body>
    <slot />
  </body>
</html>
```

`global.css` is the `body` and the focus rule. If the project uses Tailwind, add the Tailwind 4 recipe (with `@tailwindcss/vite`) or the Tailwind 3 one, without duplicating the `tokens.css` import.

## Brand rules

They come from [tokens.md](tokens.md). Contrast ratios were calculated with WCAG 2 relative luminance from the hex values in `styles/css/tokens.css`. They are not tokens: they exist so you do not pair existing tokens badly.

### Palette and use

The brand is a warm-neutral gray, an almost-black background and an acid green accent. Red is danger. Blue is info and the first data series, not a link or focus color.

Paths follow intent, emphasis and state: `color.<bg|text|icon|border>.<neutral|action|feedback|input|data|surface>…`. `default` is the resting tone, `subtle` is quieter, `strong` is the highest contrast.

| Role | Token | How it is used |
|---|---|---|
| Canvas | `--color-bg-surface-canvas` | Page background. |
| Raised | `--color-bg-surface-raised` | Panels, dialogs, cards. |
| Band | `--color-bg-neutral-base-idle-strong` | Sections and strong fills. |
| Inverse | `--color-bg-neutral-base-idle-default` | Blocks that stay light in the dark theme. |
| Accent | `--color-bg-action-base-idle-default`, `--color-text-action-base-idle-default`, `--color-icon-action-base-idle-default`, `--color-border-action-base-idle-default` | One emphasis per view. No large fills or every link. |
| Danger | `--color-bg-action-error-idle-default`, `--color-text-feedback-error-idle-default`, `--color-border-action-error-idle-default` | Error and destructive action. Not a second accent. |
| Text | `--color-text-neutral-base-idle-strong` body; `idle.default` supporting; `idle.subtle` only if contrast allows | Subtle text is metadata, not a paragraph. |
| Icon | `--color-icon-neutral-base-idle-strong` and the matching quieter steps | Do not reuse a text token when an icon token exists. |
| Border | `--color-border-neutral-base-idle-strong` the most visible; `idle.default` and `idle.subtle` are soft dividers | Hover is `--color-border-neutral-base-hover-default`. |
| Scrim | `--color-bg-surface-overlay` | Modal and scrim. |

### Contrast

Threshold (WCAG AA): text 4.5:1; border, icon and focus 3:1. A pair that does not reach it is not used for that role, and it is not "fixed" with a primitive (`--color-green-700`, `--color-gray-800`, …).

| Foreground | On | Dark | Light |
|---|---|---|---|
| `--color-text-neutral-base-idle-strong` | `--color-bg-surface-canvas` | 16.02 yes | 15.52 yes |
| `--color-text-neutral-base-idle-strong` | `--color-bg-surface-raised` | 13.50 yes | 13.50 yes |
| `--color-text-neutral-base-idle-strong` | `--color-bg-neutral-base-idle-strong` | 7.71 yes | 10.58 yes |
| `--color-text-neutral-base-idle-strong` | `--color-bg-action-base-idle-default` | 6.98 yes | 12.45 yes |
| `--color-text-neutral-base-idle-strong` | `--color-bg-action-error-idle-default` | 13.97 yes | 8.98 yes |
| `--color-text-neutral-base-idle-strong` | `--color-bg-feedback-base-idle-default` | 7.71 yes | 6.68 yes |
| `--color-text-neutral-base-idle-strong` | `--color-bg-feedback-base-idle-subtle` | 13.50 yes | 10.58 yes |
| `--color-text-neutral-base-idle-strong` | `--color-bg-neutral-base-selected-default` | ~3.0 no | — |
| `--color-text-neutral-base-idle-default` | `--color-bg-surface-canvas` | 5.34 yes | 6.01 yes |
| `--color-text-neutral-base-idle-default` | `--color-bg-surface-raised` | 4.50 no (4.497) | 5.22 yes |
| `--color-text-neutral-base-hover-default` | `--color-bg-surface-canvas` | 12.55 yes | 3.45 no |
| `--color-text-neutral-base-idle-subtle` | `--color-bg-surface-canvas` | 3.07 no | 3.45 no |
| `--color-text-neutral-base-idle-subtle` | `--color-bg-surface-raised` | 2.58 no | — |
| `--color-text-action-base-idle-default` | `--color-bg-surface-canvas` | 10.75 yes | 2.12 no |
| `--color-text-action-base-idle-default` | `--color-bg-surface-raised` | 9.06 yes | 1.84 no |
| `--color-text-feedback-error-idle-default` | `--color-bg-surface-canvas` | 4.58 yes | 6.71 yes |
| `--color-text-feedback-error-idle-default` | `--color-bg-surface-raised` | 3.86 no | — |
| `--color-text-action-base-idle-inverse` | `--color-bg-neutral-base-idle-default` | 18.42 yes | 1.15 no |
| `--color-icon-action-base-idle-default` | `--color-bg-surface-canvas` | — | 2.12 no |
| `--color-border-neutral-base-idle-strong` | `--color-bg-surface-canvas` | 16.02 yes | 3.45 yes |
| `--color-border-action-base-idle-default` | `--color-bg-surface-canvas` | 5.38 yes | 1.71 no |
| `--color-border-neutral-base-idle-default` | `--color-bg-surface-canvas` | 2.08 no | 2.32 no |
| `--color-border-neutral-base-idle-subtle` | `--color-bg-surface-canvas` | 1.19 no | 1.47 no |
| `--color-border-action-error-idle-default` | `--color-bg-surface-canvas` | 2.08 no | — |

What to do about the "no" rows:

- `--color-text-neutral-base-idle-default` on `--color-bg-surface-raised` in dark stays at 4.497: for body text use `--color-text-neutral-base-idle-strong`.
- `--color-text-neutral-base-idle-subtle` in dark (3.07) is fine as a non-text stroke, not as a paragraph. `--color-text-neutral-base-idle-strong` on `--color-bg-neutral-base-selected-default` in dark is not a text background.
- In light, the readable accent is `--color-text-neutral-base-idle-strong` on top of `--color-bg-action-base-idle-default`; for an icon, `--color-icon-neutral-base-idle-strong` or the accent icon on an accent surface.
- The text inverse is designed for the dark theme: in light, do not pair `--color-text-action-base-idle-inverse` with `--color-bg-neutral-base-idle-default`.
- `--color-border-neutral-base-idle-default` and `--color-border-neutral-base-idle-subtle` are soft dividers: they do not mark a boundary that must be seen to understand the UI, and they are not focus.

### Focus

In the target's global stylesheet. The ring color is `--color-outline` (it already changes with the theme). Width is `--border-width-sm`.

```css
:focus:not(:focus-visible) {
  outline: none;
}

:focus-visible {
  outline: var(--border-width-sm) solid var(--color-outline);
  outline-offset: var(--spacing-2xs);
}
```

### Typography

Two families, loaded by `src/fonts/fonts.css` (no Google Fonts or CDN). Components use the tokens, not the family string. `--text-face-display` and `--text-face-base` are Rethink Sans; `--text-face-mono` is IBM Plex Mono.

| Family | Files | Weights | Styles |
|---|---|---|---|
| Rethink Sans | variable + italic variable `.woff2` | 400–800 (`wght`) | normal, italic |
| IBM Plex Mono | Light…Bold static `.woff2` | 300, 400, 500, 600, 700 | normal (no italics in the package) |

Coverage vs token weights:

- **Rethink Sans** has no 300. `--text-weight-light` belongs with `--text-face-mono` only; on the display/base face the browser falls back to 400.
- **IBM Plex Mono** has no 800. `--text-weight-extrabold` is only real on Rethink Sans; on mono it falls back to 700.
- Weight 500 exists in the mono Medium file, but there is no semantic `--text-weight-*` for 500 (nor for 900).

| Role | Family | Size | Weight | Line height | Tracking |
|---|---|---|---|---|---|
| Body | `--text-face-base` | `--text-size-md` | `--text-weight-normal` | `--text-leading-md` | `--text-letterSpacing-sm` |
| Supporting, meta | `--text-face-base` or `--text-face-mono` | `--text-size-sm` or `--text-size-xs` | normal | `--text-leading-sm`; with xxs, `--text-leading-xs` | normal; in decor, `wide` or `wider` |
| Title | `--text-face-display` | `--text-size-2xl` or `--text-size-3xl` | `--text-weight-semibold` or `bold` | `--text-leading-2xl` | normal, or `tight` if it is a short display |
| Display | `--text-face-display` | `--text-size-4xl` or `--text-size-5xl` | `--text-weight-extrabold` or `bold` | `--text-leading-3xl` | `--text-letterSpacing-xs` |
| Code, mono label | `--text-face-mono` | `xs` or `sm` | normal; `light` only here | `sm` or `xs` | `md` or `lg` |

Prefer a composite when the role matches: `font: var(--typo-body)` and the paired `--text-letterSpacing-*` beside it (`--typo-heading-1` … `--typo-code` are listed in [tokens.md](tokens.md)). Otherwise compose the role in the component rule. Never as scale classes in the HTML.

Also: `--text-leading-xl` (30px) is smaller than `--text-size-2xl` (32px); pairing them by name leaves the line height tight. For an xl title use `--text-leading-2xl`.

### Spacing, radius, shadow and motion

The values are in [tokens.md](tokens.md). This is the usage criteria:

- **Spacing:** inside a control, from `--spacing-2xs` to `--spacing-lg`; from `--spacing-xl` up it is section spacing.
- **Radius:** `sm` on small controls, `lg` on cards, `xl` and `2xl` on large pieces, `rounded` on pills.
- **Shadow:** from `--shadow-xs` to `--shadow-xl`, as they are. Do not draw another one with a loose `rgb()`. In the dark theme a black shadow is barely visible: do not replace it with a glow of another color.
- **Motion:** enter with `--motion-speed-enter` and `--motion-easing-in-out`; leave with `--motion-speed-exit` and `--motion-easing-in`; the hover change with `--motion-speed-fast` and `--motion-easing-out`. A staggered list uses `--motion-delay-short`; something that must wait, `--motion-delay-long`. Do not invent another curve.

For people who ask for reduced motion, the duration is `--motion-speed-instant`:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: var(--motion-speed-instant) !important;
    transition-duration: var(--motion-speed-instant) !important;
  }
}
```
