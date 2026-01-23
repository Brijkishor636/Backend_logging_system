import { PrismaClient } from "@prisma/client";

export async function cleanupOldLogs(
  prisma: PrismaClient,
  days: number
) {
  const date = new Date();
  date.setDate(date.getDate() - days);

  await prisma.log.deleteMany({
    where: { createdAt: { lt: date } }
  });
}
