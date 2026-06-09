import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";

const prismaClientSingleton = () => {
  // Khởi tạo Pool kết nối của thư viện 'pg'
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });

  // Tạo adapter pg cho Prisma
  const adapter = new PrismaPg(pool);

  // Khởi tạo Prisma Client kèm theo adapter
  return new PrismaClient({ adapter });
};

declare global {
  var prismaGlobal: undefined | ReturnType<typeof prismaClientSingleton>;
}

const prisma = globalThis.prismaGlobal ?? prismaClientSingleton();

export default prisma;

if (process.env.NODE_ENV !== "production") globalThis.prismaGlobal = prisma;
