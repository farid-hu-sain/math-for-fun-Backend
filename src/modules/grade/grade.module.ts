import { Module } from "@nestjs/common";

import { PrismaService } from "src/database/prisma/prisma.service";

import { GradeController } from "./controllers/grade.controller";
import { GradeService } from "./services/grade.service";
import { GradeRepository } from "./repository/grade.repository";

@Module({
  controllers: [
    GradeController,
  ],
  providers: [
    PrismaService,
    GradeService,
    GradeRepository,
  ],
  exports: [
    GradeService,
    GradeRepository,
  ],
})
export class GradeModule {}