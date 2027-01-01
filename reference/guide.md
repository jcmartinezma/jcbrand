# Usage guide

How to integrate jcbrand into a project and how to apply the brand. The name and value of each token are in [tokens.md](tokens.md); they are not repeated here.

> License ([LICENSE](../LICENSE)): the **Integration** part (installation and per-stack recipes) is MIT. The **Brand rules** part (palette, contrast, typography and use of the values) belongs to JC: all rights reserved.

## Integration

### Install

```bash
npm install github:jcmartinezma/jcbrand#semver:^0.4.0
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
  background: var(--color-bg-canvas);
  color: var(--color-text-primary);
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
  background: var(--color-bg-raised);
  color: var(--color-text-primary);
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
  color: var(--color-text-primary);
  transition: color var(--motion-speed-fast) var(--motion-easing-out);
}

.card a:hover {
  color: var(--color-text-secondary);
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
  --color-jc-bg-primary: var(--color-bg-canvas);
  --color-jc-text-primary: var(--color-text-primary);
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
      colors: { "jc-bg-primary": "var(--color-bg-canvas)" /* … */ },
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

The brand is a neutral gray, an almost-black background and a yellow accent (`--color-yellow-300`, `#FDAA1A`). Red is danger. Green is success. Blue is info and the first data series, not a link or focus color.

Paths follow the Figma roles: `color.<bg|text|icon|border|illustration>.<role>`. State sits on the role when it changes: `hover`, `active`, `disabled`.

| Role | Token | How it is used |
|---|---|---|
| Canvas | `--color-bg-canvas` | Page background. |
| Raised | `--color-bg-raised` | Panels, dialogs, cards. |
| Sunken | `--color-bg-sunken` | Fields and inset surfaces. |
| Inverse | `--color-bg-inverse` | Blocks that flip against the canvas. |
| Accent | `--color-bg-brand`, `--color-text-brand`, `--color-icon-brand`, `--color-border-brand` | One emphasis per view. No large fills or every link. Text on the accent fill is `--color-text-on-brand`. |
| Danger | `--color-bg-danger`, `--color-text-error`, `--color-border-danger` | Error and destructive action. Not a second accent. Text on the danger fill is `--color-text-on-danger`. |
| Text | `--color-text-primary` body; `--color-text-secondary` supporting; `--color-text-tertiary` only if contrast allows | Tertiary text is metadata, not a paragraph. |
| Icon | `--color-icon-primary`, `--color-icon-secondary`, `--color-icon-tertiary` | Do not reuse a text token when an icon token exists. |
| Border | `--color-border-hover` when the edge must be seen; `--color-border-primary` and `--color-border-secondary` are quieter | Hover is `--color-border-hover`. |
| Scrim | `--color-bg-overlay` | Modal and scrim. |

### Contrast

Threshold (WCAG AA): text 4.5:1; border, icon and focus 3:1. A pair that does not reach it is not used for that role, and it is not "fixed" with a primitive (`--color-green-700`, `--color-gray-800`, …).

| Foreground | On | Dark | Light |
|---|---|---|---|
| `--color-text-primary` | `--color-bg-canvas` | 18.10 yes | 16.16 yes |
| `--color-text-primary` | `--color-bg-raised` | 16.48 yes | 18.10 yes |
| `--color-text-secondary` | `--color-bg-canvas` | 5.89 yes | 7.92 yes |
| `--color-text-secondary` | `--color-bg-raised` | 5.37 yes | 8.86 yes |
| `--color-text-tertiary` | `--color-bg-canvas` | 4.52 yes | 2.74 no |
| `--color-text-brand` | `--color-bg-canvas` | 9.43 yes | 1.71 no |
| `--color-text-brand` | `--color-bg-raised` | 8.59 yes | 1.92 no |
| `--color-text-on-brand` | `--color-bg-brand` | 9.43 yes | 9.43 yes |
| `--color-text-error` | `--color-bg-canvas` | 4.56 yes | 7.64 yes |
| `--color-text-success` | `--color-bg-canvas` | 9.72 yes | 6.10 yes |
| `--color-text-info` | `--color-bg-canvas` | 4.99 yes | 6.86 yes |
| `--color-text-on-danger` | `--color-bg-danger` | 5.15 yes | 5.15 yes |
| `--color-text-on-inverse` | `--color-bg-inverse` | 16.16 yes | 18.10 yes |
| `--color-icon-primary` | `--color-bg-canvas` | 16.16 yes | 14.72 yes |
| `--color-icon-brand` | `--color-bg-canvas` | 9.43 yes | 1.71 no |
| `--color-border-hover` | `--color-bg-canvas` | 7.52 yes | 7.92 yes |
| `--color-border-brand` | `--color-bg-canvas` | 9.43 yes | 1.71 no |
| `--color-border-error` | `--color-bg-canvas` | 5.85 yes | 5.99 yes |
| `--color-border-primary` | `--color-bg-canvas` | 2.04 no | 2.74 no |
| `--color-outline` | `--color-bg-canvas` | 2.04 no | 1.56 no |

What to do about the "no" rows:

- In light, `--color-text-brand` and `--color-icon-brand` fail on the canvas. Put `--color-text-on-brand` on `--color-bg-brand`, or use `--color-text-primary` for the label.
- `--color-text-tertiary` in light is metadata, not a paragraph.
- `--color-border-primary` is a quiet divider. When the edge must be seen, use `--color-border-hover`.
- `--color-outline` is the Figma focus color and does not reach 3:1 on the canvas in either theme. Keep the ring, and do not treat that token as a text or icon color.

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
- `--text-weight-medium` is 500. There is no semantic weight for 900.

| Role | Family | Size | Weight | Line height | Tracking |
|---|---|---|---|---|---|
| Body | `--text-face-base` | `--text-size-md` | `--text-weight-normal` | `--text-leading-md` | `--text-letterSpacing-sm` |
| Supporting, meta | `--text-face-base` or `--text-face-mono` | `--text-size-sm` or `--text-size-xs` | normal | `--text-leading-sm`; with xxs, `--text-leading-xs` | normal; in decor, `wide` or `wider` |
| Title | `--text-face-display` | `--text-size-2xl` or `--text-size-3xl` | `--text-weight-semibold` or `bold` | `--text-leading-2xl` | normal, or `tight` if it is a short display |
| Display | `--text-face-display` | `--text-size-4xl` or `--text-size-5xl` | `--text-weight-extrabold` or `bold` | `--text-leading-3xl` | `--text-letterSpacing-xs` |
| Code, mono label | `--text-face-mono` | `xs` or `sm` | normal; `light` only here | `sm` or `xs` | `md` or `lg` |

Prefer a composite when the role matches: `font: var(--typo-body)` and the paired `--text-letterSpacing-*` beside it (`--typo-heading-1` … `--typo-code` are listed in [tokens.md](tokens.md)). Otherwise compose the role in the component rule. Never as scale classes in the HTML.

Also: `--text-leading-lg` is 30px and `--text-leading-xl` is 31px. Heading 4 pairs `--text-size-xl` with `--text-leading-xl`.

### Spacing, radius, shadow and motion

The values are in [tokens.md](tokens.md). This is the usage criteria:

- **Spacing:** inside a control, from `--spacing-2xs` to `--spacing-xl`; from `--spacing-2xl` up it is section spacing.
- **Radius:** `sm` on small controls, `md` on default controls, `lg` on cards, `xl` and `2xl` on large pieces, `rounded` on pills.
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
