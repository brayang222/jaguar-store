import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";
import { env } from "./env";

const global_ = globalThis as unknown as { prisma?: PrismaClient };

export function db(): PrismaClient {
  global_.prisma ??= new PrismaClient({
    adapter: new PrismaPg({ connectionString: env("DATABASE_URL") }),
  });
  return global_.prisma;
}
