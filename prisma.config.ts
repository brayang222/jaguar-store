import { config } from "dotenv";
import { defineConfig } from "prisma/config";

config({ path: ".env.local", quiet: true });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  // Vacío solo sirve para `prisma generate`; las migraciones necesitan DIRECT_URL.
  datasource: { url: process.env.DIRECT_URL ?? "" },
});
