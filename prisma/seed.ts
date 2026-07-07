import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = "founder@example.com";
  const passwordHash = await bcrypt.hash("password123", 12);

  await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      name: "Demo Founder",
      passwordHash,
      settings: {
        create: {}
      }
    }
  });
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
