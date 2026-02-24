import { PrismaClient } from "@/app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

// Initialize the PostgreSQL adapter with your connection string
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL as string,
});

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    adapter, // <-- The new Prisma 7 way!
    log: ["query"], 
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;