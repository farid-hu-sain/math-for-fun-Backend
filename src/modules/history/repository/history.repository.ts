import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/database/prisma/prisma.service";
import { QuizStatus } from "src/generated";

@Injectable()
export class HistoryRepository {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findHistory(
    userId: string,
    page = 1,
    limit = 10,
  ) {
    return this.prisma.quizSession.findMany({
      where: {
        userId,
        status: QuizStatus.COMPLETED,
      },
      include: {
        grade: {
          include: {
            educationLevel: true,
          },
        },
        questions: {
          include: {
            question: {
              include: {
                topic: true,
              },
            },
          },
        },
        result: true,
      },
      orderBy: {
        finishedAt: "desc",
      },
      skip: (page - 1) * limit,
      take: limit,
    });
  }

  async findById(
    userId: string,
    quizId: string,
  ) {
    return this.prisma.quizSession.findFirst({
      where: {
        id: quizId,
        userId,
        status: QuizStatus.COMPLETED,
      },
      include: {
        grade: {
          include: {
            educationLevel: true,
          },
        },
        questions: {
          orderBy: {
            number: "asc",
          },
          include: {
            question: {
              include: {
                topic: true,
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

  async countHistory(userId: string) {
    return this.prisma.quizSession.count({
      where: {
        userId,
        status: QuizStatus.COMPLETED,
      },
    });
  }
}