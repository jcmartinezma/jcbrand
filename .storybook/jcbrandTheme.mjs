import { create } from "storybook/theming";

/**
 * Storybook's theme API needs resolved colors, not CSS variables.
 * Values match reference/tokens.md (dark = :root, light = data-theme="light").
 */
const dark = {
  // --color-bg-surface-canvas / --color-gray-800
  bgPrimary: "#141414",
  // --color-bg-surface-raised / --color-gray-700
  bgSecondary: "#242424",
  // --color-bg-neutral-base-idle-strong / --color-gray-600
  bgTertiary: "#4A4A4A",
  // --color-bg-surface-raised / --color-gray-700 (subtle sidebar hover)
  bgHover: "#242424",
  // --color-bg-neutral-base-selected-default / --color-gray-400
  // Storybook darkens colorSecondary by 0.18 for selected; this keeps white label contrast.
  bgSelected: "#8A8A8A",
  // --color-text-neutral-base-idle-strong / --color-gray-100
  textPrimary: "#EFEFEF",
  // --color-text-neutral-base-idle-default / --color-gray-400
  textSecondary: "#8A8A8A",
  // --color-text-neutral-base-hover-default / --color-gray-200
  textSecondaryHover: "#D5D5D5",
  // --color-border-neutral-base-idle-default / --color-gray-600
  borderSecondary: "#4A4A4A",
  // --color-border-neutral-base-idle-subtle / --color-gray-700
  borderTertiary: "#242424",
  // --color-text-action-base-idle-default / --color-green-400
  accent: "#B4D249",
  // --radius-sm
  radiusXs: 4,
};

const light = {
  // --color-bg-surface-canvas / --color-white
  bgPrimary: "#FFFFFF",
  // --color-bg-surface-raised / --color-gray-100
  bgSecondary: "#EFEFEF",
  // --color-bg-neutral-base-idle-strong / --color-gray-200
  bgTertiary: "#D5D5D5",
  // --color-bg-neutral-base-hover-subtle / --color-gray-200
  bgHover: "#D5D5D5",
  // --color-bg-neutral-base-idle-strong / --color-gray-700 (selected used as-is in light)
  bgSelected: "#242424",
  // --color-text-neutral-base-idle-strong / --color-gray-700
  textPrimary: "#242424",
  // --color-text-neutral-base-idle-default / --color-gray-500
  textSecondary: "#636363",
  // --color-text-neutral-base-hover-default / --color-gray-400
  textSecondaryHover: "#8A8A8A",
  // --color-border-neutral-base-idle-default / --color-gray-300
  borderSecondary: "#AAAAAA",
  // --color-border-neutral-base-idle-subtle / --color-gray-200
  borderTertiary: "#D5D5D5",
  // --color-text-action-base-idle-default / --color-green-500
  accent: "#A1BE2C",
  radiusXs: 4,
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
