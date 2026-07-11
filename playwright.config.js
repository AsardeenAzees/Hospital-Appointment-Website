import { defineConfig, devices } from "@playwright/test";

const backendPort = process.env.E2E_BACKEND_PORT || "5100";
const frontendPort = process.env.E2E_FRONTEND_PORT || "5174";
const frontendUrl = process.env.E2E_BASE_URL || `http://127.0.0.1:${frontendPort}`;
const apiUrl = process.env.API_BASE_URL || `http://127.0.0.1:${backendPort}/api`;
const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/ak_hospital_virtual_test";

export default defineConfig({
  testDir: "./tests",
  globalSetup: "./tests/global-setup.js",
  timeout: 30000,
  expect: {
    timeout: 10000
  },
  fullyParallel: false,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [["html", { open: "never" }], ["list"]],
  use: {
    baseURL: frontendUrl,
    trace: "on-first-retry"
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] }
    }
  ],
  webServer: [
    {
      command: "npm --prefix backend run start",
      url: `http://127.0.0.1:${backendPort}`,
      reuseExistingServer: false,
      timeout: 120000,
      env: {
        PORT: backendPort,
        MONGO_URI: mongoUri,
        JWT_SECRET: process.env.JWT_SECRET || "local_playwright_secret",
        CLIENT_URL: frontendUrl
      }
    },
    {
      command: `npm --prefix frontend run dev -- --host 127.0.0.1 --port ${frontendPort}`,
      url: frontendUrl,
      reuseExistingServer: false,
      timeout: 120000,
      env: {
        VITE_API_URL: apiUrl
      }
    }
  ],
  metadata: {
    apiUrl
  }
});
