import { Injectable } from "@nestjs/common";

import { PrismaService } from "src/database/prisma/prisma.service";
import { Prisma } from "src/generated";

@Injectable()
export class ProfileRepository {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findById(id: string) {
    return this.prisma.profile.findUnique({
      where: {
        id,
      },
      include: {
        user: true,
        favoriteGrade: true,
      },
    });
  }

  async findByUserId(userId: string) {
    return this.prisma.profile.findUnique({
      where: {
        userId,
      },
      include: {
        user: true,
        favoriteGrade: true,
      },
    });
  }

  async create(
    data: Prisma.ProfileCreateInput,
  ) {
    return this.prisma.profile.create({
      data,
    });
  }

  async update(
    id: string,
    data: Prisma.ProfileUpdateInput,
  ) {
    return this.prisma.profile.update({
      where: {
        id,
      },
      data,
    });
  }

  async recordQuizResult(
    userId: string,
    data: {
      totalQuestion: number;
      correct: number;
      wrong: number;
      score: number;
      duration: number;
    },
  ) {
    const profile =
      await this.prisma.profile.findUnique({
        where: {
          userId,
        },
      });

    if (!profile) {
      return null;
    }

    const highestScore =
      Math.max(
        profile.highestScore,
        data.score,
      );

    return this.prisma.profile.update({
      where: {
        userId,
      },
      data: {
        totalQuiz: {
          increment: 1,
        },

        totalQuestion: {
          increment: data.totalQuestion,
        },

        totalCorrect: {
          increment: data.correct,
        },

        totalWrong: {
          increment: data.wrong,
        },

        totalScore: {
          increment: data.score,
        },

        highestScore,

        totalStudyTime: {
          increment: data.duration,
        },

        lastStudyAt: new Date(),
      },
    });
  }

  async delete(id: string) {
    return this.prisma.profile.delete({
      where: {
        id,
      },
    });
  }
}