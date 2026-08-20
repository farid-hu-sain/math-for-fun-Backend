import {
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  UseGuards,
} from "@nestjs/common";

import { JwtAuthGuard } from "src/modules/auth/guards/jwt-auth.guard";
import { CurrentUser } from "src/modules/auth/decorators/current-user.decorator";

import { FavoriteService } from "../services/favorite.service";

interface AuthenticatedUser {
  id: string;
  email: string;
  username: string;
}

@Controller("favorites")
@UseGuards(JwtAuthGuard)
export class FavoriteController {
  constructor(
    private readonly favoriteService: FavoriteService,
  ) {}

  @Get()
  getFavorites(
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.favoriteService.getFavorites(
      user.id,
    );
  }

  @Get(":questionId/status")
  getFavoriteStatus(
    @CurrentUser() user: AuthenticatedUser,
    @Param("questionId", ParseUUIDPipe)
    questionId: string,
  ) {
    return this.favoriteService.getFavoriteStatus(
      user.id,
      questionId,
    );
  }

  @Post(":questionId")
  addFavorite(
    @CurrentUser() user: AuthenticatedUser,
    @Param("questionId", ParseUUIDPipe)
    questionId: string,
  ) {
    return this.favoriteService.addFavorite(
      user.id,
      questionId,
    );
  }

  @Delete(":questionId")
  removeFavorite(
    @CurrentUser() user: AuthenticatedUser,
    @Param("questionId", ParseUUIDPipe)
    questionId: string,
  ) {
    return this.favoriteService.removeFavorite(
      user.id,
      questionId,
    );
  }
}