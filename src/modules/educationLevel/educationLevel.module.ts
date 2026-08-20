import { Module } from "@nestjs/common";

import { PrismaService } from "src/database/prisma/prisma.service";

import { EducationLevelService } from "./services/educationLevel.service";
import { EducationLevelRepository } from "./repository/educationlevel.repository";
import { EducationLevelController } from "./controllers/educationLevel.controller";

@Module({
  controllers: [
    EducationLevelController,
  ],
  providers: [
    PrismaService,
    EducationLevelRepository,
    EducationLevelService,
  ],
  exports: [
    EducationLevelService,
  ],
})
export class EducationLevelModule {}