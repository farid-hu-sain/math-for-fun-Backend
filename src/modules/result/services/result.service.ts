import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { ResultRepository } from "../repository/result.repository";
import { ResultCalculator } from "../utils/result-calculator";

@Injectable()
export class ResultService {
  constructor(
    private readonly resultRepository:
      ResultRepository,
  ) {}

  async calculateAndSaveResult(
    quizId: string,
    userId: string,
  ) {
    const quiz =
      await this.resultRepository
        .findQuizSummary(
          quizId,
        );

    if (!quiz) {
      throw new NotFoundException(
        "Quiz not found.",
      );
    }

    // =====================================================
    // OWNERSHIP
    // =====================================================

    if (quiz.userId !== userId) {
      throw new NotFoundException(
        "Quiz not found.",
      );
    }

    // =====================================================
    // ALREADY FINISHED
    // =====================================================

    if (quiz.result) {
      throw new ConflictException(
        "Result already exists.",
      );
    }

    const finishedAt =
      new Date();

    // =====================================================
    // CALCULATE RESULT
    // =====================================================

    const correct =
      ResultCalculator.calculateCorrect(
        quiz.answers,
      );

    const wrong =
      ResultCalculator.calculateWrong(
        quiz.totalQuestion,
        correct,
      );

    const percentage =
      ResultCalculator
        .calculatePercentage(
          correct,
          quiz.totalQuestion,
        );

    const score =
      ResultCalculator.calculateScore(
        percentage,
      );

    const duration =
      ResultCalculator.calculateDuration(
        quiz.startedAt,
        finishedAt,
      );

    // =====================================================
    // SINGLE TRANSACTION
    // =====================================================

    const result =
      await this.resultRepository
        .completeQuizWithResultAndProfile(
          userId,
          {
            quizId:
              quiz.id,

            score,
            correct,
            wrong,
            percentage,

            duration,

            totalQuestion:
              quiz.totalQuestion,

            finishedAt,
          },
        );

    if (!result) {
      throw new ConflictException(
        "Quiz already finished or profile not found.",
      );
    }

    return result;
  }

  async getUserResults(
    userId: string,
  ) {
    return this.resultRepository
      .findByUser(
        userId,
      );
  }

  async getQuizResult(
    quizId: string,
  ) {
    const result =
      await this.resultRepository
        .findByQuiz(
          quizId,
        );

    if (!result) {
      throw new NotFoundException(
        "Result not found.",
      );
    }

    return result;
  }
}