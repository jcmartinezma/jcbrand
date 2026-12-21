# jcbrand

**0.3.3**

Design system for the brand of José Carlos Martínez, [jcmartinez.net](https://jcmartinez.net). It includes **tokens** (a single CSS file generated from JSON with [Style Dictionary](https://styledictionary.com)), **fonts** (Rethink Sans and IBM Plex Mono) and a **Storybook** as a visual reference.

## Install

```bash
npm install github:jcmartinezma/jcbrand#semver:^0.3.0
```

## Use

```js
import '@jcmartinezma/jcbrand/fonts.css';
import '@jcmartinezma/jcbrand/styles/css/tokens.css';
import { Button } from '@jcmartinezma/jcbrand/components/Button';
import brand from '@jcmartinezma/jcbrand/icons/icon-brand.svg';
```

```css
.card {
  background: var(--color-bg-surface-canvas);
  color: var(--color-text-neutral-base-idle-strong);
}
```

Fonts are imported separately.

The theme is **dark** by default. For the light theme:

```html
<html data-theme="light">
```

Recipes for Tailwind, Next.js and Astro: [`reference/guide.md`](reference/guide.md).

## Update

```bash
npm update @jcmartinezma/jcbrand
```

To move to another minor or major version, change the range in the install command. Check the [CHANGELOG](CHANGELOG.md) in case a token was renamed.

## Agent docs

- Maintaining **this** repo: [`AGENTS.md`](AGENTS.md)
- Applying the brand in **other** projects: [`jcbrand-skill/SKILL.md`](jcbrand-skill/SKILL.md)

## Development

Requires Node 22 or higher.

```bash
npm install
npm run build:tokens   # Style Dictionary: generates styles/css/tokens.css from tokens/
npm run storybook      # opens Storybook at http://localhost:6006
```

- The JSON files in `tokens/` are the source of truth. Style Dictionary (configured in `sd.config.mjs`) turns them into the styles in `styles/`. Don't edit `styles/` by hand: commit it together with the token that changed.

## License

Mixed license: structure and code under MIT, brand values reserved, and fonts under SIL OFL 1.1. Full details in [LICENSE](LICENSE).
