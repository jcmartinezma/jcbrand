import { addons } from "storybook/manager-api";
import { jcbrandDark } from "./jcbrandTheme.mjs";

addons.setConfig({
  theme: jcbrandDark,
  sidebar: {
    showRoots: true,
  },
});
