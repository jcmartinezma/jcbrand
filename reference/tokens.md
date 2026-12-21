# Semantic tokens

> Token names and structure are MIT. The values belong to JC's brand. See [LICENSE](../LICENSE).

Source of truth: `tokens/`. Dark color is `:root` (`tokens/semantic/color.semantic.json`). Light only overrides what is in `tokens/theme/light/color.semantic.json`.

The shape follows Bravo: **core** (raw values) → **semantic** (roles) → **composite** (several properties at once). Components use semantic and composite names.

CSS name = path joined with `-` and prefixed with `--`. `text.letterSpacing.xs` → `--text-letterSpacing-xs`. `color.bg.surface.canvas` → `--color-bg-surface-canvas`.

There is no amber, teal, violet or indigo ramp. Accent is green, danger is red, info and data series 1 are blue. Warning roles are not in the set.

## Color

| Token | Dark | Light |
|---|---|---|
| `--color-bg-surface-canvas` | `{color.gray.950}` | `{color.white}` |
| `--color-bg-surface-raised` | `{color.gray.900}` | `{color.gray.50}` |
| `--color-bg-surface-overlay` | `color-mix(in srgb, {color.gray.950} 80%, transparent)` | `color-mix(in srgb, {color.gray.50} 80%, transparent)` |
| `--color-bg-neutral-base-idle-default` | `{color.white}` | inherits |
| `--color-bg-neutral-base-idle-subtle` | `{color.gray.900}` | `{color.gray.50}` |
| `--color-bg-neutral-base-idle-strong` | `{color.gray.700}` | `{color.gray.100}` |
| `--color-bg-neutral-base-hover-default` | `{color.white}` | inherits |
| `--color-bg-neutral-base-hover-subtle` | `{color.gray.700}` | `{color.gray.100}` |
| `--color-bg-neutral-base-hover-strong` | `{color.gray.600}` | `{color.gray.200}` |
| `--color-bg-neutral-base-active-default` | `{color.white}` | inherits |
| `--color-bg-neutral-base-active-subtle` | `{color.gray.700}` | `{color.gray.100}` |
| `--color-bg-neutral-base-active-strong` | `{color.gray.600}` | `{color.gray.200}` |
| `--color-bg-neutral-base-selected-default` | `{color.gray.300}` | inherits |
| `--color-bg-neutral-base-selected-subtle` | `{color.gray.900}` | `{color.gray.50}` |
| `--color-bg-neutral-base-selected-strong` | `{color.gray.700}` | `{color.gray.100}` |
| `--color-bg-neutral-base-disabled-default` | `{color.gray.950}` | `{color.gray.50}` |
| `--color-bg-action-base-idle-default` | `{color.green.700}` | `{color.green.100}` |
| `--color-bg-action-base-idle-subtle` | `{color.green.950}` | `{color.green.50}` |
| `--color-bg-action-base-hover-default` | `{color.green.400}` | `{color.green.200}` |
| `--color-bg-action-base-hover-subtle` | `{color.green.700}` | `{color.green.100}` |
| `--color-bg-action-base-active-default` | `{color.green.950}` | `{color.green.300}` |
| `--color-bg-action-base-active-subtle` | `{color.green.400}` | `{color.green.200}` |
| `--color-bg-action-base-disabled-default` | `{color.gray.700}` | `{color.gray.100}` |
| `--color-bg-action-error-idle-default` | `{color.red.900}` | `{color.red.100}` |
| `--color-bg-action-error-hover-default` | `{color.red.600}` | `{color.red.200}` |
| `--color-bg-action-error-active-default` | `{color.red.950}` | `{color.red.300}` |
| `--color-bg-action-error-disabled-default` | `{color.gray.700}` | `{color.gray.100}` |
| `--color-bg-data-base-idle-1` | `{color.blue.500}` | inherits |
| `--color-bg-data-base-idle-2` | `{color.green.200}` | inherits |
| `--color-bg-data-base-idle-3` | `{color.red.500}` | inherits |
| `--color-bg-data-base-idle-4` | `{color.gray.300}` | inherits |
| `--color-bg-feedback-base-idle-default` | `{color.gray.700}` | `{color.gray.200}` |
| `--color-bg-feedback-base-idle-subtle` | `{color.gray.900}` | `{color.gray.100}` |
| `--color-bg-feedback-error-idle-default` | `{color.red.900}` | `{color.red.100}` |
| `--color-bg-feedback-error-idle-subtle` | `{color.red.950}` | `{color.red.50}` |
| `--color-bg-feedback-info-idle-default` | `{color.blue.900}` | `{color.blue.100}` |
| `--color-bg-feedback-info-idle-subtle` | `{color.blue.950}` | `{color.blue.50}` |
| `--color-bg-feedback-success-idle-default` | `{color.green.700}` | `{color.green.100}` |
| `--color-bg-feedback-success-idle-subtle` | `{color.green.950}` | `{color.green.50}` |
| `--color-bg-input-base-idle-default` | `{color.gray.900}` | `{color.white}` |
| `--color-bg-input-base-idle-subtle` | `{color.gray.950}` | `{color.gray.50}` |
| `--color-bg-input-base-idle-strong` | `{color.gray.700}` | `{color.gray.900}` |
| `--color-bg-input-base-hover-default` | `{color.gray.700}` | `{color.gray.50}` |
| `--color-bg-input-base-hover-subtle` | `{color.gray.900}` | `{color.gray.100}` |
| `--color-bg-input-base-disabled-default` | `{color.gray.950}` | `{color.gray.100}` |
| `--color-border-neutral-base-idle-strong` | `{color.gray.300}` | `{color.gray.300}` |
| `--color-border-neutral-base-idle-default` | `{color.gray.700}` | `{color.gray.200}` |
| `--color-border-neutral-base-idle-subtle` | `{color.gray.900}` | `{color.gray.100}` |
| `--color-border-neutral-base-hover-default` | `{color.gray.200}` | `{color.gray.300}` |
| `--color-border-neutral-base-hover-subtle` | `{color.gray.700}` | `{color.gray.200}` |
| `--color-border-neutral-base-hover-strong` | `{color.gray.50}` | `{color.gray.600}` |
| `--color-border-neutral-base-selected-default` | `{color.green.400}` | `{color.green.100}` |
| `--color-border-neutral-base-disabled-default` | `{color.gray.900}` | `{color.gray.100}` |
| `--color-border-action-base-idle-default` | `{color.green.400}` | `{color.green.500}` |
| `--color-border-action-base-hover-default` | `{color.green.100}` | `{color.green.600}` |
| `--color-border-action-base-active-default` | `{color.green.50}` | `{color.green.700}` |
| `--color-border-action-base-disabled-default` | `{color.gray.700}` | `{color.gray.200}` |
| `--color-border-action-error-idle-default` | `{color.red.600}` | `{color.red.500}` |
| `--color-border-action-error-hover-default` | `{color.red.300}` | `{color.red.600}` |
| `--color-border-action-error-active-default` | `{color.red.500}` | `{color.red.700}` |
| `--color-border-action-error-disabled-default` | `{color.gray.700}` | `{color.gray.200}` |
| `--color-border-action-success-idle-default` | `{color.green.400}` | `{color.green.100}` |
| `--color-border-action-success-hover-default` | `{color.green.100}` | `{color.green.200}` |
| `--color-border-action-success-active-default` | `{color.green.50}` | `{color.green.400}` |
| `--color-border-action-success-disabled-default` | `{color.gray.700}` | `{color.gray.200}` |
| `--color-border-data-base-idle-1` | `{color.blue.500}` | inherits |
| `--color-border-data-base-idle-2` | `{color.green.200}` | inherits |
| `--color-border-data-base-idle-3` | `{color.red.500}` | inherits |
| `--color-border-data-base-idle-4` | `{color.gray.300}` | inherits |
| `--color-border-feedback-base-idle-default` | `{color.gray.700}` | `{color.gray.200}` |
| `--color-border-feedback-base-idle-subtle` | `{color.gray.900}` | `{color.gray.100}` |
| `--color-border-feedback-error-idle-default` | `{color.red.600}` | `{color.red.300}` |
| `--color-border-feedback-error-idle-subtle` | `{color.red.900}` | `{color.red.50}` |
| `--color-border-feedback-info-idle-default` | `{color.blue.600}` | `{color.blue.300}` |
| `--color-border-feedback-info-idle-subtle` | `{color.blue.900}` | `{color.blue.50}` |
| `--color-border-feedback-success-idle-default` | `{color.green.400}` | `{color.green.100}` |
| `--color-border-feedback-success-idle-subtle` | `{color.green.700}` | `{color.green.50}` |
| `--color-border-input-base-idle-default` | `{color.gray.700}` | `{color.gray.200}` |
| `--color-border-input-base-hover-default` | `{color.gray.200}` | `{color.gray.300}` |
| `--color-border-input-base-focus-default` | `{color.gray.50}` | `{color.gray.300}` |
| `--color-border-input-base-disabled-default` | `{color.gray.900}` | `{color.gray.100}` |
| `--color-border-input-error-idle-default` | `{color.red.600}` | `{color.red.300}` |
| `--color-border-input-error-hover-default` | `{color.red.300}` | `{color.red.500}` |
| `--color-border-input-success-idle-default` | `{color.green.400}` | `{color.green.100}` |
| `--color-border-surface-canvas` | `{color.gray.900}` | `{color.gray.100}` |
| `--color-border-surface-raised` | `{color.gray.700}` | `{color.gray.200}` |
| `--color-icon-neutral-base-idle-strong` | `{color.gray.100}` | `{color.gray.600}` |
| `--color-icon-neutral-base-idle-default` | `{color.gray.300}` | `{color.gray.700}` |
| `--color-icon-neutral-base-idle-subtle` | `{color.gray.600}` | `{color.gray.300}` |
| `--color-icon-neutral-base-hover-strong` | `{color.gray.50}` | `{color.gray.900}` |
| `--color-icon-neutral-base-hover-default` | `{color.gray.100}` | `{color.gray.600}` |
| `--color-icon-neutral-base-hover-subtle` | `{color.gray.300}` | `{color.gray.700}` |
| `--color-icon-neutral-base-selected-strong` | `{color.gray.100}` | `{color.gray.600}` |
| `--color-icon-neutral-base-selected-default` | `{color.gray.300}` | `{color.gray.700}` |
| `--color-icon-neutral-base-selected-subtle` | `{color.gray.600}` | `{color.gray.300}` |
| `--color-icon-neutral-base-disabled-default` | `{color.gray.700}` | `{color.gray.200}` |
| `--color-icon-action-base-idle-default` | `{color.green.100}` | `{color.green.600}` |
| `--color-icon-action-base-idle-inverse` | `{color.gray.950}` | `{color.gray.50}` |
| `--color-icon-action-base-hover-default` | `{color.green.50}` | `{color.green.700}` |
| `--color-icon-action-base-hover-inverse` | `{color.gray.950}` | `{color.gray.50}` |
| `--color-icon-action-base-active-default` | `{color.green.50}` | `{color.green.800}` |
| `--color-icon-action-base-active-inverse` | `{color.gray.950}` | `{color.gray.100}` |
| `--color-icon-action-base-disabled-default` | `{color.gray.600}` | `{color.gray.300}` |
| `--color-icon-action-base-disabled-inverse` | `{color.gray.700}` | `{color.gray.200}` |
| `--color-icon-action-error-idle-default` | `{color.red.300}` | `{color.red.600}` |
| `--color-icon-action-error-hover-default` | `{color.red.300}` | `{color.red.600}` |
| `--color-icon-action-error-active-default` | `{color.red.300}` | `{color.red.600}` |
| `--color-icon-action-error-disabled-default` | `{color.gray.600}` | `{color.gray.300}` |
| `--color-icon-data-base-idle-1` | `{color.blue.300}` | `{color.blue.600}` |
| `--color-icon-data-base-idle-2` | `{color.green.100}` | `{color.green.400}` |
| `--color-icon-data-base-idle-3` | `{color.red.300}` | `{color.red.600}` |
| `--color-icon-data-base-idle-4` | `{color.gray.200}` | `{color.gray.700}` |
| `--color-icon-feedback-base-idle-default` | `{color.gray.100}` | `{color.gray.900}` |
| `--color-icon-feedback-base-idle-strong` | `{color.gray.50}` | `{color.gray.950}` |
| `--color-icon-feedback-error-idle-default` | `{color.red.300}` | `{color.red.600}` |
| `--color-icon-feedback-error-idle-strong` | `{color.red.100}` | `{color.red.600}` |
| `--color-icon-feedback-info-idle-default` | `{color.blue.300}` | `{color.blue.600}` |
| `--color-icon-feedback-info-idle-strong` | `{color.blue.100}` | `{color.blue.600}` |
| `--color-icon-feedback-success-idle-default` | `{color.green.100}` | `{color.green.600}` |
| `--color-icon-feedback-success-idle-strong` | `{color.green.50}` | `{color.green.400}` |
| `--color-icon-input-base-idle-default` | `{color.gray.100}` | `{color.gray.900}` |
| `--color-icon-input-base-idle-subtle` | `{color.gray.300}` | `{color.gray.600}` |
| `--color-icon-input-base-disabled-default` | `{color.gray.700}` | `{color.gray.200}` |
| `--color-icon-surface-default` | `{color.gray.300}` | `{color.gray.700}` |
| `--color-icon-surface-subtle` | `{color.gray.600}` | `{color.gray.300}` |
| `--color-icon-surface-strong` | `{color.gray.100}` | `{color.gray.900}` |
| `--color-text-neutral-base-idle-strong` | `{color.gray.50}` | `{color.gray.900}` |
| `--color-text-neutral-base-idle-default` | `{color.gray.300}` | `{color.gray.600}` |
| `--color-text-neutral-base-idle-subtle` | `{color.gray.600}` | `{color.gray.300}` |
| `--color-text-neutral-base-hover-strong` | `{color.gray.50}` | `{color.gray.950}` |
| `--color-text-neutral-base-hover-default` | `{color.gray.100}` | `{color.gray.300}` |
| `--color-text-neutral-base-hover-subtle` | `{color.gray.300}` | `{color.gray.600}` |
| `--color-text-neutral-base-selected-strong` | `{color.gray.50}` | `{color.gray.900}` |
| `--color-text-neutral-base-selected-default` | `{color.gray.300}` | `{color.gray.600}` |
| `--color-text-neutral-base-selected-subtle` | `{color.gray.600}` | `{color.gray.300}` |
| `--color-text-neutral-base-disabled-default` | `{color.gray.700}` | `{color.gray.200}` |
| `--color-text-surface-default` | `{color.gray.300}` | `{color.gray.600}` |
| `--color-text-surface-subtle` | `{color.gray.600}` | `{color.gray.300}` |
| `--color-text-surface-strong` | `{color.gray.50}` | `{color.gray.900}` |
| `--color-text-action-base-idle-default` | `{color.green.100}` | `{color.green.600}` |
| `--color-text-action-base-idle-inverse` | `{color.gray.950}` | `{color.gray.50}` |
| `--color-text-action-base-hover-default` | `{color.green.50}` | `{color.green.700}` |
| `--color-text-action-base-hover-inverse` | `{color.gray.950}` | `{color.gray.50}` |
| `--color-text-action-base-active-default` | `{color.green.50}` | `{color.green.800}` |
| `--color-text-action-base-active-inverse` | `{color.gray.950}` | `{color.gray.100}` |
| `--color-text-action-base-disabled-default` | `{color.gray.600}` | `{color.gray.300}` |
| `--color-text-action-base-disabled-inverse` | `{color.gray.700}` | `{color.gray.200}` |
| `--color-text-action-error-idle-default` | `{color.red.300}` | `{color.red.600}` |
| `--color-text-action-error-hover-default` | `{color.red.300}` | `{color.red.600}` |
| `--color-text-action-error-active-default` | `{color.red.300}` | `{color.red.600}` |
| `--color-text-action-error-disabled-default` | `{color.gray.600}` | `{color.gray.300}` |
| `--color-text-data-base-idle-1` | `{color.blue.300}` | `{color.blue.600}` |
| `--color-text-data-base-idle-2` | `{color.green.100}` | `{color.green.400}` |
| `--color-text-data-base-idle-3` | `{color.red.300}` | `{color.red.600}` |
| `--color-text-data-base-idle-4` | `{color.gray.200}` | `{color.gray.700}` |
| `--color-text-feedback-base-idle-default` | `{color.gray.100}` | `{color.gray.900}` |
| `--color-text-feedback-base-idle-strong` | `{color.gray.50}` | `{color.gray.950}` |
| `--color-text-feedback-error-idle-default` | `{color.red.300}` | `{color.red.600}` |
| `--color-text-feedback-error-idle-strong` | `{color.red.100}` | `{color.red.600}` |
| `--color-text-feedback-info-idle-default` | `{color.blue.300}` | `{color.blue.600}` |
| `--color-text-feedback-info-idle-strong` | `{color.blue.100}` | `{color.blue.600}` |
| `--color-text-feedback-success-idle-default` | `{color.green.100}` | `{color.green.600}` |
| `--color-text-feedback-success-idle-strong` | `{color.green.50}` | `{color.green.400}` |
| `--color-text-input-base-idle-default` | `{color.gray.50}` | `{color.gray.950}` |
| `--color-text-input-base-idle-subtle` | `{color.gray.600}` | `{color.gray.300}` |
| `--color-text-input-base-disabled-default` | `{color.gray.700}` | `{color.gray.200}` |
| `--color-outline` | `{color.gray.50}` | `{color.gray.300}` |
| `--color-illustration-backdrop` | `{color.gray.900}` | `{color.gray.50}` |
| `--color-illustration-fill-subtle` | `{color.gray.800}` | `{color.gray.50}` |
| `--color-illustration-fill` | `{color.gray.800}` | `{color.white}` |
| `--color-illustration-fill-strong` | `{color.gray.700}` | `{color.gray.100}` |
| `--color-illustration-highlight` | `{color.gray.50}` | `{color.gray.900}` |
| `--color-illustration-highlight-subtle` | `{color.gray.100}` | `{color.gray.700}` |
| `--color-illustration-line-subtle` | `{color.gray.700}` | `{color.gray.100}` |
| `--color-illustration-line` | `{color.gray.300}` | `{color.gray.300}` |
| `--color-illustration-line-strong` | `{color.gray.50}` | `{color.gray.700}` |
| `--color-illustration-text` | `{color.gray.50}` | `{color.gray.900}` |
| `--color-illustration-text-subtle` | `{color.gray.300}` | `{color.gray.600}` |
| `--color-illustration-text-accent` | `{color.green.200}` | `{color.green.600}` |

Descriptions live on each token in the JSON.

## Typography

| Token | Alias |
|---|---|
| `--text-face-display` | {font.family.font-1}, sans-serif |
| `--text-face-base` | {font.family.font-2}, sans-serif |
| `--text-face-mono` | {font.family.font-3}, monospace |
| `--text-size-xs` | 12px |
| `--text-size-sm` | 14px |
| `--text-size-md` | 16px |
| `--text-size-lg` | 20px |
| `--text-size-xl` | 24px |
| `--text-size-2xl` | 32px |
| `--text-size-3xl` | 40px |
| `--text-size-4xl` | 64px |
| `--text-size-5xl` | 72px |
| `--text-weight-light` | 300 |
| `--text-weight-normal` | 400 |
| `--text-weight-medium` | 500 |
| `--text-weight-semibold` | 600 |
| `--text-weight-bold` | 700 |
| `--text-weight-extrabold` | 800 |
| `--text-leading-xs` | 14px |
| `--text-leading-sm` | 18px |
| `--text-leading-md` | 21px |
| `--text-leading-lg` | 31px |
| `--text-leading-xl` | 30px |
| `--text-leading-2xl` | 44px |
| `--text-leading-3xl` | 76px |
| `--text-letterSpacing-xs` | -0.4px |
| `--text-letterSpacing-sm` | 0px |
| `--text-letterSpacing-md` | 0.4px |
| `--text-letterSpacing-lg` | 0.8px |

`--text-leading-xl` is 30px. Do not pair it with `--text-size-2xl` (32px). Titles use `--text-leading-2xl`.

Composites (`font` shorthand). Set letter-spacing beside them with the paired `--text-letterSpacing-*`.

| Token | Face | Size | Weight | Leading | Tracking |
|---|---|---|---|---|---|
| `--typo-heading-1` | display | 4xl / 64px | extrabold | 3xl | `--text-letterSpacing-xs` |
| `--typo-heading-2` | display | 3xl / 40px | bold | 2xl | `--text-letterSpacing-xs` |
| `--typo-heading-3` | display | 2xl / 32px | semibold | 2xl | `--text-letterSpacing-sm` |
| `--typo-heading-4` | display | xl / 24px | semibold | lg | `--text-letterSpacing-sm` |
| `--typo-body` | base | md / 16px | normal | md | `--text-letterSpacing-sm` |
| `--typo-body-small` | base | sm / 14px | normal | sm | `--text-letterSpacing-sm` |
| `--typo-label` | base | sm / 14px | normal | sm | `--text-letterSpacing-md` |
| `--typo-caption` | base | xs / 12px | normal | xs | `--text-letterSpacing-sm` |
| `--typo-overline` | mono | md / 16px | light | md | `--text-letterSpacing-lg` |
| `--typo-code` | mono | sm / 14px | normal | sm | `--text-letterSpacing-md` |

## Spacing

`--spacing-2xs` 4px, `xs` 8px, `sm` 16px, `md` 24px, `lg` 32px, `xl` 64px, `2xl` 128px, `3xl` 256px, `4xl` 320px, `5xl` 400px.

## Radius

`--radius-none` 0, `sm` 4px, `md` 8px, `lg` 16px, `xl` 32px, `2xl` 64px, `rounded` 400px.

## Blur

`--blur-none` 0, `sm` 8px, `md` 16px, `lg` 24px, `xl` 40px, `2xl` 64px.

## Border width

`--border-width-sm` 1px, `md` 2px, `lg` 3px, `xl` 4px.

`--border-default` is 1px solid `--color-border-neutral-base-idle-default`. `--border-strong` uses the strong neutral border, still 1px.

## Shadow

`--shadow-xs` through `--shadow-xl` keep the previous elevation. `--shadow-focus` is a 1px ring in `--color-outline`.

## Motion

| Token | Value |
|---|---|
| `--motion-speed-instant` | 0s |
| `--motion-speed-fast` | 0.1s |
| `--motion-speed-exit` | 0.15s |
| `--motion-speed-normal` | 0.2s |
| `--motion-speed-enter` | 0.3s |
| `--motion-speed-slow` | 0.4s |
| `--motion-speed-emphasis` | 0.6s |
| `--motion-delay-none` | 0s |
| `--motion-delay-short` | 0.05s |
| `--motion-delay-medium` | 0.1s |
| `--motion-delay-long` | 0.15s |
| `--motion-easing-linear` | cubic-bezier(0, 0.0009, 1, 1) |
| `--motion-easing-out` | cubic-bezier(0.2, 0, 0, 1) |
| `--motion-easing-in` | cubic-bezier(0.4, 0, 1, 1) |
| `--motion-easing-in-out` | cubic-bezier(0, 0, 0.2, 1) |
| `--transition-fast` | fast + easing-out |
| `--transition-normal` | normal + easing-out |
| `--transition-slow` | slow + easing-in-out |

## Gradient

`--gradient-primary` green 300 → 700. `--gradient-secondary` gray 100 → 300. `--gradient-tertiary` gray 800 → 700.
