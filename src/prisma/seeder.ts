import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import "dotenv/config";
import { PrismaClient } from "../generated";
import { seedEducationLevels } from "./seed/education-level.seed";
import { seedGrades } from "./seed/grade.seed";
import { seedQuestions } from "./seed/question.seed";


const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter: new PrismaPg(pool),
});

async function main() {
  console.log("🌱 Start seeding...");

  await seedEducationLevels(prisma);
  await seedGrades(prisma);
  await seedQuestions(prisma);
  

  console.log("✅ Seed complete");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });

  console.log(process.env.DATABASE_URL);