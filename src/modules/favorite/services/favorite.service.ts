import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { FavoriteRepository } from "../repository/favorite.repository";

@Injectable()
export class FavoriteService {
  constructor(
    private readonly favoriteRepository: FavoriteRepository,
  ) {}

  async getFavorites(userId: string) {
    const favorites =
      await this.favoriteRepository.findByUser(
        userId,
      );

    return favorites.map((favorite) => ({
      createdAt: favorite.createdAt,
      question: favorite.question,
    }));
  }

  async addFavorite(
    userId: string,
    questionId: string,
  ) {
    const question =
      await this.favoriteRepository.findQuestionById(
        questionId,
      );

    if (!question) {
      throw new NotFoundException(
        "Question not found.",
      );
    }

    const exists =
      await this.favoriteRepository.isFavorite(
        userId,
        questionId,
      );

    if (exists) {
      throw new ConflictException(
        "Question is already in favorites.",
      );
    }

    return this.favoriteRepository.create(
      userId,
      questionId,
    );
  }

  async removeFavorite(
    userId: string,
    questionId: string,
  ) {
    const favorite =
      await this.favoriteRepository.findByUserAndQuestion(
        userId,
        questionId,
      );

    if (!favorite) {
      throw new NotFoundException(
        "Favorite not found.",
      );
    }

    await this.favoriteRepository.delete(
      userId,
      questionId,
    );

    return {
      message: "Question removed from favorites.",
      questionId,
    };
  }

  async getFavoriteStatus(
    userId: string,
    questionId: string,
  ) {
    const isFavorite =
      await this.favoriteRepository.isFavorite(
        userId,
        questionId,
      );

    return {
      questionId,
      isFavorite,
    };
  }
}