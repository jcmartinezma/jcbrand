import "../src/fonts/fonts.css";
import "../styles/css/tokens.css";
import "./preview.css";
import { BrandDocsContainer, withBrandTheme } from "./withBrandTheme";
import { jcbrandDark } from "./jcbrandTheme.mjs";

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  decorators: [withBrandTheme],
  globalTypes: {
    theme: {
      description: "Dark is the :root theme. Light sets data-theme=light on the preview and the docs.",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: [
          { value: "dark", title: "Dark", icon: "moon" },
          { value: "light", title: "Light", icon: "sun" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "dark",
  },
  parameters: {
    layout: "padded",
    backgrounds: { disable: true },
    // Component stories mirror Bravo: Controls/Actions on for interactive demos.
    // Foundations MDX pages do not surface a Controls panel.
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: "todo",
    },
    options: {
      storySort: {
        order: [
          "Introduction",
          "Foundations",
          [
            "Color",
            "Typography",
            "Spacing",
            "Radius",
            "Shadow",
            "Motion",
            "Blur",
            "Opacity",
          ],
          "Components",
        ],
      },
    },
    docs: {
      theme: jcbrandDark,
      container: BrandDocsContainer,
      toc: {
        headingSelector: "h2, h3",
        // Falsy title → visually hidden “Table of contents” (a11y only).
        title: false,
      },
    },
  },
};

export default preview;
