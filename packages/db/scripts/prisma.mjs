import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const PRISMA_DEV_NAME = "wm-cms-db";
const PRISMA_DEV_HTTP_PORT = 51213;
const PRISMA_DEV_DB_PORT = 51214;
const PRISMA_DEV_SHADOW_PORT = 51215;
const PRISMA_DEV_DATABASE_URL =
  `postgresql://postgres:postgres@localhost:${PRISMA_DEV_DB_PORT}/template1` +
  "?sslmode=disable&connection_limit=10&connect_timeout=0" +
  "&max_idle_connection_lifetime=0&pool_timeout=0&socket_timeout=0";
const PRISMA_DEV_SHADOW_DATABASE_URL =
  `postgresql://postgres:postgres@localhost:${PRISMA_DEV_SHADOW_PORT}/template1` +
  "?sslmode=disable&connection_limit=10&connect_timeout=0" +
  "&max_idle_connection_lifetime=0&pool_timeout=0&socket_timeout=0";

const packageDir = path.dirname(fileURLToPath(import.meta.url));
const prismaBin = path.resolve(packageDir, "../node_modules/.bin/prisma");
const args = process.argv.slice(2);

const env = { ...process.env };

if (isValidateCommand(args) && !env.DATABASE_URL) {
  env.DATABASE_URL = "postgresql://wm:wm@localhost:5432/wm_cms";
}

if (needsShadowDatabaseUrl(args) && !hasShadowDatabaseUrl(args)) {
  ensurePrismaDevServer();
  args.push("--shadow-database-url", PRISMA_DEV_SHADOW_DATABASE_URL);
}

const result = spawnSync(prismaBin, args, {
  env,
  stdio: "inherit"
});

if (result.error) {
  throw result.error;
}

process.exit(result.status ?? 1);

function needsShadowDatabaseUrl(prismaArgs) {
  return (
    prismaArgs[0] === "migrate" &&
    prismaArgs[1] === "diff" &&
    (prismaArgs.includes("--from-migrations") ||
      prismaArgs.includes("--to-migrations"))
  );
}

function isValidateCommand(prismaArgs) {
  return prismaArgs.length > 0 && prismaArgs[0] === "validate";
}

function hasShadowDatabaseUrl(prismaArgs) {
  return prismaArgs.some(
    (arg, index) =>
      arg === "--shadow-database-url" ||
      arg.startsWith("--shadow-database-url=") ||
      (prismaArgs[index - 1] === "--shadow-database-url" && arg.length > 0)
  );
}

function ensurePrismaDevServer() {
  execFileSync(
    prismaBin,
    [
      "dev",
      "--detach",
      "--name",
      PRISMA_DEV_NAME,
      "--port",
      String(PRISMA_DEV_HTTP_PORT),
      "--db-port",
      String(PRISMA_DEV_DB_PORT),
      "--shadow-db-port",
      String(PRISMA_DEV_SHADOW_PORT)
    ],
    {
      env,
      stdio: "ignore"
    }
  );
}
