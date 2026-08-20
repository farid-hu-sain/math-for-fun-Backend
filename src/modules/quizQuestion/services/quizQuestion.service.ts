import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { Prisma } from "src/generated";
import { QuizQuestionRepository } from "../repository/quizQuestion.repository";

@Injectable()
export class QuizQuestionService {
  constructor(
    private readonly quizQuestionRepository: QuizQuestionRepository,
  ) {}

  async getQuestions(quizId: string) {
    return this.quizQuestionRepository.findByQuiz(
      quizId,
    );
  }

  async addQuestion(
    data: Prisma.QuizQuestionCreateInput,
  ) {
    const quizId = data.quiz.connect?.id;
    const questionId = data.question.connect?.id;

    if (!quizId || !questionId) {
      throw new NotFoundException(
        "Quiz and question are required.",
      );
    }

    const exists =
      await this.quizQuestionRepository.findByQuizAndQuestion(
        quizId,
        questionId,
      );

    if (exists) {
      throw new ConflictException(
        "Question already exists in this quiz.",
      );
    }

    return this.quizQuestionRepository.create(
      data,
    );
  }

  async addQuestions(
    data: Prisma.QuizQuestionCreateManyInput[],
  ) {
    return this.quizQuestionRepository.createMany(
      data,
    );
  }

  async removeQuestion(
    quizId: string,
    questionId: string,
  ) {
    const quizQuestion =
      await this.quizQuestionRepository.findByQuizAndQuestion(
        quizId,
        questionId,
      );

    if (!quizQuestion) {
      throw new NotFoundException(
        "Question not found in quiz.",
      );
    }

    return this.quizQuestionRepository.delete(
      quizId,
      questionId,
    );
  }

  async clearQuiz(
    quizId: string,
  ) {
    return this.quizQuestionRepository.deleteByQuiz(
      quizId,
    );
  }

  async countQuestions(
    quizId: string,
  ) {
    return this.quizQuestionRepository.countByQuiz(
      quizId,
    );
  }
}