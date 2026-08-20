import {
  Controller,
  Get,
  Param,
  Query,
  UseGuards,
} from "@nestjs/common";

import { HistoryService } from "../services/history.service";
import { GetHistoryDto } from "../dto/get-history.dto";

import { JwtAuthGuard } from "src/modules/auth/guards/jwt-auth.guard";
import { CurrentUser } from "src/modules/auth/decorators/current-user.decorator";
import type { AuthenticatedUser } from "src/modules/auth/interfaces/jwt-payload.interface";

@Controller("history")
@UseGuards(JwtAuthGuard)
export class HistoryController {
  constructor(
    private readonly historyService: HistoryService,
  ) {}

  @Get()
  getHistory(
    @CurrentUser() user: AuthenticatedUser,
    @Query() query: GetHistoryDto,
  ) {
    return this.historyService.getAll(
      user.id,
      query,
    );
  }

  @Get(":quizId")
  getHistoryDetail(
    @CurrentUser() user: AuthenticatedUser,
    @Param("quizId") quizId: string,
  ) {
    return this.historyService.getById(
      user.id,
      quizId,
    );
  }
}