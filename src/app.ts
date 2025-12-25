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
      name: "Alice3",
      email: "alice3@prisma.io",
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
