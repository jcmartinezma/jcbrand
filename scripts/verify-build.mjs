// Compares styles/css/tokens.css with the token JSON. Independent of the Style Dictionary formatter:
// expected values are computed here from the JSON, the same way check-tokens.mjs would emit them.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { formatTokenValue } from './format-css.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const NS = 'com.jcbrand';
let errors = 0;
const fail = (message) => {
  errors += 1;
  console.error(`✗ ${message}`);
};

const files = [];
function collect(dir) {
  for (const name of readdirSync(dir).sort()) {
    if (name.startsWith('.')) continue;
    const abs = join(dir, name);
    if (statSync(abs).isDirectory()) collect(abs);
    else if (name.endsWith('.json')) {
      files.push({ rel: relative(join(root, 'tokens'), abs), json: JSON.parse(readFileSync(abs, 'utf8')) });
    }
  }
}
collect(join(root, 'tokens'));

// A token without its own $type inherits the nearest parent group's $type (DTCG).
const flatten = (node, path = [], out = [], type = node.$type) => {
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith('$') || typeof value !== 'object' || value === null) continue;
    if ('$value' in value) out.push({ path: [...path, key].join('.'), tok: { ...value, $type: value.$type ?? type } });
    else flatten(value, [...path, key], out, value.$type ?? type);
  }
  return out;
};

const byPath = new Map();
const byFile = new Map();
for (const file of files) {
  const selector = file.rel.includes('theme/light/') ? '[data-theme="light"]' : ':root';
  const tokens = flatten(file.json).map((token) => ({ ...token, selector, file: file.rel }));
  byFile.set(file.rel, tokens);
  for (const token of tokens) {
    if (byPath.has(token.path) && selector === ':root') fail(`duplicate :root path ${token.path}`);
    if (selector === ':root') byPath.set(token.path, token);
  }
}

const cssVarOf = (token) => token.tok.$extensions?.[NS]?.cssVar ?? `--${token.path.replaceAll('.', '-')}`;

function cssValue(token) {
  try {
    return formatTokenValue(token.tok.$type, token.tok.$value, (path) => {
      const target = byPath.get(path);
      if (!target) throw new Error(`${token.path}: alias {${path}} does not resolve`);
      return cssVarOf(target);
    }, token.tok.$extensions?.[NS] ?? {});
  } catch (error) {
    fail(error.message);
    return '';
  }
}

function expectedFrom(tokens) {
  const out = new Map();
  for (const token of tokens) {
    const selector = token.selector;
    if (!out.has(selector)) out.set(selector, new Map());
    out.get(selector).set(cssVarOf(token), cssValue(token));
  }
  return out;
}

function parseCss(text) {
  const out = new Map();
  const stripped = text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
  for (const match of stripped.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = match[1].trim();
    const decls = new Map();
    for (const decl of match[2].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
      decls.set(decl[1], decl[2].split(/\s+/).join(' ').trim());
    }
    if (!out.has(selector)) out.set(selector, new Map());
    for (const [name, value] of decls) out.get(selector).set(name, value);
  }
  return out;
}

function compare(label, actualText, expected) {
  const actual = parseCss(actualText);
  const selectors = new Set([...expected.keys(), ...actual.keys()]);
  let count = 0;
  for (const selector of selectors) {
    const want = expected.get(selector) ?? new Map();
    const got = actual.get(selector) ?? new Map();
    for (const [name, value] of want) {
      count += 1;
      const norm = value.split(/\s+/).join(' ').trim();
      if (!got.has(name)) fail(`${label} ${selector}: missing ${name}`);
      else if (got.get(name) !== norm) fail(`${label} ${selector} ${name}: "${got.get(name)}" ≠ "${norm}"`);
    }
    for (const name of got.keys()) {
      if (!want.has(name)) fail(`${label} ${selector}: extra ${name}`);
    }
  }
  return count;
}

const allExpected = new Map();
for (const [, tokens] of byFile) {
  for (const [selector, decls] of expectedFrom(tokens)) {
    if (!allExpected.has(selector)) allExpected.set(selector, new Map());
    for (const [name, value] of decls) {
      if (allExpected.get(selector).has(name)) fail(`duplicate ${name} in ${selector}`);
      allExpected.get(selector).set(name, value);
    }
  }
}

const tokensCss = readFileSync(join(root, 'styles/css/tokens.css'), 'utf8');
const compared = compare('styles/css/tokens.css', tokensCss, allExpected);

const bundle = parseCss(tokensCss);
const spot = (selector, name) => bundle.get(selector)?.get(name);
const expectSpot = (selector, name, value) => {
  const got = spot(selector, name);
  if (got !== value) fail(`spot ${selector} ${name}: "${got}" ≠ "${value}"`);
};
expectSpot(':root', '--motion-curve-linear', 'cubic-bezier(0, 0.0009, 1, 1)');
expectSpot(':root', '--opacity-00', '0%');
expectSpot(':root', '--opacity-100', '20%');
expectSpot(':root', '--font-family-font-1', '"Rethink Sans"');
expectSpot(':root', '--shadow-xs', '0 var(--shadow-y-100) var(--shadow-blur-100) var(--shadow-spread-0) rgb(0 0 0 / 0.16)');
expectSpot(':root', '--color-bg-surface-canvas', 'var(--color-gray-950)');
expectSpot('[data-theme="light"]', '--color-bg-surface-canvas', 'var(--color-white)');
expectSpot(':root', '--text-leading-lg', 'var(--font-height-500)');
expectSpot(':root', '--text-leading-xl', 'var(--font-height-400)');
expectSpot(':root', '--text-face-display', 'var(--font-family-font-1), sans-serif');
expectSpot(':root', '--typo-heading-2', 'normal normal var(--text-weight-bold) normal var(--text-size-3xl)/var(--text-leading-2xl) var(--text-face-display)');

const rootCount = allExpected.get(':root')?.size ?? 0;
const lightCount = allExpected.get('[data-theme="light"]')?.size ?? 0;
console.log(`compared ${compared} declarations · :root ${rootCount} · light ${lightCount}`);
console.log(errors ? `FAILED: ${errors} error(s)` : 'OK: styles/css/tokens.css matches every cssVar name and value');
process.exit(errors ? 1 : 0);
