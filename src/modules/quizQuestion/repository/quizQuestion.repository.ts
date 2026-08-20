import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma/prisma.service';
import { Prisma } from 'src/generated';

@Injectable()
export class QuizQuestionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByQuiz(quizId: string) {
    return this.prisma.quizQuestion.findMany({
      where: {
        quizId,
      },
      include: {
        question: {
          include: {
            topic: true,
            options: true,
          },
        },
      },
      orderBy: {
        number: 'asc',
      },
    });
  }

  async findQuizQuestion(
  quizId: string,
  questionId: string,
) {
  return this.prisma.quizQuestion.findUnique({
    where: {
      quizId_questionId: {
        quizId,
        questionId,
      },
    },
    include: {
      question: {
        include: {
          options: true,
        },
      },
    },
  });
}

  async findByQuizAndQuestion(
  quizId: string,
  questionId: string,
) {
  return this.prisma.quizQuestion.findUnique({
    where: {
      quizId_questionId: {
        quizId,
        questionId,
      },
    },
    include: {
      question: {
        include: {
          options: true,
        },
      },
    },
  });
}

  async findByQuizAndNumber(quizId: string, number: number) {
    return this.prisma.quizQuestion.findFirst({
      where: {
        quizId,
        number,
      },
      include: {
        question: {
          include: {
            options: true,
            topic: true,
          },
        },
      },
    });
  }

  async countByQuiz(quizId: string) {
    return this.prisma.quizQuestion.count({
      where: {
        quizId,
      },
    });
  }

  async existsByQuiz(quizId: string) {
    const count = await this.prisma.quizQuestion.count({
      where: {
        quizId,
      },
    });

    return count > 0;
  }

  async createQuizQuestions(quizId: string, questionIds: string[]) {
    return this.prisma.quizQuestion.createMany({
      data: questionIds.map((questionId, index) => ({
        quizId,
        questionId,
        number: index + 1,
      })),
    });
  }

  async create(data: Prisma.QuizQuestionCreateInput) {
    return this.prisma.quizQuestion.create({
      data,
    });
  }

  async createMany(data: Prisma.QuizQuestionCreateManyInput[]) {
    return this.prisma.quizQuestion.createMany({
      data,
    });
  }

  async delete(quizId: string, questionId: string) {
    return this.prisma.quizQuestion.delete({
      where: {
        quizId_questionId: {
          quizId,
          questionId,
        },
      },
    });
  }

  async deleteByQuiz(quizId: string) {
    return this.prisma.quizQuestion.deleteMany({
      where: {
        quizId,
      },
    });
  }
}
