import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from "@nestjs/common";

import { QuizSessionService } from "../services/quizSession.service";

import { StartQuizDto } from "../dto/start-quiz.dto";
import { FinishQuizDto } from "../dto/finish-quiz.dto";

import { JwtAuthGuard } from "src/modules/auth/guards/jwt-auth.guard";
import { CurrentUser } from "src/modules/auth/decorators/current-user.decorator";

import type {
  AuthenticatedUser,
} from "src/modules/auth/interfaces/jwt-payload.interface";

@Controller("quiz-sessions")
@UseGuards(JwtAuthGuard)
export class QuizSessionController {
  constructor(
    private readonly quizSessionService:
      QuizSessionService,
  ) {}

  // =====================================================
  // START QUIZ
  // =====================================================

  @Post("start")
  startQuiz(
    @CurrentUser()
    user: AuthenticatedUser,

    @Body()
    dto: StartQuizDto,
  ) {
    return this.quizSessionService.startQuiz(
      user.id,
      dto.gradeId,
      dto.difficulty,
      dto.questionIds,
    );
  }

  // =====================================================
  // RESUME QUIZ
  // =====================================================

  @Get("resume")
  resumeQuiz(
    @CurrentUser()
    user: AuthenticatedUser,
  ) {
    return this.quizSessionService.resumeQuiz(
      user.id,
    );
  }

  // =====================================================
  // HISTORY
  // =====================================================

  @Get("history")
  getHistory(
    @CurrentUser()
    user: AuthenticatedUser,
  ) {
    return this.quizSessionService.getHistory(
      user.id,
    );
  }

  // =====================================================
  // GET QUIZ BY ID
  // =====================================================

  @Get(":id")
  getById(
    @Param("id")
    id: string,
  ) {
    return this.quizSessionService.getById(id);
  }

  // =====================================================
  // FINISH QUIZ
  // =====================================================

  @Post(":id/finish")
  finishQuiz(
    @CurrentUser()
    user: AuthenticatedUser,

    @Param("id")
    id: string,

    @Body()
    _dto: FinishQuizDto,
  ) {
    return this.quizSessionService.finishQuiz(
      user.id,
      id,
    );
  }

  // =====================================================
  // ABANDON QUIZ
  // =====================================================

  @Delete(":id")
  abandonQuiz(
    @CurrentUser()
    user: AuthenticatedUser,

    @Param("id")
    id: string,
  ) {
    return this.quizSessionService.abandonQuiz(
      user.id,
      id,
    );
  }
}