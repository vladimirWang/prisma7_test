import { prisma } from "./lib/prisma";

// async function main() {
//   const user = await prisma.user.create({
//     data: {
//       name: "Alice3",
//       email: "alice3@prisma.io",
//       posts: {
//         create: {
//           title: "Hello World",
//           content: "This is my first post!",
//           published: true,
//         },
//       },
//     },
//     include: {
//       posts: true,
//     },
//   });
//   console.log("Created user:", user);

//   // Fetch all users with their posts
//   const allUsers = await prisma.user.findMany({
//     include: {
//       posts: true,
//     },
//   });
//   console.log("All users:", JSON.stringify(allUsers, null, 2));
// }

// main()
//   .then(async () => {
//     await prisma.$disconnect();
//   })
//   .catch(async (e) => {
//     console.error(e);
//     await prisma.$disconnect();
//     process.exit(1);
//   });

// const type = prisma.$connect;
// console.log("type: ", type);

try {
  await prisma.$connect();
  const user = await prisma.user.create({
    data: {
      name: "Alice31",
      email: "alice31@prisma.io",
      posts: {
        create: {
          title: "Hello World",
          content: "This is my first post!",
          published: true,
        },
      },
    },
    include: {
      posts: true,
    },
  });
  console.log("Created user:", user);
} catch (err: unknown) {
  if (err instanceof Error) {
    console.error("connected fail 1: ", err.message);
  } else {
    console.error("connected fail 2: ", err);
  }
}

// // app.ts
// // 第一步：加载 .env 文件（仅需在入口文件执行一次）
// import dotenv from "dotenv";
// import { join } from "path";
// import { cwd } from "process";

// // 根据 NODE_ENV 选择对应的 .env 文件
// const envFile =
//   process.env.NODE_ENV === "production" ? ".env.prod" : ".env.development";

// // 从项目根目录加载环境变量文件
// dotenv.config({
//   path: join(cwd(), envFile),
// });

// // // 第二步：读取环境变量
// // // 基础读取（注意：process.env 中的值都是字符串，需手动转换类型）
// // const DATABASE_URL = process.env.DATABASE_URL;
// // const DATABASE_PORT = process.env.DATABASE_PORT;
// // const NODE_ENV = process.env.NODE_ENV || "development";

// // 验证读取结果
// console.log("dotenv.config: ", process.env.DATABASE_URL);
// // console.log("服务端口：", DATABASE_PORT);
// // console.log("运行环境：", NODE_ENV);
