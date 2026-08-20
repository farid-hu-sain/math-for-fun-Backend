import { Module } from "@nestjs/common";

import { PrismaModule } from "src/database/prisma/prisma.module";

import { QuestionOptionService } from "./services/question.service";
import { QuestionOptionRepository } from "./repository/questionOption.repository";
import { QuestionOptionController } from "./controllers/questOption.controller";

@Module({
  imports: [PrismaModule],
  controllers: [QuestionOptionController],
  providers: [
    QuestionOptionService,
    QuestionOptionRepository,
  ],
  exports: [QuestionOptionService],
})
export class QuestionOptionModule {}