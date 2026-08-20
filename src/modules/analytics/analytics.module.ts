import { Module } from "@nestjs/common";

import { PrismaService } from "src/database/prisma/prisma.service";

import { AnalyticsController } from "./controllers/analytics.controller";
import { AnalyticsService } from "./services/analytics.service";
import { AnalyticsRepository } from "./repository/analytics.repository";
import { AnalyticsParser } from "./ai/analytics.parser";
import { AnalyticsValidation } from "./ai/analytics.validation";
import { AIModule } from "src/ai/ai.module";

@Module({
  imports: [
    AIModule,
  ],

  controllers: [
    AnalyticsController,
  ],

  providers: [
    PrismaService,
    AnalyticsRepository,
    AnalyticsService,
    AnalyticsParser,
    AnalyticsValidation,
  ],

  exports: [
    AnalyticsService,
  ],
})
export class AnalyticsModule {}