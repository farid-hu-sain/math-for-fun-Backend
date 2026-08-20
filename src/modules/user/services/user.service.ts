import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from "@nestjs/common";
import * as bcrypt from "bcrypt";

import { UserRepository } from "../repository/user.repository";

@Injectable()
export class UserService {
  constructor(
    private readonly userRepository: UserRepository,
  ) {}

  async getProfile(userId: string) {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new NotFoundException("User not found");
    }

    return user;
  }

  async updateProfile(
    userId: string,
    username: string,
  ) {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new NotFoundException("User not found");
    }

    if (username !== user.username) {
      const exists = await this.userRepository.findByUsername(
        username,
      );

      if (exists) {
        throw new ConflictException(
          "Username already exists",
        );
      }
    }

    return this.userRepository.update(userId, {
      username,
    });
  }

  async changeAvatar(
    userId: string,
    avatar: string,
  ) {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new NotFoundException("User not found");
    }

    return this.userRepository.update(userId, {
      avatar,
    });
  }

  async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string,
  ) {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new NotFoundException("User not found");
    }

    if (!user.password) {
      throw new BadRequestException(
        "This account uses OAuth login.",
      );
    }

    const isMatch = await bcrypt.compare(
      currentPassword,
      user.password,
    );

    if (!isMatch) {
      throw new BadRequestException(
        "Current password is incorrect.",
      );
    }

    const hashedPassword = await bcrypt.hash(
      newPassword,
      10,
    );

    return this.userRepository.update(userId, {
      password: hashedPassword,
    });
  }

  async deleteAccount(userId: string) {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new NotFoundException("User not found");
    }

    await this.userRepository.delete(userId);

    return {
      message: "Account deleted successfully.",
    };
  }
}