import { Module } from "@nestjs/common";

import { PrismaService } from "src/database/prisma/prisma.service";

import { QuestionController } from "./controllers/question.controller";
import { QuestionService } from "./services/question.service";
import { QuestionRepository } from "./repository/question.repository";
import { AIModule } from "src/ai/ai.module";
import { QuestionParser } from "./ai/question.parser";
import { QuestionValidator } from "./ai/question.validator";

@Module({
  imports:[
    AIModule,
],
  controllers: [
    QuestionController,
  ],
  providers: [
    PrismaService,
    QuestionRepository,
    QuestionService,
    QuestionParser,
    QuestionValidator,
  ],
  exports: [
    QuestionService,
    QuestionRepository,
  ],
})
export class QuestionModule {}