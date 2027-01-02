# Semantic tokens

> Token names and structure are MIT. The values belong to JC's brand. See [LICENSE](../LICENSE).

Source of truth: `tokens/`, synced from the JCBrand Figma file. Dark color is `:root` (`tokens/semantic/color.semantic.json`). Light only overrides what is in `tokens/theme/light/color.semantic.json`.

**Core** holds color and opacity. **Semantic** holds roles. Color roles alias core. The other semantic tokens carry their own values. **Composite** tokens combine several properties. Components use semantic and composite names.

CSS name = path joined with `-` and prefixed with `--`. `text.letterSpacing.xs` → `--text-letterSpacing-xs`. `color.bg.canvas` → `--color-bg-canvas`.

The brand ramp is yellow. Green, red and blue stay as supporting ramps. There is no orange token name: Figma names that ramp `color/yellow`.

Descriptions live on each token in the JSON.

## Color

| Token | Dark | Light | Description |
|---|---|---|---|
| `--color-bg-brand` | `{color.yellow.300}` | inherits | Brand fill |
| `--color-bg-brand-active` | `{color.yellow.300}` | inherits | Brand fill while pressed |
| `--color-bg-brand-disabled` | `{color.gray.600}` | `{color.gray.100}` | Brand fill when disabled |
| `--color-bg-brand-hover` | `{color.yellow.200}` | inherits | Brand fill on hover |
| `--color-bg-canvas` | `{color.gray.950}` | `{color.gray.50}` | Page background |
| `--color-bg-danger` | `{color.red.400}` | inherits | Danger fill |
| `--color-bg-danger-active` | `{color.red.400}` | inherits | Danger fill while pressed |
| `--color-bg-danger-disabled` | `{color.gray.600}` | `{color.gray.100}` | Danger fill when disabled |
| `--color-bg-danger-hover` | `{color.red.300}` | inherits | Danger fill on hover |
| `--color-bg-data-1` | `{color.blue.500}` | inherits | Data series 1 |
| `--color-bg-data-2` | `{color.green.200}` | inherits | Data series 2 |
| `--color-bg-data-3` | `{color.red.500}` | inherits | Data series 3 |
| `--color-bg-data-4` | `{color.gray.300}` | inherits | Data series 4 |
| `--color-bg-error` | `{color.red.300}` | `{color.red.100}` | Error surface |
| `--color-bg-highlight` | `color-mix(in srgb, {color.gray.800} {opacity.90}, transparent)` | `color-mix(in srgb, {color.gray.50} {opacity.50}, transparent)` | Highlight wash |
| `--color-bg-info` | `{color.blue.900}` | `{color.blue.100}` | Info surface |
| `--color-bg-inverse` | `{color.gray.50}` | `{color.gray.950}` | Inverse fill |
| `--color-bg-inverse-active` | `{color.gray.50}` | `{color.gray.950}` | Inverse fill while pressed |
| `--color-bg-inverse-disabled` | `{color.gray.600}` | `{color.gray.100}` | Inverse fill when disabled |
| `--color-bg-inverse-hover` | `{color.white}` | `{color.gray.700}` | Inverse fill on hover |
| `--color-bg-overlay` | `color-mix(in srgb, {color.gray.950} {opacity.80}, transparent)` | `color-mix(in srgb, {color.gray.200} {opacity.80}, transparent)` | Modal scrim |
| `--color-bg-raised` | `{color.gray.900}` | `{color.white}` | Raised panels, dialogs and cards |
| `--color-bg-success` | `{color.green.700}` | `{color.green.100}` | Success surface |
| `--color-bg-sunken` | `color-mix(in srgb, {color.gray.950} {opacity.40}, transparent)` | `color-mix(in srgb, {color.gray.100} {opacity.50}, transparent)` | Sunken field and inset surface |
| `--color-border-active` | `{color.gray.50}` | `{color.gray.400}` | Border while pressed or focused |
| `--color-border-brand` | `{color.yellow.300}` | inherits | Brand border |
| `--color-border-danger` | `{color.red.600}` | `{color.red.500}` | Danger border |
| `--color-border-data-1` | `{color.blue.500}` | inherits | Data series 1 border |
| `--color-border-data-2` | `{color.green.200}` | inherits | Data series 2 border |
| `--color-border-data-3` | `{color.red.500}` | inherits | Data series 3 border |
| `--color-border-data-4` | `{color.gray.300}` | inherits | Data series 4 border |
| `--color-border-disabled` | `{color.gray.700}` | `{color.gray.100}` | Border when disabled |
| `--color-border-error` | `{color.red.200}` | `{color.red.500}` | Error border |
| `--color-border-hover` | `{color.gray.200}` | `{color.gray.600}` | Border on hover |
| `--color-border-info` | `{color.blue.600}` | `{color.blue.300}` | Info border |
| `--color-border-primary` | `{color.gray.600}` | `{color.gray.300}` | Default border |
| `--color-border-secondary` | `{color.gray.700}` | `{color.gray.200}` | Secondary border |
| `--color-border-success` | `{color.green.400}` | `{color.green.100}` | Success border |
| `--color-border-tertiary` | `{color.gray.800}` | `{color.gray.100}` | Quiet divider |
| `--color-icon-brand` | `{color.yellow.300}` | inherits | Brand icon |
| `--color-icon-data-1` | `{color.blue.300}` | `{color.blue.600}` | Data series 1 icon |
| `--color-icon-data-2` | `{color.green.100}` | `{color.green.400}` | Data series 2 icon |
| `--color-icon-data-3` | `{color.red.300}` | `{color.red.600}` | Data series 3 icon |
| `--color-icon-data-4` | `{color.gray.200}` | `{color.gray.700}` | Data series 4 icon |
| `--color-icon-disabled` | `{color.gray.600}` | `{color.gray.200}` | Disabled icon |
| `--color-icon-inverse` | `{color.gray.950}` | `{color.gray.50}` | Icon on an inverse surface |
| `--color-icon-on-brand` | `{color.gray.950}` | inherits | Icon on a brand fill |
| `--color-icon-on-brand-active` | `{color.gray.950}` | inherits | Icon on a brand fill while pressed |
| `--color-icon-on-brand-disabled` | `{color.gray.900}` | `{color.gray.400}` | Icon on a brand fill when disabled |
| `--color-icon-on-brand-hover` | `{color.gray.950}` | inherits | Icon on a brand fill on hover |
| `--color-icon-on-danger` | `{color.white}` | inherits | Icon on a danger fill |
| `--color-icon-on-danger-active` | `{color.white}` | inherits | Icon on a danger fill while pressed |
| `--color-icon-on-danger-disabled` | `{color.gray.900}` | `{color.gray.500}` | Icon on a danger fill when disabled |
| `--color-icon-on-danger-hover` | `{color.white}` | inherits | Icon on a danger fill on hover |
| `--color-icon-on-error` | `{color.red.200}` | `{color.red.100}` | Icon on an error surface |
| `--color-icon-on-info` | `{color.blue.200}` | inherits | Icon on an info surface |
| `--color-icon-on-inverse` | `{color.gray.950}` | `{color.white}` | Icon on an inverse fill |
| `--color-icon-on-inverse-active` | `{color.gray.950}` | `{color.white}` | Icon on an inverse fill while pressed |
| `--color-icon-on-inverse-disabled` | `{color.gray.900}` | `{color.white}` | Icon on an inverse fill when disabled |
| `--color-icon-on-inverse-hover` | `{color.gray.950}` | `{color.white}` | Icon on an inverse fill on hover |
| `--color-icon-on-success` | `{color.green.200}` | inherits | Icon on a success surface |
| `--color-icon-on-warning` | `{color.yellow.200}` | inherits | Icon on a warning surface |
| `--color-icon-primary` | `{color.gray.50}` | `{color.gray.900}` | Primary icon |
| `--color-icon-secondary` | `{color.gray.300}` | inherits | Secondary icon |
| `--color-icon-tertiary` | `{color.gray.600}` | `{color.gray.100}` | Tertiary icon |
| `--color-illustration-backdrop` | `{color.gray.900}` | `{color.gray.50}` | Illustration backdrop |
| `--color-illustration-fill` | `{color.gray.500}` | `{color.gray.200}` | Illustration fill |
| `--color-illustration-fill-brand` | `{color.yellow.300}` | inherits | Brand illustration fill |
| `--color-illustration-fill-strong` | `{color.gray.50}` | `{color.gray.600}` | Strong illustration fill |
| `--color-illustration-fill-subtle` | `{color.gray.700}` | `{color.gray.300}` | Subtle illustration fill |
| `--color-illustration-line` | `{color.gray.300}` | inherits | Illustration line |
| `--color-illustration-line-brand` | `{color.yellow.300}` | inherits | Brand illustration line |
| `--color-illustration-line-strong` | `{color.gray.50}` | `{color.gray.700}` | Strong illustration line |
| `--color-illustration-line-subtle` | `{color.gray.700}` | `{color.gray.300}` | Subtle illustration line |
| `--color-illustration-text` | `{color.gray.50}` | `{color.gray.900}` | Illustration text |
| `--color-illustration-text-brand` | `{color.yellow.300}` | inherits | Brand illustration text |
| `--color-illustration-text-strong` | `{color.gray.100}` | `{color.yellow.300}` | Strong illustration text |
| `--color-illustration-text-subtle` | `{color.gray.300}` | `{color.gray.600}` | Subtle illustration text |
| `--color-outline` | `{color.gray.600}` | `{color.gray.100}` | Focus outline |
| `--color-outline-detail` | `{color.gray.50}` | `{color.gray.950}` | High-contrast outline detail |
| `--color-shadow-lg` | `color-mix(in srgb, {color.black} {opacity.20}, transparent)` | inherits | Shadow color for the lg elevation |
| `--color-shadow-md` | `color-mix(in srgb, {color.black} {opacity.20}, transparent)` | inherits | Shadow color for the md elevation |
| `--color-shadow-sm` | `color-mix(in srgb, {color.black} {opacity.10}, transparent)` | inherits | Shadow color for the sm elevation |
| `--color-shadow-xl` | `color-mix(in srgb, {color.black} {opacity.30}, transparent)` | inherits | Shadow color for the xl elevation |
| `--color-shadow-xs` | `color-mix(in srgb, {color.black} {opacity.10}, transparent)` | inherits | Shadow color for the xs elevation |
| `--color-text-brand` | `{color.yellow.300}` | inherits | Brand text |
| `--color-text-data-1` | `{color.blue.300}` | `{color.blue.600}` | Data series 1 text |
| `--color-text-data-2` | `{color.green.100}` | `{color.green.400}` | Data series 2 text |
| `--color-text-data-3` | `{color.red.300}` | `{color.red.600}` | Data series 3 text |
| `--color-text-data-4` | `{color.gray.200}` | `{color.gray.700}` | Data series 4 text |
| `--color-text-disabled` | `{color.gray.600}` | `{color.gray.200}` | Disabled text |
| `--color-text-error` | `{color.red.300}` | `{color.red.600}` | Error text |
| `--color-text-info` | `{color.blue.300}` | `{color.blue.600}` | Info text |
| `--color-text-inverse` | `{color.gray.900}` | `{color.white}` | Text on an inverse surface |
| `--color-text-on-brand` | `{color.gray.950}` | inherits | Text on a brand fill |
| `--color-text-on-brand-active` | `{color.gray.950}` | inherits | Text on a brand fill while pressed |
| `--color-text-on-brand-disabled` | `{color.gray.900}` | `{color.gray.400}` | Text on a brand fill when disabled |
| `--color-text-on-brand-hover` | `{color.gray.950}` | inherits | Text on a brand fill on hover |
| `--color-text-on-danger` | `{color.white}` | inherits | Text on a danger fill |
| `--color-text-on-danger-active` | `{color.white}` | inherits | Text on a danger fill while pressed |
| `--color-text-on-danger-disabled` | `{color.gray.900}` | `{color.gray.500}` | Text on a danger fill when disabled |
| `--color-text-on-danger-hover` | `{color.white}` | inherits | Text on a danger fill on hover |
| `--color-text-on-inverse` | `{color.gray.950}` | `{color.white}` | Text on an inverse fill |
| `--color-text-on-inverse-active` | `{color.gray.950}` | `{color.white}` | Text on an inverse fill while pressed |
| `--color-text-on-inverse-disabled` | `{color.gray.900}` | `{color.white}` | Text on an inverse fill when disabled |
| `--color-text-on-inverse-hover` | `{color.gray.950}` | `{color.white}` | Text on an inverse fill on hover |
| `--color-text-placeholder` | `{color.gray.500}` | `{color.gray.200}` | Placeholder text |
| `--color-text-primary` | `{color.white}` | `{color.gray.950}` | Primary text |
| `--color-text-secondary` | `{color.gray.300}` | `{color.gray.600}` | Secondary text |
| `--color-text-success` | `{color.green.100}` | `{color.green.600}` | Success text |
| `--color-text-tertiary` | `{color.gray.400}` | `{color.gray.300}` | Tertiary text |

## Core color

| Token | Value | Description |
|---|---|---|
| `--color-black` | `#000000` | Black |
| `--color-blue-100` | `#61B2F4` | Step 100 |
| `--color-blue-200` | `#2D9FF0` | Step 200 |
| `--color-blue-300` | `#008CDD` | Step 300 |
| `--color-blue-400` | `#007AC1` | Step 400 |
| `--color-blue-50` | `#8CC4F4` | Step 50 |
| `--color-blue-500` | `#0068A5` | Step 500 |
| `--color-blue-600` | `#00578B` | Step 600 |
| `--color-blue-700` | `#004671` | Step 700 |
| `--color-blue-800` | `#003659` | Step 800 |
| `--color-blue-900` | `#002641` | Step 900 |
| `--color-blue-950` | `#00182B` | Step 950 |
| `--color-gray-100` | `#C4C4C4` | Step 100 |
| `--color-gray-200` | `#A7A7A7` | Step 200 |
| `--color-gray-300` | `#939393` | Step 300 |
| `--color-gray-400` | `#7F7F7F` | Step 400 |
| `--color-gray-50` | `#F2F2F2` | Step 50 |
| `--color-gray-500` | `#6C6C6C` | Step 500 |
| `--color-gray-600` | `#4A4A4A` | Step 600 |
| `--color-gray-700` | `#363636` | Step 700 |
| `--color-gray-800` | `#262626` | Step 800 |
| `--color-gray-900` | `#1F1F1F` | Step 900 |
| `--color-gray-950` | `#161616` | Step 950 |
| `--color-green-100` | `#B3C767` | Step 100 |
| `--color-green-200` | `#9DB42E` | Step 200 |
| `--color-green-300` | `#899F00` | Step 300 |
| `--color-green-400` | `#778A00` | Step 400 |
| `--color-green-50` | `#CADA96` | Step 50 |
| `--color-green-500` | `#657500` | Step 500 |
| `--color-green-600` | `#536100` | Step 600 |
| `--color-green-700` | `#424E00` | Step 700 |
| `--color-green-800` | `#323B00` | Step 800 |
| `--color-green-900` | `#222900` | Step 900 |
| `--color-green-950` | `#141900` | Step 950 |
| `--color-red-100` | `#EF8A87` | Step 100 |
| `--color-red-200` | `#E86C6C` | Step 200 |
| `--color-red-300` | `#DD4E53` | Step 300 |
| `--color-red-400` | `#CE2E3C` | Step 400 |
| `--color-red-50` | `#F2A7A4` | Step 50 |
| `--color-red-500` | `#BA0329` | Step 500 |
| `--color-red-600` | `#9D0020` | Step 600 |
| `--color-red-700` | `#810019` | Step 700 |
| `--color-red-800` | `#650011` | Step 800 |
| `--color-red-900` | `#4B000A` | Step 900 |
| `--color-red-950` | `#320005` | Step 950 |
| `--color-white` | `#FFFFFF` | White |
| `--color-yellow-100` | `#FFD6A3` | OKLCH 0.900 0.080 72.9 |
| `--color-yellow-200` | `#FFC16D` | OKLCH 0.850 0.124 72.9 |
| `--color-yellow-300` | `#FDAA1A` | OKLCH 0.800 0.166 72.9 |
| `--color-yellow-400` | `#D58D00` | OKLCH 0.700 0.149 72.9 |
| `--color-yellow-50` | `#FFE9CE` | OKLCH 0.945 0.043 72.9 |
| `--color-yellow-500` | `#AE7200` | OKLCH 0.600 0.128 72.9 |
| `--color-yellow-600` | `#875800` | OKLCH 0.500 0.107 72.9 |
| `--color-yellow-700` | `#633F00` | OKLCH 0.400 0.085 72.9 |
| `--color-yellow-800` | `#412800` | OKLCH 0.300 0.064 72.9 |
| `--color-yellow-900` | `#281600` | OKLCH 0.220 0.047 72.9 |
| `--color-yellow-950` | `#160A00` | OKLCH 0.160 0.034 72.9 |

## Opacity

| Token | Value | Description |
|---|---|---|
| `--opacity-0` | 0% | Fully transparent |
| `--opacity-10` | 10% | 10% opacity |
| `--opacity-20` | 20% | 20% opacity |
| `--opacity-30` | 30% | 30% opacity |
| `--opacity-40` | 40% | 40% opacity |
| `--opacity-50` | 50% | 50% opacity |
| `--opacity-60` | 60% | 60% opacity |
| `--opacity-70` | 70% | 70% opacity |
| `--opacity-80` | 80% | 80% opacity |
| `--opacity-90` | 90% | 90% opacity |

## Typography

| Token | Value | Description |
|---|---|---|
| `--text-face-base` | `Rethink Sans` | UI and body |
| `--text-face-display` | `Rethink Sans` | Headings and display |
| `--text-face-mono` | `IBM Plex Mono` | Code, eyebrows and meta |
| `--text-leading-2xl` | `44px` | With size 2xl and 3xl |
| `--text-leading-3xl` | `76px` | With size 4xl |
| `--text-leading-lg` | `30px` | 30px line height |
| `--text-leading-md` | `21px` | With size md |
| `--text-leading-sm` | `18px` | With size sm |
| `--text-leading-xl` | `31px` | With size xl |
| `--text-leading-xs` | `14px` | With size xs |
| `--text-letterSpacing-lg` | `0.8px` | Wider |
| `--text-letterSpacing-md` | `0.4px` | Wide |
| `--text-letterSpacing-sm` | `0px` | Normal |
| `--text-letterSpacing-xs` | `-0.4px` | Tight |
| `--text-size-2xl` | `32px` | Section title |
| `--text-size-3xl` | `40px` | Title |
| `--text-size-4xl` | `64px` | Display |
| `--text-size-5xl` | `72px` | Large display |
| `--text-size-lg` | `20px` | Large body |
| `--text-size-md` | `16px` | Body |
| `--text-size-sm` | `14px` | Controls and supporting text |
| `--text-size-xl` | `24px` | Minor heading |
| `--text-size-xs` | `12px` | Captions |
| `--text-weight-bold` | `700` | 700 |
| `--text-weight-extrabold` | `800` | 800. Rethink Sans only |
| `--text-weight-light` | `300` | 300. Mono only |
| `--text-weight-medium` | `500` | 500 |
| `--text-weight-normal` | `400` | 400 |
| `--text-weight-semibold` | `600` | 600 |

Composites (`font` shorthand). Set letter-spacing beside them with the paired `--text-letterSpacing-*`.

| Token | Face | Size | Weight | Leading | Tracking |
|---|---|---|---|---|---|
| `--typo-body` | `{text.face.base}` | `{text.size.md}` | `{text.weight.normal}` | `{text.leading.md}` | `{text.letterSpacing.sm}` |
| `--typo-body-small` | `{text.face.base}` | `{text.size.sm}` | `{text.weight.normal}` | `{text.leading.sm}` | `{text.letterSpacing.sm}` |
| `--typo-caption` | `{text.face.base}` | `{text.size.xs}` | `{text.weight.normal}` | `{text.leading.xs}` | `{text.letterSpacing.sm}` |
| `--typo-code` | `{text.face.mono}` | `{text.size.sm}` | `{text.weight.normal}` | `{text.leading.sm}` | `{text.letterSpacing.md}` |
| `--typo-heading-1` | `{text.face.display}` | `{text.size.4xl}` | `{text.weight.extrabold}` | `{text.leading.3xl}` | `{text.letterSpacing.xs}` |
| `--typo-heading-2` | `{text.face.display}` | `{text.size.3xl}` | `{text.weight.bold}` | `{text.leading.2xl}` | `{text.letterSpacing.xs}` |
| `--typo-heading-3` | `{text.face.display}` | `{text.size.2xl}` | `{text.weight.semibold}` | `{text.leading.2xl}` | `{text.letterSpacing.sm}` |
| `--typo-heading-4` | `{text.face.display}` | `{text.size.xl}` | `{text.weight.semibold}` | `{text.leading.xl}` | `{text.letterSpacing.sm}` |
| `--typo-label` | `{text.face.base}` | `{text.size.sm}` | `{text.weight.medium}` | `{text.leading.sm}` | `{text.letterSpacing.md}` |
| `--typo-overline` | `{text.face.mono}` | `{text.size.sm}` | `{text.weight.light}` | `{text.leading.md}` | `{text.letterSpacing.lg}` |

`--text-leading-lg` is 30px and `--text-leading-xl` is 31px. Heading 4 uses `--text-leading-xl`.

## Spacing

| Token | Value | Description |
|---|---|---|
| `--spacing-10xl` | `125px` | 125px |
| `--spacing-11xl` | `150px` | 150px |
| `--spacing-2xl` | `32px` | 32px |
| `--spacing-2xs` | `4px` | 4px |
| `--spacing-3xl` | `40px` | 40px |
| `--spacing-4xl` | `48px` | 48px |
| `--spacing-5xl` | `56px` | 56px |
| `--spacing-6xl` | `64px` | 64px |
| `--spacing-7xl` | `88px` | 88px |
| `--spacing-8xl` | `96px` | 96px |
| `--spacing-9xl` | `114px` | 114px |
| `--spacing-lg` | `20px` | 20px |
| `--spacing-md` | `16px` | 16px |
| `--spacing-sm` | `12px` | 12px |
| `--spacing-xl` | `24px` | 24px |
| `--spacing-xs` | `8px` | 8px |

## Radius

| Token | Value | Description |
|---|---|---|
| `--radius-2xl` | `64px` | Extra large surfaces |
| `--radius-lg` | `16px` | Cards |
| `--radius-md` | `10px` | Default controls |
| `--radius-none` | `0px` | Sharp corners |
| `--radius-rounded` | `400px` | Pills |
| `--radius-sm` | `6px` | Compact controls |
| `--radius-xl` | `32px` | Large surfaces |

## Blur

| Token | Value | Description |
|---|---|---|
| `--blur-2xl` | `64px` | 64px |
| `--blur-lg` | `24px` | 24px |
| `--blur-md` | `16px` | Default backdrop |
| `--blur-none` | `0px` | No blur |
| `--blur-sm` | `8px` | 8px |
| `--blur-xl` | `40px` | 40px |

## Border width

| Token | Value | Description |
|---|---|---|
| `--border-width-lg` | `3px` | 3px |
| `--border-width-md` | `2px` | 2px |
| `--border-width-sm` | `1px` | Hairline |
| `--border-width-xl` | `4px` | 4px |

`--border-default` is 1px solid `--color-border-primary`. `--border-strong` is 1px solid `--color-border-active`.

## Shadow parts

| Token | Value | Description |
|---|---|---|
| `--shadow-blur-100` | `2px` | 2px |
| `--shadow-blur-200` | `4px` | 4px |
| `--shadow-blur-300` | `8px` | 8px |
| `--shadow-blur-400` | `12px` | 12px |
| `--shadow-blur-500` | `16px` | 16px |
| `--shadow-blur-600` | `24px` | 24px |
| `--shadow-blur-700` | `48px` | 48px |
| `--shadow-opacity-100` | `0.12` | 12% |
| `--shadow-opacity-200` | `0.14` | 14% |
| `--shadow-opacity-300` | `0.16` | 16% |
| `--shadow-opacity-400` | `0.18` | 18% |
| `--shadow-opacity-500` | `0.2` | 20% |
| `--shadow-opacity-600` | `0.22` | 22% |
| `--shadow-spread-0` | `0px` | No spread |
| `--shadow-spread-100` | `1px` | 1px |
| `--shadow-y-100` | `1px` | 1px |
| `--shadow-y-200` | `2px` | 2px |
| `--shadow-y-300` | `4px` | 4px |
| `--shadow-y-400` | `6px` | 6px |
| `--shadow-y-500` | `8px` | 8px |
| `--shadow-y-600` | `12px` | 12px |
| `--shadow-y-700` | `24px` | 24px |

`--shadow-xs` through `--shadow-xl` follow the Figma effect styles: one drop shadow, color from `--color-shadow-*`. `--shadow-focus` is a 1px ring in `--color-outline`.

## Motion

| Token | Value | Description |
|---|---|---|
| `--motion-delay-long` | `0.15s` | Deferred |
| `--motion-delay-medium` | `0.1s` | Short wait |
| `--motion-delay-none` | `0s` | No delay |
| `--motion-delay-short` | `0.05s` | Stagger |
| `--motion-easing-in` | `0.4, 0, 1, 1` | Exits |
| `--motion-easing-in-out` | `0, 0, 0.2, 1` | Entrances |
| `--motion-easing-linear` | `0, 0.0009, 1, 1` | Linear |
| `--motion-easing-out` | `0.2, 0, 0, 1` | Hover and standard UI |
| `--motion-speed-emphasis` | `0.6s` | Emphasis |
| `--motion-speed-enter` | `0.3s` | Entrances |
| `--motion-speed-exit` | `0.15s` | Exits |
| `--motion-speed-fast` | `0.1s` | Hover and micro |
| `--motion-speed-instant` | `0s` | No duration |
| `--motion-speed-normal` | `0.2s` | Standard UI |
| `--motion-speed-slow` | `0.4s` | Larger moves |

## Transition

| Token | Value | Description |
|---|---|---|
| `--transition-fast` | `{"duration":"{motion.speed.fast}","delay":"{motion.delay.none}","timingFunction":"{motion.easing.out}"}` | Hover and micro interactions |
| `--transition-normal` | `{"duration":"{motion.speed.normal}","delay":"{motion.delay.none}","timingFunction":"{motion.easing.out}"}` | Standard UI |
| `--transition-slow` | `{"duration":"{motion.speed.slow}","delay":"{motion.delay.none}","timingFunction":"{motion.easing.in-out}"}` | Larger moves |

## Gradient

| Token | Value | Description |
|---|---|---|
| `--gradient-primary` | `{"color":"{color.green.50}","position":0}, {"color":"{color.green.700}","position":1}` | Accent wash |
| `--gradient-secondary` | `{"color":"{color.gray.50}","position":0}, {"color":"{color.gray.200}","position":1}` | Neutral wash |
| `--gradient-tertiary` | `{"color":"{color.gray.950}","position":0}, {"color":"{color.gray.900}","position":1}` | Dark wash |
