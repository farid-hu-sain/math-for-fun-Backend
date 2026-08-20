import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/database/prisma/prisma.service";
import { Prisma } from "src/generated";

@Injectable()
export class UserAnswerRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByQuiz(quizId: string) {
    return this.prisma.userAnswer.findMany({
      where: {
        quizId,
      },
      include: {
        question: {
          include: {
            options: true,
            topic: true,
          },
        },
      },
      orderBy: {
        createdAt: "asc",
      },
    });
  }

  async findByQuestion(questionId: string) {
    return this.prisma.userAnswer.findMany({
      where: {
        questionId,
      },
      include: {
        quiz: true,
      },
    });
  }

  async findByUser(userId: string) {
    return this.prisma.userAnswer.findMany({
      where: {
        quiz: {
          userId,
        },
      },
      include: {
        question: {
          include: {
            topic: true,
          },
        },
        quiz: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findByQuizAndQuestion(
    quizId: string,
    questionId: string,
  ) {
    return this.prisma.userAnswer.findFirst({
      where: {
        quizId,
        questionId,
      },
    });
  }

  async findById(id: string) {
  return this.prisma.userAnswer.findUnique({
    where: {
      id,
    },
    include: {
      question: true,
      quiz: true,
    },
  });
}

  async countCorrectByQuiz(quizId: string) {
    return this.prisma.userAnswer.count({
      where: {
        quizId,
        isCorrect: true,
      },
    });
  }

  async countWrongByQuiz(quizId: string) {
    return this.prisma.userAnswer.count({
      where: {
        quizId,
        isCorrect: false,
      },
    });
  }

  async create(data: Prisma.UserAnswerCreateInput) {
    return this.prisma.userAnswer.create({
      data,
    });
  }

  async createMany(data: Prisma.UserAnswerCreateManyInput[]) {
    return this.prisma.userAnswer.createMany({
      data,
    });
  }

  async update(id: string, data: Prisma.UserAnswerUpdateInput) {
    return this.prisma.userAnswer.update({
      where: {
        id,
      },
      data,
    });
  }

  async delete(id: string) {
    return this.prisma.userAnswer.delete({
      where: {
        id,
      },
    });
  }

  async deleteByQuiz(quizId: string) {
    return this.prisma.userAnswer.deleteMany({
      where: {
        quizId,
      },
    });
  }
}