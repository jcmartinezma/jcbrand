// Style Dictionary v5 config.
// Light semantic colors share paths with the dark file (color.bg.primary, …).
// A parser nests that file under `theme-light` so the merge does not drop :root.
// One published CSS file: styles/css/tokens.css (core color and opacity → semantic → composite, then light).
import { formatJcbrand } from './scripts/format-css.mjs';

function liftGroupTokens(node, path) {
  if (!node || typeof node !== 'object' || Array.isArray(node)) return;
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith('$') || !value || typeof value !== 'object' || Array.isArray(value)) continue;
    liftGroupTokens(value, [...path, key]);
    const childKeys = Object.keys(value).filter((child) => !child.startsWith('$'));
    if ('$value' in value && childKeys.length) {
      const token = {};
      for (const field of ['$value', '$type', '$description', '$extensions']) {
        if (field in value) token[field] = value[field];
        delete value[field];
      }
      token.$extensions = {
        ...(token.$extensions ?? {}),
        'com.jcbrand': {
          ...(token.$extensions?.['com.jcbrand'] ?? {}),
          cssVar: `--${path.concat(key).join('-')}`,
        },
      };
      value.$self = token;
    }
  }
}

export default {
  source: ['tokens/core/*.json', 'tokens/semantic/*.json', 'tokens/composite/*.json', 'tokens/theme/light/*.json'],
  usesDtcg: true,
  expand: false,
  parsers: ['jcbrand/prepare'],
  hooks: {
    parsers: {
      'jcbrand/prepare': {
        pattern: /\.json$/,
        parser: ({ contents, filePath }) => {
          const json = JSON.parse(contents);
          delete json.$schema;
          delete json.$description;
          delete json.$extensions;
          // Style Dictionary stops at $value. Lift a role that is also a group
          // so color.bg.brand and color.bg.brand.hover both become tokens.
          liftGroupTokens(json, []);
          if (String(filePath).replaceAll('\\', '/').includes('/theme/light/')) {
            return { 'theme-light': json };
          }
          return json;
        },
      },
    },
    transforms: {
      'name/jcbrand-path': {
        type: 'name',
        transform: (token) => token.path.join('-'),
      },
    },
    formats: {
      'jcbrand/css': formatJcbrand,
    },
  },
  platforms: {
    css: {
      expand: false,
      transforms: ['name/jcbrand-path'],
      buildPath: 'styles/css/',
      options: {
        fileHeader: () => [
          'No edites este archivo a mano.',
          'Lo genera Style Dictionary (`npm run build:tokens`) desde tokens/.',
          'El nombre sale de la ruta (color.bg.canvas -> --color-bg-canvas).',
        ],
      },
      files: [
        {
          destination: 'tokens.css',
          format: 'jcbrand/css',
          options: { bundle: true },
        },
      ],
    },
  },
};
