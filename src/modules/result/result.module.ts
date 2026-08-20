import { Module } from "@nestjs/common";

import { PrismaService } from "src/database/prisma/prisma.service";

import { ResultController } from "./controllers/result.controller";
import { ResultService } from "./services/result.service";
import { ResultRepository } from "./repository/result.repository";
import { QuestionModule } from "../question/question.module";
import { UserAnswerModule } from "../userAnswer/userAnswer.module";

@Module({
  imports: [
  UserAnswerModule
],
  controllers: [ResultController],
  providers: [
    PrismaService,
    ResultRepository,
    ResultService,
  ],
  exports: [
    ResultService,
    ResultRepository,
  ],
})
export class ResultModule {}