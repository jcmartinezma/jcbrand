import { create } from "storybook/theming";

/**
 * Storybook's theme API needs resolved colors, not CSS variables.
 * Values match reference/tokens.md (dark = :root, light = data-theme="light").
 */
const dark = {
  // --color-bg-canvas / --color-gray-950
  bgPrimary: "#161616",
  // --color-bg-raised / --color-gray-900
  bgSecondary: "#1F1F1F",
  // --color-gray-700
  bgTertiary: "#363636",
  // --color-bg-raised
  bgHover: "#1F1F1F",
  // --color-gray-400. Storybook darkens colorSecondary by 0.18 for selected.
  bgSelected: "#7F7F7F",
  // --color-text-primary
  textPrimary: "#FFFFFF",
  // --color-text-secondary / --color-gray-300
  textSecondary: "#939393",
  // --color-gray-50
  textSecondaryHover: "#E3E3E3",
  // --color-border-primary / --color-gray-600
  borderSecondary: "#4A4A4A",
  // --color-border-secondary / --color-gray-700
  borderTertiary: "#363636",
  // --color-text-brand / --color-yellow-300
  accent: "#FDAA1A",
  // --radius-sm
  radiusXs: 6,
};

const light = {
  // --color-bg-canvas / --color-gray-50
  bgPrimary: "#E3E3E3",
  // --color-bg-raised / --color-white
  bgSecondary: "#FFFFFF",
  // --color-gray-100
  bgTertiary: "#C4C4C4",
  // --color-gray-100
  bgHover: "#C4C4C4",
  // --color-bg-inverse / --color-gray-950
  bgSelected: "#161616",
  // --color-text-primary / --color-gray-950
  textPrimary: "#161616",
  // --color-text-secondary / --color-gray-600
  textSecondary: "#4A4A4A",
  // --color-gray-700
  textSecondaryHover: "#363636",
  // --color-border-primary / --color-gray-300
  borderSecondary: "#939393",
  // --color-border-secondary / --color-gray-200
  borderTertiary: "#A7A7A7",
  // --color-yellow-300. Light canvas fails contrast for yellow text; chrome uses the fill color as accent only.
  accent: "#FDAA1A",
  radiusXs: 6,
};

function buildTheme(palette, { base, brandImage }) {
  return create({
    base,
    brandTitle: "jcbrand",
    brandUrl: "./?path=/docs/introduction--docs",
    brandImage,
    brandTarget: "_self",

    fontBase: '"Rethink Sans", sans-serif',
    fontCode: '"IBM Plex Mono", monospace',

    colorPrimary: palette.accent,
    // Sidebar selection stays monochrome like jcmartinez.net chrome.
    colorSecondary: palette.bgSelected,

    appBg: palette.bgPrimary,
    appContentBg: palette.bgSecondary,
    appPreviewBg: palette.bgPrimary,
    appHoverBg: palette.bgHover,
    appBorderColor: palette.borderSecondary,
    appBorderRadius: palette.radiusXs,

    textColor: palette.textPrimary,
    textInverseColor: base === "dark" ? light.textPrimary : dark.textPrimary,
    textMutedColor: palette.textSecondary,

    barTextColor: palette.textSecondary,
    barSelectedColor: palette.textPrimary,
    barHoverColor: palette.textSecondaryHover,
    barBg: palette.bgPrimary,

    buttonBg: palette.bgSecondary,
    buttonBorder: palette.borderSecondary,

    booleanBg: palette.bgSecondary,
    booleanSelectedBg: palette.bgTertiary,

    inputBg: palette.bgSecondary,
    inputBorder: palette.borderSecondary,
    inputTextColor: palette.textPrimary,
    inputBorderRadius: palette.radiusXs,
  });
}

export const jcbrandDark = buildTheme(dark, {
  base: "dark",
  brandImage: "/icons/icon-brand.svg",
});

export const jcbrandLight = buildTheme(light, {
  base: "light",
  brandImage: "/icons/icon-brand.svg",
});

export default jcbrandDark;
