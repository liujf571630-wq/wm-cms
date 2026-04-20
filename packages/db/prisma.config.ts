import { defineConfig } from "prisma/config";

const DEFAULT_DATABASE_URL = "postgresql://wm:wm@localhost:5432/wm_cms";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts"
  },
  datasource: {
    url: process.env.DATABASE_URL ?? DEFAULT_DATABASE_URL
  }
});
