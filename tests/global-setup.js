import { execSync } from "node:child_process";

const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/ak_hospital_virtual_test";
const jwtSecret = process.env.JWT_SECRET || "local_playwright_secret";
const clientUrl = process.env.E2E_BASE_URL || "http://127.0.0.1:5174";

export default async function globalSetup() {
  execSync("npm --prefix backend run seed", {
    stdio: "inherit",
    env: {
      ...process.env,
      MONGO_URI: mongoUri,
      JWT_SECRET: jwtSecret,
      CLIENT_URL: clientUrl
    }
  });
}
