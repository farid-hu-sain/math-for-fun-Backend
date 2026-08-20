import { PrismaClient } from "../../generated";

export async function seedGrades(prisma: PrismaClient) {
  const levels = await prisma.educationLevel.findMany();

  const map = Object.fromEntries(levels.map(l => [l.name, l.id]));

  const grades = [
    { level: "SD", grade: 1 },
    { level: "SD", grade: 2 },
    { level: "SD", grade: 3 },
    { level: "SD", grade: 4 },
    { level: "SD", grade: 5 },
    { level: "SD", grade: 6 },

    { level: "SMP", grade: 7 },
    { level: "SMP", grade: 8 },
    { level: "SMP", grade: 9 },

    { level: "SMA", grade: 10 },
    { level: "SMA", grade: 11 },
    { level: "SMA", grade: 12 },
  ];

  for (const item of grades) {
    await prisma.grade.upsert({
      where: {
        educationLevelId_name: {
          educationLevelId: map[item.level],
          name: item.grade,
        },
      },
      update: {},
      create: {
        educationLevelId: map[item.level],
        name: item.grade,
      },
    });
  }

  console.log("✅ Grade");
}