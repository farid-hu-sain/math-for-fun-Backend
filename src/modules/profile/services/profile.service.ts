import {
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { ProfileRepository } from "../repository/profile.repository";

@Injectable()
export class ProfileService {
  constructor(
    private readonly profileRepository:
      ProfileRepository,
  ) {}

  async getProfileStats(
    userId: string,
  ) {
    const profile =
      await this.profileRepository
        .findByUserId(
          userId,
        );

    if (!profile) {
      throw new NotFoundException(
        "Profile not found.",
      );
    }

    const accuracy =
      profile.totalQuestion > 0
        ? (
            profile.totalCorrect /
            profile.totalQuestion
          ) * 100
        : 0;

    const averageScore =
      profile.totalQuiz > 0
        ? profile.totalScore /
          profile.totalQuiz
        : 0;

    return {
      id: profile.id,

      totalQuiz:
        profile.totalQuiz,

      totalQuestion:
        profile.totalQuestion,

      totalCorrect:
        profile.totalCorrect,

      totalWrong:
        profile.totalWrong,

      accuracy:
        this.round(
          accuracy,
        ),

      averageScore:
        this.round(
          averageScore,
        ),

      highestScore:
        profile.highestScore,

      totalStudyTime:
        profile.totalStudyTime,

      currentStreak:
        profile.currentStreak,

      longestStreak:
        profile.longestStreak,

      lastStudyAt:
        profile.lastStudyAt,

      favoriteGrade:
        profile.favoriteGrade,
    };
  }

  async updateFavoriteGrade(
    userId: string,
    favoriteGradeId:
      string | null,
  ) {
    const profile =
      await this.profileRepository
        .findByUserId(
          userId,
        );

    if (!profile) {
      throw new NotFoundException(
        "Profile not found.",
      );
    }

    return this.profileRepository.update(
      profile.id,
      {
        favoriteGrade:
          favoriteGradeId
            ? {
                connect: {
                  id:
                    favoriteGradeId,
                },
              }
            : {
                disconnect:
                  true,
              },
      },
    );
  }

  private round(
    value: number,
  ) {
    return Math.round(
      value * 100,
    ) / 100;
  }
}