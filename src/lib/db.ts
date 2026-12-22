import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";
import { env } from "./env";

const global_ = globalThis as unknown as { prisma?: PrismaClient };

export function db(): PrismaClient {
  global_.prisma ??= new PrismaClient({
    adapter: new PrismaPg({
      connectionString: env("DATABASE_URL"),
      // Opening a connection to Neon costs 1-3 s. pg closes idle ones after 10 s by default, so short pauses
      // paid that cost again; keep them for 5 minutes (Neon's default auto-suspend) to reuse them.
      idleTimeoutMillis: 5 * 60_000,
      // pg waits forever for a connection by default: a stuck attempt left a request hanging for close to a minute.
      // Fail after 15 s instead, so the user sees an error and can retry.
      connectionTimeoutMillis: 15_000,
      // TCP keep-alive detects connections the network dropped while idle, instead of sending queries into them.
      keepAlive: true,
    }),
  });
  return global_.prisma;
}
