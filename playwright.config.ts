import { defineConfig } from "@playwright/test";

// Runs against a production build on port 3100 (npm run build first).
export default defineConfig({
  testDir: "e2e",
  timeout: 60_000,
  // PLAYWRIGHT_CHROMIUM: use a Chromium already on the machine (e.g. /opt/pw-browsers/chromium).
  use: { baseURL: "http://localhost:3100", trace: "off", launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM || undefined } },
  webServer: { command: "npx next start -p 3100", url: "http://localhost:3100", reuseExistingServer: true, env: { RESEND_API_KEY: "" } },
});
