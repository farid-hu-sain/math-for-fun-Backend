import {
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { HistoryRepository } from "../repository/history.repository";
import { GetHistoryDto } from "../dto/get-history.dto";

@Injectable()
export class HistoryService {
  constructor(
    private readonly historyRepository: HistoryRepository,
  ) {}

  /**
   * Mengambil seluruh history quiz milik user.
   */
  async getAll(
  userId: string,
  query: GetHistoryDto,
) {
  const page = query.page ?? 1;
  const limit = query.limit ?? 10;

  const histories =
    await this.historyRepository.findHistory(
      userId,
      page,
      limit,
    );

  return histories.map((quiz) => ({
    id: quiz.id,

    finishedAt: quiz.finishedAt,

    educationLevel: {
      id: quiz.grade.educationLevel.id,
      name: quiz.grade.educationLevel.name,
    },

    grade: {
      id: quiz.grade.id,
      name: quiz.grade.name,
    },

    totalQuestion: quiz.totalQuestion,

    result: quiz.result
      ? {
          score: quiz.result.score,
          correct: quiz.result.correct,
          wrong: quiz.result.wrong,
          percentage: quiz.result.percentage,
          duration: quiz.result.duration,
        }
      : null,
  }));
}

  /**
   * Mengambil detail satu history quiz.
   */
  async getById(
    userId: string,
    quizId: string,
  ) {
    const quiz =
      await this.historyRepository.findById(
        userId,
        quizId,
      );

    if (!quiz) {
      throw new NotFoundException(
        "History quiz not found.",
      );
    }

    return {
      id: quiz.id,

      finishedAt: quiz.finishedAt,

      educationLevel: {
        id: quiz.grade.educationLevel.id,
        name: quiz.grade.educationLevel.name,
      },

      grade: {
        id: quiz.grade.id,
        name: quiz.grade.name,
      },

      difficulty: quiz.difficulty,

      totalQuestion: quiz.totalQuestion,

      result: quiz.result
        ? {
            score: quiz.result.score,
            correct: quiz.result.correct,
            wrong: quiz.result.wrong,
            percentage: quiz.result.percentage,
            duration: quiz.result.duration,
          }
        : null,

      questions: quiz.questions.map(
        (quizQuestion) => {
          const userAnswer =
            quiz.answers.find(
              (answer) =>
                answer.questionId ===
                quizQuestion.questionId,
            );

          return {
            number: quizQuestion.number,

            question: {
              id: quizQuestion.question.id,

              topic: {
                id: quizQuestion.question.topic.id,
                name: quizQuestion.question.topic.name,
              },

              question:
                quizQuestion.question.question,

              explanation:
                quizQuestion.question.explanation,

              correctAnswer:
                quizQuestion.question.correctAnswer,

              options:
                quizQuestion.question.options,
            },

            answer: userAnswer
              ? {
                  selected:
                    userAnswer.selected,

                  isCorrect:
                    userAnswer.isCorrect,
                }
              : null,
          };
        },
      ),
    };
  }
}