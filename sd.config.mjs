// Style Dictionary v5 config.
// Light semantic colors share paths with the dark file (color.bg.primary, …).
// A parser nests that file under `theme-light` so the merge does not drop :root.
// One published CSS file: styles/css/tokens.css (core → semantic → composite, then light).
import { formatJcbrand } from './scripts/format-css.mjs';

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
          'El nombre sale de la ruta (color.bg.surface.canvas -> --color-bg-surface-canvas).',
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
