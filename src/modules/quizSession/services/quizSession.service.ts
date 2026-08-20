import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import {
  Difficulty,
  QuizStatus,
} from "src/generated";

import { QuizSessionRepository } from "../repository/quizSession.repository";

import { ResultService } from "src/modules/result/services/result.service";

import { QuizQuestionRepository } from "src/modules/quizQuestion/repository/quizQuestion.repository";

@Injectable()
export class QuizSessionService {
  constructor(
    private readonly quizSessionRepository:
      QuizSessionRepository,

    private readonly quizQuestionRepository:
      QuizQuestionRepository,

    private readonly resultService:
      ResultService,
  ) {}

  async startQuiz(
    userId: string,
    gradeId: string,
    difficulty: Difficulty,
    questionIds: string[],
  ) {
    const activeQuiz =
      await this.quizSessionRepository
        .findActiveQuiz(
          userId,
        );

    if (activeQuiz) {
      throw new ConflictException(
        "You still have an active quiz.",
      );
    }

    if (questionIds.length === 0) {
      throw new ConflictException(
        "Quiz must contain at least one question.",
      );
    }

    const totalQuestion =
      questionIds.length;

    const quiz =
      await this.quizSessionRepository.create({
        user: {
          connect: {
            id: userId,
          },
        },

        grade: {
          connect: {
            id: gradeId,
          },
        },

        difficulty,

        totalQuestion,

        status:
          QuizStatus.IN_PROGRESS,

        startedAt:
          new Date(),
      });

    await this.quizQuestionRepository
      .createQuizQuestions(
        quiz.id,
        questionIds,
      );

    return this.quizSessionRepository
      .findById(
        quiz.id,
      );
  }

  async getById(
    id: string,
  ) {
    const quiz =
      await this.quizSessionRepository
        .findById(id);

    if (!quiz) {
      throw new NotFoundException(
        "Quiz not found.",
      );
    }

    return quiz;
  }

  async resumeQuiz(
    userId: string,
  ) {
    const quiz =
      await this.quizSessionRepository
        .findResumeQuiz(
          userId,
        );

    if (!quiz) {
      throw new NotFoundException(
        "No active quiz found.",
      );
    }

    return quiz;
  }

  // =====================================================
  // FINISH QUIZ
  // =====================================================

  async finishQuiz(
    userId: string,
    id: string,
  ) {
    const quiz =
      await this.quizSessionRepository
        .findById(id);

    if (!quiz) {
      throw new NotFoundException(
        "Quiz not found.",
      );
    }

    if (quiz.userId !== userId) {
      throw new NotFoundException(
        "Quiz not found.",
      );
    }

    if (
      quiz.status ===
      QuizStatus.COMPLETED
    ) {
      throw new ConflictException(
        "Quiz already finished.",
      );
    }

    return this.resultService
      .calculateAndSaveResult(
        id,
        userId,
      );
  }

  async getHistory(
    userId: string,
  ) {
    return this.quizSessionRepository
      .findCompletedQuiz(
        userId,
      );
  }

  async abandonQuiz(
    userId: string,
    quizId: string,
  ) {
    const quiz =
      await this.quizSessionRepository
        .findById(
          quizId,
        );

    if (!quiz) {
      throw new NotFoundException(
        "Quiz not found.",
      );
    }

    if (quiz.userId !== userId) {
      throw new ForbiddenException(
        "You are not allowed to delete this quiz.",
      );
    }

    if (
      quiz.status ===
      QuizStatus.COMPLETED
    ) {
      throw new ConflictException(
        "Cannot abandon a quiz that is already completed.",
      );
    }

    await this.quizSessionRepository
      .deleteWithRelations(
        quizId,
      );

    return {
      message:
        "Quiz berhasil dibatalkan dan dihapus.",
    };
  }
}