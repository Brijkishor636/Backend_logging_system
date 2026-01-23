import Fastify from "fastify";
import prismaPlugin from "./plugins/prisma.js";
import jwtPlugin from "./plugins/jwt.js";
import { requestLogger } from "./hooks/requestLogger.js";
import adminAuthRoutes from "./routes/admin.auth.js";

export function buildApp() {
  const app = Fastify({ logger: true });

  app.register(prismaPlugin);
  app.register(jwtPlugin);
  app.addHook("onRequest", requestLogger);
  app.register(adminAuthRoutes);

  return app;
}
