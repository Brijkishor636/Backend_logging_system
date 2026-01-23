export default async function (fastify: any) {
  fastify.get(
    "/admin/logs",
    { preHandler: [fastify.authenticate] },
    async (request: any) => {
      if (request.user.role !== "ADMIN") {
        throw new Error("Forbidden");
      }

      return fastify.prisma.log.findMany({
        orderBy: { createdAt: "desc" },
        take: 50
      });
    }
  );
}
