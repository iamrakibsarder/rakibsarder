import { defineConfig } from "astro/config";
import react from "@astrojs/react";

// Deployed to https://iamrakibsarder.github.io/rakibsarder/
export default defineConfig({
  site: "https://iamrakibsarder.github.io",
  base: "/rakibsarder",
  integrations: [react()],
});
