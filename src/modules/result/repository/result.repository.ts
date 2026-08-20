import { Injectable } from "@nestjs/common";

import {
  Prisma,
  QuizStatus,
} from "src/generated";

import { PrismaService } from "src/database/prisma/prisma.service";

@Injectable()
export class ResultRepository {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findByQuiz(
    quizId: string,
  ) {
    return this.prisma.result.findUnique({
      where: {
        quizId,
      },
      include: {
        quiz: true,
      },
    });
  }

  async findByUser(
    userId: string,
  ) {
    return this.prisma.result.findMany({
      where: {
        quiz: {
          userId,
        },
      },

      include: {
        quiz: true,
      },

      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findById(
    id: string,
  ) {
    return this.prisma.result.findUnique({
      where: {
        id,
      },

      include: {
        quiz: true,
      },
    });
  }

  async findLatestByUser(
    userId: string,
  ) {
    return this.prisma.result.findFirst({
      where: {
        quiz: {
          userId,
        },
      },

      include: {
        quiz: true,
      },

      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findBestScoreByUser(
    userId: string,
  ) {
    return this.prisma.result.findFirst({
      where: {
        quiz: {
          userId,
        },
      },

      orderBy: {
        score: "desc",
      },
    });
  }

  async findHighestPercentageByUser(
    userId: string,
  ) {
    return this.prisma.result.findFirst({
      where: {
        quiz: {
          userId,
        },
      },

      orderBy: {
        percentage: "desc",
      },
    });
  }

  async findQuizSummary(
    quizId: string,
  ) {
    return this.prisma.quizSession.findUnique({
      where: {
        id: quizId,
      },

      include: {
        answers: {
          include: {
            question: {
              include: {
                options: true,
                topic: true,
              },
            },
          },
        },

        result: true,
      },
    });
  }

  // =====================================================
  // COMPLETE QUIZ + RESULT + PROFILE
  // =====================================================

  async completeQuizWithResultAndProfile(
    userId: string,
    data: {
      quizId: string;

      score: number;
      correct: number;
      wrong: number;
      percentage: number;

      duration: number;
      totalQuestion: number;

      finishedAt: Date;
    },
  ) {
    return this.prisma.$transaction(
      async (tx) => {

        // =================================================
        // PROFILE
        // =================================================

        const profile =
          await tx.profile.findUnique({
            where: {
              userId,
            },
          });

        if (!profile) {
          return null;
        }

        // =================================================
        // COMPLETE QUIZ
        //
        // updateMany sengaja dipakai supaya kita bisa
        // memastikan quiz masih IN_PROGRESS.
        //
        // Kalau request finish masuk 2x bersamaan,
        // request kedua tidak boleh menyelesaikan lagi.
        // =================================================

        const completed =
          await tx.quizSession.updateMany({
            where: {
              id: data.quizId,
              userId,
              status:
                QuizStatus.IN_PROGRESS,
            },

            data: {
              status:
                QuizStatus.COMPLETED,

              finishedAt:
                data.finishedAt,
            },
          });

        if (completed.count !== 1) {
          return null;
        }

        // =================================================
        // RESULT
        // =================================================

        const result =
          await tx.result.create({
            data: {
              score:
                data.score,

              correct:
                data.correct,

              wrong:
                data.wrong,

              percentage:
                data.percentage,

              duration:
                data.duration,

              quiz: {
                connect: {
                  id:
                    data.quizId,
                },
              },
            },
          });

        // =================================================
        // PROFILE STATISTICS
        // =================================================

        const newHighestScore =
          Math.max(
            profile.highestScore,
            data.score,
          );

        await tx.profile.update({
          where: {
            userId,
          },

          data: {
            totalQuiz: {
              increment: 1,
            },

            totalQuestion: {
              increment:
                data.totalQuestion,
            },

            totalCorrect: {
              increment:
                data.correct,
            },

            totalWrong: {
              increment:
                data.wrong,
            },

            totalScore: {
              increment:
                data.score,
            },

            highestScore:
              newHighestScore,

            totalStudyTime: {
              increment:
                data.duration,
            },

            lastStudyAt:
              data.finishedAt,
          },
        });

        return result;
      },
    );
  }

  async create(
    data: Prisma.ResultCreateInput,
  ) {
    return this.prisma.result.create({
      data,
    });
  }

  async update(
    id: string,
    data: Prisma.ResultUpdateInput,
  ) {
    return this.prisma.result.update({
      where: {
        id,
      },

      data,
    });
  }

  async delete(
    id: string,
  ) {
    return this.prisma.result.delete({
      where: {
        id,
      },
    });
  }
}