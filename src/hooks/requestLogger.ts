import { saveLog } from "../services/log.service.js";

export async function requestLogger(
  request: any,
  reply: any
) {
  reply.addHook("onSend", async () => {
    await saveLog(request.server.prisma, {
      level: "INFO",
      message: "API request",
      route: request.url,
      method: request.method,
      status: reply.statusCode
    });
  });
}
