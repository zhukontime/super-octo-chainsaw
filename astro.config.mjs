// @ts-check
import { defineConfig } from "astro/config";

import preact from "@astrojs/preact";

const baseString = "/super-octo-chainsaw/";

// https://astro.build/config
export default defineConfig({
  site: "https://zhukontime.github.io",
  base: baseString,
  integrations: [preact({ devtools: true })],
});
