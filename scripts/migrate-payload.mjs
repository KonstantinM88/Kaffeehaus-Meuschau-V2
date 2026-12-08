import nextEnv from "@next/env";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
nextEnv.loadEnvConfig(root, process.env.NODE_ENV !== "production");

const { DATABASE_URL, DATABASE_URL_DIRECT } = process.env;
if (!DATABASE_URL || !DATABASE_URL_DIRECT) {
  throw new Error("Set DATABASE_URL and DATABASE_URL_DIRECT before running schema migrations.");
}

const pooled = new URL(DATABASE_URL);
const direct = new URL(DATABASE_URL_DIRECT);
if (
  !pooled.hostname.split(".")[0].endsWith("-pooler") ||
  pooled.hostname.replace("-pooler.", ".") !== direct.hostname ||
  pooled.port !== direct.port ||
  pooled.pathname !== direct.pathname ||
  pooled.username !== direct.username
) {
  throw new Error("The pooled and direct Neon URLs must target the same database and role.");
}

const cli = fileURLToPath(new URL("../node_modules/payload/bin.js", import.meta.url));
const migration = spawnSync(process.execPath, [cli, "migrate"], {
  cwd: root,
  env: { ...process.env, DATABASE_URL: DATABASE_URL_DIRECT },
  stdio: "inherit",
});

if (migration.error) throw migration.error;
process.exitCode = migration.status ?? 1;
