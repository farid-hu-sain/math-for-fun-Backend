import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { Prisma } from "src/generated";
import { UserAnswerRepository } from "../repository/userAnswer.repository";
import { QuestionRepository } from "src/modules/question/repository/question.repository";
import { CreateUserAnswerDto } from "../dto/create-user-answer.dto";
import { UpdateUserAnswerDto } from "../dto/update-user-answer.dto";
import { QuizQuestionRepository } from "src/modules/quizQuestion/repository/quizQuestion.repository";

@Injectable()
export class UserAnswerService {
  constructor(
    private readonly userAnswerRepository: UserAnswerRepository,
    private readonly questionRepository: QuestionRepository,
    private readonly quizQuestionRepository: QuizQuestionRepository,
  ) {}

  async saveAnswer(
  dto: CreateUserAnswerDto,
) {

  // 1. Cek duplicate
  const exists =
    await this.userAnswerRepository.findByQuizAndQuestion(
      dto.quizId,
      dto.questionId,
    );

  if (exists) {
    throw new ConflictException(
      "Answer already exists for this question.",
    );
  }

  // 2. Cek question
  const question =
    await this.questionRepository.findById(
      dto.questionId,
    );

  if (!question) {
    throw new NotFoundException(
      "Question not found.",
    );
  }

  // 3. Pastikan question memang milik quiz
  const quizQuestion =
    await this.quizQuestionRepository.findQuizQuestion(
      dto.quizId,
      dto.questionId,
    );

  if (!quizQuestion) {
    throw new NotFoundException(
      "Question does not belong to this quiz.",
    );
  }

  // 4. Hitung jawaban benar/salah
  const isCorrect =
    dto.selected === question.correctAnswer;

  // 5. Simpan
  return this.userAnswerRepository.create({
    selected: dto.selected,
    isCorrect,

    quiz: {
      connect: {
        id: dto.quizId,
      },
    },

    question: {
      connect: {
        id: dto.questionId,
      },
    },
  });
}

  async updateAnswer(
  id: string,
  dto: UpdateUserAnswerDto,
) {

  // Cari answer
  const answer =
    await this.userAnswerRepository.findById(id);

  if (!answer) {
    throw new NotFoundException(
      "Answer not found.",
    );
  }

  // Tidak ada perubahan
  if (dto.selected === undefined) {
    return answer;
  }

  // Ambil question
  const question =
    await this.questionRepository.findById(
      answer.questionId,
    );

  if (!question) {
    throw new NotFoundException(
      "Question not found.",
    );
  }

  // Hitung ulang
  const isCorrect =
    dto.selected === question.correctAnswer;

  return this.userAnswerRepository.update(
    id,
    {
      selected: dto.selected,
      isCorrect,
    },
  );
}

  async getAnswers(quizId: string) {
    return this.userAnswerRepository.findByQuiz(
      quizId,
    );
  }

  async deleteAnswer(id: string) {
    const answer =
      await this.userAnswerRepository.findById(id);

    if (!answer) {
      throw new NotFoundException(
        "Answer not found.",
      );
    }

    return this.userAnswerRepository.delete(id);
  }
}