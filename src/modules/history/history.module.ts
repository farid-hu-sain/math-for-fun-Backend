import { Module } from "@nestjs/common";

import { AuthModule } from "../auth/auth.module";
import { PrismaService } from "src/database/prisma/prisma.service";


import { HistoryService } from "./services/history.service";
import { HistoryRepository } from "./repository/history.repository";
import { HistoryController } from "./controller/history.controller";

@Module({
  imports: [
    AuthModule,
  ],
  controllers: [
    HistoryController,
  ],
  providers: [
    PrismaService,
    HistoryService,
    HistoryRepository,
  ],
  exports: [
    HistoryService,
  ],
})
export class HistoryModule {}