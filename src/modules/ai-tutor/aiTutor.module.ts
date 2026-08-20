import { Module } from "@nestjs/common";


import { TutorController } from "./controllers/tutor.controller";

import { TopicGenerationService } from "./services/topic-generation.service";
import { TopicValidationService } from "./services/topic-validation.service";
import { TutorService } from "./services/tutor.service";
import { AIModule } from "src/ai/ai.module";
import { TutorRepository } from "./repository/aiTutor.repository";
import { TutorParser } from "./ai/parsers/tutor.parser";

@Module({
  imports: [
    AIModule,
  ],
  controllers: [
    TutorController,
  ],
  providers: [
    TutorRepository,
    TutorParser,
    TopicGenerationService,
    TopicValidationService,
    TutorService,
  ],
  exports: [
    TutorService,
    TopicGenerationService,
    TopicValidationService,
  ],
})
export class TutorModule {}