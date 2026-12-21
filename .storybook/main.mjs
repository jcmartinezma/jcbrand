/** @type { import('@storybook/react-vite').StorybookConfig } */
const config = {
  stories: [
    "../pages/*.mdx",
    "../pages/*.stories.@(js|jsx)",
    "../src/components/*/*.stories.@(js|jsx)",
  ],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  staticDirs: [
    { from: "../src/icons", to: "/icons" },
    { from: "../src/fonts", to: "/jcbrand-fonts" },
  ],
  async viteFinal(config) {
    // Necesario para que los .jsx sin `import React` funcionen (runtime clásico).
    config.esbuild = {
      ...config.esbuild,
      jsxInject: `import React from 'react'`,
    };
    return config;
  },
};

export default config;
