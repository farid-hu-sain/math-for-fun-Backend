import { Injectable } from "@nestjs/common";

import { PrismaService } from "src/database/prisma/prisma.service";

import {
  Prisma,
  QuizStatus,
} from "src/generated";

@Injectable()
export class AnalyticsRepository {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  /*
   * ==========================================
   * ANALYTICS PER TOPIC
   * ==========================================
   */

  async findByUser(userId: string) {
    return this.prisma.analytics.findMany({
      where: {
        userId,
      },

      include: {
        topic: true,
      },

      orderBy: {
        mastery: "asc",
      },
    });
  }

  async findByTopic(topicId: string) {
    return this.prisma.analytics.findMany({
      where: {
        topicId,
      },

      include: {
        user: true,
      },

      orderBy: {
        mastery: "desc",
      },
    });
  }

  async findUserAnalytics(userId: string) {
    return this.prisma.analytics.findMany({
      where: {
        userId,
      },

      include: {
        topic: {
          include: {
            grade: {
              include: {
                educationLevel: true,
              },
            },
          },
        },
      },

      orderBy: [
        {
          topic: {
            grade: {
              name: "asc",
            },
          },
        },
        {
          mastery: "asc",
        },
      ],
    });
  }

  async findByUserAndTopic(
    userId: string,
    topicId: string,
  ) {
    return this.prisma.analytics.findUnique({
      where: {
        userId_topicId: {
          userId,
          topicId,
        },
      },
    });
  }

  async findWeakTopics(
    userId: string,
    limit = 5,
  ) {
    return this.prisma.analytics.findMany({
      where: {
        userId,
      },

      include: {
        topic: true,
      },

      orderBy: {
        mastery: "asc",
      },

      take: limit,
    });
  }

  async findStrongTopics(
    userId: string,
    limit = 5,
  ) {
    return this.prisma.analytics.findMany({
      where: {
        userId,
      },

      include: {
        topic: true,
      },

      orderBy: {
        mastery: "desc",
      },

      take: limit,
    });
  }

  async countTopics(userId: string) {
    return this.prisma.analytics.count({
      where: {
        userId,
      },
    });
  }

  async getAverageMastery(userId: string) {
    const result =
      await this.prisma.analytics.aggregate({
        where: {
          userId,
        },

        _avg: {
          mastery: true,
        },
      });

    return result._avg.mastery ?? 0;
  }

  async create(
    data: Prisma.AnalyticsCreateInput,
  ) {
    return this.prisma.analytics.create({
      data,
    });
  }

  async update(
    id: string,
    data: Prisma.AnalyticsUpdateInput,
  ) {
    return this.prisma.analytics.update({
      where: {
        id,
      },

      data,
    });
  }

  async delete(id: string) {
    return this.prisma.analytics.delete({
      where: {
        id,
      },
    });
  }

  /*
   * ==========================================
   * QUIZ AI ANALYSIS
   * ==========================================
   */

  /**
   * Mengambil quiz lengkap sebagai bahan analisis AI.
   *
   * Query ini sekaligus memastikan:
   * - quiz memang ada;
   * - quiz milik user yang sedang login;
   * - quiz sudah selesai.
   */
  async findQuizForAnalysis(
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

        result: true,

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

        analysis: true,
      },
    });
  }

  /**
   * Mengambil hasil AI analysis untuk satu quiz.
   *
   * Relasi quiz.userId diperiksa agar user tidak bisa
   * mengakses analysis milik user lain.
   */
  async findQuizAnalysis(
    userId: string,
    quizId: string,
  ) {
    return this.prisma.quizAnalysis.findFirst({
      where: {
        quizId,

        quiz: {
          userId,
        },
      },

      include: {
        quiz: {
          include: {
            grade: {
              include: {
                educationLevel: true,
              },
            },

            result: true,

            questions: {
              orderBy: {
                number: "asc",
              },

              include: {
                question: {
                  include: {
                    topic: true,
                  },
                },
              },
            },
          },
        },
      },
    });
  }

  /**
   * Mengambil analysis berdasarkan quizId tanpa relasi tambahan.
   *
   * Method ini cocok untuk mengecek apakah analysis sudah ada
   * sebelum memanggil provider AI.
   */
  async findQuizAnalysisByQuizId(
    quizId: string,
  ) {
    return this.prisma.quizAnalysis.findUnique({
      where: {
        quizId,
      },
    });
  }

  async createQuizAnalysis(
    data: Prisma.QuizAnalysisCreateInput,
  ) {
    return this.prisma.quizAnalysis.create({
      data,
    });
  }

  async updateQuizAnalysis(
    id: string,
    data: Prisma.QuizAnalysisUpdateInput,
  ) {
    return this.prisma.quizAnalysis.update({
      where: {
        id,
      },

      data,
    });
  }

  async deleteQuizAnalysis(id: string) {
    return this.prisma.quizAnalysis.delete({
      where: {
        id,
      },
    });
  }
}