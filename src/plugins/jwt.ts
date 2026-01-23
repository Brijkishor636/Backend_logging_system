import fp from "fastify-plugin";
import jwt from "@fastify/jwt";

export default fp(async (fastify: any) => {
  fastify.register(jwt, {
    secret: process.env.JWT_SECRET as string
  });

  fastify.decorate(
    "authenticate",
    async (request: any, reply: any) => {
      try {
        await request.jwtVerify();
      } catch {
        reply.status(401).send({ message: "Unauthorized" });
      }
    }
  );
});
