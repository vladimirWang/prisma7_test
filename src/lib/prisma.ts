import dotenv from "dotenv";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../../generated/prisma/client";
import { join } from "path";
import { cwd } from "process";

// 根据 NODE_ENV 选择对应的 .env 文件
const envFile =
  process.env.NODE_ENV === "production" ? ".env.prod" : ".env.development";

// 从项目根目录加载环境变量文件（使用 process.cwd() 获取项目根目录）
dotenv.config({
  path: join(cwd(), envFile),
});

console.log("process.env.DATABASE_HOST: ", process.env.DATABASE_HOST);

const adapter = new PrismaMariaDb({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  connectionLimit: 5,
});
const prisma = new PrismaClient({ adapter });

export { prisma };
