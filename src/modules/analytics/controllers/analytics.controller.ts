import {
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
} from "@nestjs/common";

import { AnalyticsService } from "../services/analytics.service";
import { QuizAnalysisParamDto } from "../dto/quiz-analysis-param.dto";

import { JwtAuthGuard } from "src/modules/auth/guards/jwt-auth.guard";
import { CurrentUser } from "src/modules/auth/decorators/current-user.decorator";

import type { AuthenticatedUser } from "src/modules/auth/interfaces/jwt-payload.interface";

@Controller("analytics")
@UseGuards(JwtAuthGuard)
export class AnalyticsController {
  constructor(
    private readonly analyticsService: AnalyticsService,
  ) {}

  @Get("dashboard")
  getDashboard(
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.analyticsService.getDashboard(
      user.id,
    );
  }


  @Get("recommendations")
  getRecommendations(
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.analyticsService.getRecommendations(
      user.id,
    );
  }

  @Get("mastery")
  calculateMastery(
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.analyticsService.calculateMastery(
      user.id,
    );
  }


  @Post("quizzes/:quizId/generate")
  generateQuizAnalysis(
    @CurrentUser() user: AuthenticatedUser,
    @Param() params: QuizAnalysisParamDto,
  ) {
    return this.analyticsService.generateQuizAnalysis(
      user.id,
      params.quizId,
    );
  }

  @Get("quizzes/:quizId")
  getQuizAnalysis(
    @CurrentUser() user: AuthenticatedUser,
    @Param() params: QuizAnalysisParamDto,
  ) {
    return this.analyticsService.getQuizAnalysis(
      user.id,
      params.quizId,
    );
  }
}