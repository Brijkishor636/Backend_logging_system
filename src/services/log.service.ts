import { PrismaClient } from "../../generated/prisma/client.js";

export async function saveLog(
  prisma: PrismaClient,
  data: any
) {
  try {
    await prisma.log.create({ data });
  } catch (err) {
    console.error("Log write failed");
  }
}
