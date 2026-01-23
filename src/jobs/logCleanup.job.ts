
import { PrismaClient } from "../../generated/prisma/client.js";
import { cleanupOldLogs } from "../services/cleanup.service.js";

async function runCleanup() {
    //@ts-ignore
  const prisma = new PrismaClient({});
  try {
    await cleanupOldLogs(
      prisma,
      Number(process.env.LOG_RETENTION_DAYS || 30)
    );
  } finally {
    await prisma.$disconnect();
  }
}

runCleanup().catch((error) => {
  console.error("Log cleanup failed:", error);
  process.exit(1);
});