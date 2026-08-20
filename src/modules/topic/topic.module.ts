import { Module } from "@nestjs/common";

import { PrismaService } from "src/database/prisma/prisma.service";

import { TopicController } from "./controllers/topic.controller";
import { TopicService } from "./services/topic.service";
import { TopicRepository } from "./repository/topic.repository";
import { AIModule } from "src/ai/ai.module";
import { AIService } from "src/ai/ai.service";
import { TopicParser } from "./ai/topic.parser";
import { TopicValidator } from "./ai/topic.validator";

@Module({
  imports: [
    AIModule,
  ],
  controllers: [TopicController],
   providers: [
    PrismaService,
    TopicRepository,
    TopicService,

    TopicParser,
    TopicValidator,
  ],
  exports: [
    TopicService,
    TopicRepository,
  ],
})
export class TopicModule {}