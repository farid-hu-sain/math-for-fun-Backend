import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma/prisma.service';
import { Prisma, QuizStatus } from 'src/generated';

@Injectable()
export class QuizSessionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.quizSession.findMany({
      include: {
        user: true,
        grade: true,
        result: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findById(id: string) {
    return this.prisma.quizSession.findUnique({
      where: {
        id,
      },

      include: {
        user: true,

        grade: true,

        questions: {
          include: {
            question: {
              include: {
                options: true,
              },
            },
          },
        },

        answers: true,

        result: true,
      },
    });
  }

  async findByUser(userId: string) {
    return this.prisma.quizSession.findMany({
      where: {
        userId,
      },
      include: {
        grade: true,
        result: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findActiveQuiz(userId: string) {
    return this.prisma.quizSession.findFirst({
      where: {
        userId,
        status: QuizStatus.IN_PROGRESS,
      },
      include: {
        grade: true,
      },
      orderBy: {
        startedAt: 'desc',
      },
    });
  }

  async findCompletedQuiz(userId: string) {
    return this.prisma.quizSession.findMany({
      where: {
        userId,
        status: QuizStatus.COMPLETED,
      },
      include: {
        grade: true,
        result: true,
      },
      orderBy: {
        finishedAt: 'desc',
      },
    });
  }

  async findByStatus(status: QuizStatus) {
    return this.prisma.quizSession.findMany({
      where: {
        status,
      },
      include: {
        user: true,
        grade: true,
      },
    });
  }

  async findQuizQuestion(quizId: string, questionId: string) {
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

  async findResumeQuiz(userId: string) {
    return this.prisma.quizSession.findFirst({
      where: {
        userId,
        status: QuizStatus.IN_PROGRESS,
      },
      include: {
        grade: true,

        questions: {
          include: {
            question: {
              include: {
                options: true,
              },
            },
          },
        },

        answers: true,
      },

      orderBy: {
        startedAt: 'desc',
      },
    });
  }

  async findHistory(userId: string, page = 1, limit = 10) {
    return this.prisma.quizSession.findMany({
      where: {
        userId,
        status: QuizStatus.COMPLETED,
      },

      include: {
        grade: true,
        result: true,
      },

      orderBy: {
        finishedAt: 'desc',
      },

      skip: (page - 1) * limit,

      take: limit,
    });
  }

  async create(data: Prisma.QuizSessionCreateInput) {
    return this.prisma.quizSession.create({
      data,
    });
  }

  async update(id: string, data: Prisma.QuizSessionUpdateInput) {
    return this.prisma.quizSession.update({
      where: {
        id,
      },
      data,
    });
  }

  async finishQuiz(id: string) {
    return this.prisma.quizSession.update({
      where: {
        id,
      },
      data: {
        status: QuizStatus.COMPLETED,
        finishedAt: new Date(),
      },
    });
  }

  async delete(id: string) {
    return this.prisma.quizSession.delete({
      where: {
        id,
      },
    });
  }

  async deleteWithRelations(id: string) {
    return this.prisma.$transaction([
      this.prisma.userAnswer.deleteMany({
        where: {
          quizId: id,
        },
      }),
      this.prisma.quizQuestion.deleteMany({
        where: {
          quizId: id,
        },
      }),
      this.prisma.quizSession.delete({
        where: {
          id,
        },
      }),
    ]);
  }
}
