import {
  Body,
  Controller,
  Get,
  Patch,
  UseGuards,
} from "@nestjs/common";

import { JwtAuthGuard } from "src/modules/auth/guards/jwt-auth.guard";

import { CurrentUser } from "src/modules/auth/decorators/current-user.decorator";

import type {
  AuthenticatedUser,
} from "src/modules/auth/interfaces/jwt-payload.interface";

import { ProfileService } from "../services/profile.service";

import { UpdateFavoriteGradeDto } from "../dto/update-favorite-grade.dto";

@UseGuards(JwtAuthGuard)
@Controller("profiles")
export class ProfileController {
  constructor(
    private readonly profileService:
      ProfileService,
  ) {}

  @Get("me/statistics")
  getProfile(
    @CurrentUser()
    user: AuthenticatedUser,
  ) {
    return this.profileService
      .getProfileStats(
        user.id,
      );
  }

  @Patch("favorite-grade")
  updateFavoriteGrade(
    @CurrentUser()
    user: AuthenticatedUser,

    @Body()
    dto: UpdateFavoriteGradeDto,
  ) {
    return this.profileService
      .updateFavoriteGrade(
        user.id,
        dto.favoriteGradeId,
      );
  }
}