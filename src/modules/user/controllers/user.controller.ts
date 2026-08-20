import {
  Body,
  Controller,
  Delete,
  Get,
  Patch,
  Post,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";

import { JwtAuthGuard } from "src/modules/auth/guards/jwt-auth.guard";
import { CurrentUser } from "src/modules/auth/decorators/current-user.decorator";
import type { AuthenticatedUser } from "src/modules/auth/interfaces/jwt-payload.interface";

import { UserService } from "../services/user.service";
import { UpdateProfileDto } from "../dto/update-profile.dto";
import { ChangePasswordDto } from "../dto/change-password.dto";
import { avatarMulterOptions } from "../strategies/avatar.multer.config";


// @UseGuards di level Controller ini WAJIB - tanpa ini, endpoint di bawah
// bisa diakses siapa pun tanpa login. Ditambah, semua route sekarang
// pakai "me" (bukan :userId dari URL) supaya user CUMA BISA edit
// akunnya sendiri - userId selalu diambil dari token JWT yang valid,
// bukan dari input yang bisa dipalsukan siapa saja.
@UseGuards(JwtAuthGuard)
@Controller("users")
export class UserController {
  constructor(
    private readonly userService: UserService,
  ) {}

  @Get("me")
  getMyProfile(
    @CurrentUser()
    user: AuthenticatedUser,
  ) {
    return this.userService.getProfile(user.id);
  }

  @Patch("me")
  updateMyProfile(
    @CurrentUser()
    user: AuthenticatedUser,

    @Body()
    dto: UpdateProfileDto,
  ) {
    return this.userService.updateProfile(
      user.id,
      dto.username,
    );
  }

  // "avatar" di sini harus SAMA PERSIS dengan nama field yang dipakai
  // Android pas kirim multipart/form-data (lihat kode Android nanti).
  @Post("me/avatar")
  @UseInterceptors(FileInterceptor("avatar", avatarMulterOptions))
  uploadAvatar(
    @CurrentUser()
    user: AuthenticatedUser,

    @UploadedFile()
    file: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException(
        "File avatar tidak ditemukan.",
      );
    }

    // Path ini yang disimpan ke kolom "avatar" di database - bentuknya
    // path relatif, bukan full URL, karena base URL server bisa beda-beda
    // tiap environment (development/production).
    const avatarPath = `/uploads/avatars/${file.filename}`;

    return this.userService.changeAvatar(user.id, avatarPath);
  }

  @Patch("me/password")
  changeMyPassword(
    @CurrentUser()
    user: AuthenticatedUser,

    @Body()
    dto: ChangePasswordDto,
  ) {
    return this.userService.changePassword(
      user.id,
      dto.currentPassword,
      dto.newPassword,
    );
  }

  @Delete("me")
  deleteMyAccount(
    @CurrentUser()
    user: AuthenticatedUser,
  ) {
    return this.userService.deleteAccount(user.id);
  }
}