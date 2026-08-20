import { Module } from "@nestjs/common";

import { PrismaService } from "src/database/prisma/prisma.service";

import { ResultModule } from "src/modules/result/result.module";
import { QuizQuestionModule } from "src/modules/quizQuestion/quizQuestion.module";

import { QuizSessionController } from "./controllers/quizSession.controller";
import { QuizSessionRepository } from "./repository/quizSession.repository";
import { QuizSessionService } from "./services/quizSession.service";

@Module({
  imports: [
    ResultModule,
    QuizQuestionModule,
  ],

  controllers: [
    QuizSessionController,
  ],

  providers: [
    PrismaService,
    QuizSessionRepository,
    QuizSessionService,
  ],

  exports: [
    QuizSessionRepository,
    QuizSessionService,
  ],
})
export class QuizSessionModule {}