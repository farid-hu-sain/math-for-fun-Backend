import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/database/prisma/prisma.service";

@Injectable()
export class FavoriteRepository {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  findByUser(userId: string) {
    return this.prisma.favorite.findMany({
      where: {
        userId,
      },
      select: {
        createdAt: true,
        question: {
          select: {
            id: true,
            question: true,
            explanation: true,
            correctAnswer: true,
            difficulty: true,
            topic: {
              select: {
                id: true,
                name: true,
              },
            },
            options: {
              select: {
                id: true,
                label: true,
                content: true,
              },
              orderBy: {
                label: "asc",
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  findQuestionById(questionId: string) {
    return this.prisma.question.findUnique({
      where: {
        id: questionId,
      },
      select: {
        id: true,
      },
    });
  }

  findByUserAndQuestion(
    userId: string,
    questionId: string,
  ) {
    return this.prisma.favorite.findUnique({
      where: {
        userId_questionId: {
          userId,
          questionId,
        },
      },
    });
  }

  async isFavorite(
    userId: string,
    questionId: string,
  ) {
    const favorite =
      await this.prisma.favorite.findUnique({
        where: {
          userId_questionId: {
            userId,
            questionId,
          },
        },
        select: {
          userId: true,
        },
      });

    return favorite !== null;
  }

  countByUser(userId: string) {
    return this.prisma.favorite.count({
      where: {
        userId,
      },
    });
  }

  create(
    userId: string,
    questionId: string,
  ) {
    return this.prisma.favorite.create({
      data: {
        userId,
        questionId,
      },
      select: {
        createdAt: true,
        question: {
          select: {
            id: true,
            question: true,
            explanation: true,
            correctAnswer: true,
            difficulty: true,
            topic: {
              select: {
                id: true,
                name: true,
              },
            },
            options: {
              select: {
                id: true,
                label: true,
                content: true,
              },
              orderBy: {
                label: "asc",
              },
            },
          },
        },
      },
    });
  }

  delete(
    userId: string,
    questionId: string,
  ) {
    return this.prisma.favorite.delete({
      where: {
        userId_questionId: {
          userId,
          questionId,
        },
      },
    });
  }

  deleteAllByUser(userId: string) {
    return this.prisma.favorite.deleteMany({
      where: {
        userId,
      },
    });
  }
}