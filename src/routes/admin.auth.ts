import bcrypt from "bcrypt";
import type { FastifyInstance } from "fastify";

export default async function adminAuthRoutes(
  fastify: FastifyInstance
) {
  fastify.post(
    "/admin/login",
    async (request, reply) => {
      const { email, password } = request.body as {
        email: string;
        password: string;
      };

      const admin = await fastify.prisma.admin.findUnique({
        where: { email }
      });

      if (!admin) {
        return reply.status(401).send({
          message: "Invalid credentials"
        });
      }

      const valid = await bcrypt.compare(password, admin.password);
      if (!valid) {
        return reply.status(401).send({
          message: "Invalid credentials"
        });
      }

      const token = fastify.jwt.sign(
        { id: admin.id, role: admin.role },
        { expiresIn: "1h" }
      );

      return { token };
    }
  );
}
