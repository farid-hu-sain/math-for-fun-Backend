import { PrismaClient } from "../../generated";

export async function seedEducationLevels(prisma: PrismaClient) {
  const data = ["SD", "SMP", "SMA"];

  for (const name of data) {
    await prisma.educationLevel.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  console.log("✅ Education Level");
}