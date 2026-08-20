import {
  Body,
  Controller,
  Post,
  UseGuards,
} from '@nestjs/common';

import {
  Throttle,
} from '@nestjs/throttler';

import { LoginDto } from '../dto/login.dto';
import { RegisterDto } from '../dto/register.dto';
import { GoogleLoginDto } from '../dto/google-login.dto';
import { RefreshTokenDto } from '../dto/refresh-token.dto';

import { ForgotPasswordDto } from '../dto/forgot-password.dto';
import { VerifyResetOtpDto } from '../dto/verify-reset-otp.dto';
import { ResetPasswordDto } from '../dto/reset-password.dto';

import { AuthService } from '../services/auth.service';

import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { CurrentUser } from '../decorators/current-user.decorator';

import type {
  AuthenticatedUser,
} from '../interfaces/jwt-payload.interface';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
  ) {}

  // =========================================================
  // LOGIN
  // =========================================================

  @Throttle({
    default: {
      limit: 5,
      ttl: 60_000,
    },
  })
  @Post('login')
  login(
    @Body() dto: LoginDto,
  ) {
    return this.authService.login(
      dto.email,
      dto.password,
    );
  }

  // =========================================================
  // REGISTER
  // =========================================================

  @Throttle({
    default: {
      limit: 5,
      ttl: 60_000,
    },
  })
  @Post('register')
  register(
    @Body() dto: RegisterDto,
  ) {
    return this.authService.register(
      dto.email,
      dto.username,
      dto.password,
    );
  }

  // =========================================================
  // GOOGLE LOGIN
  // =========================================================

  @Throttle({
    default: {
      limit: 5,
      ttl: 60_000,
    },
  })
  @Post('google')
  googleLogin(
    @Body() dto: GoogleLoginDto,
  ) {
    return this.authService.googleLogin(
      dto.idToken,
    );
  }

  // =========================================================
  // REFRESH TOKEN
  // =========================================================

  @Post('refresh')
  refresh(
    @Body() dto: RefreshTokenDto,
  ) {
    return this.authService.refreshToken(
      dto.refreshToken,
    );
  }

  // =========================================================
  // LOGOUT
  // =========================================================

  @UseGuards(JwtAuthGuard)
  @Post('logout')
  logout(
    @CurrentUser()
    user: AuthenticatedUser,
  ) {
    return this.authService.logout(
      user,
    );
  }

  // =========================================================
  // FORGOT PASSWORD
  // =========================================================

  @Throttle({
    default: {
      limit: 3,
      ttl: 60_000,
    },
  })
  @Post('forgot-password')
  forgotPassword(
    @Body()
    dto: ForgotPasswordDto,
  ) {
    return this.authService.forgotPassword(
      dto,
    );
  }

  // =========================================================
  // VERIFY RESET OTP
  // =========================================================

  @Throttle({
    default: {
      limit: 5,
      ttl: 60_000,
    },
  })
  @Post('verify-reset-otp')
  verifyResetOtp(
    @Body()
    dto: VerifyResetOtpDto,
  ) {
    return this.authService.verifyResetOtp(
      dto,
    );
  }

  // =========================================================
  // RESET PASSWORD
  // =========================================================

  @Throttle({
    default: {
      limit: 5,
      ttl: 60_000,
    },
  })
  @Post('reset-password')
  resetPassword(
    @Body()
    dto: ResetPasswordDto,
  ) {
    return this.authService.resetPassword(
      dto,
    );
  }
}