import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService, JwtSignOptions } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { randomInt } from 'crypto';

import { AuthProvider, User } from 'src/generated';
import { MailService } from 'src/mail/mail.service';


import { AuthRepository } from '../repository/auth.repository';
import { PasswordResetRepository } from '../repository/password-reset.repository';

import {
  AccessTokenPayload,
  AuthenticatedUser,
  RefreshTokenPayload,
} from '../interfaces/jwt-payload.interface';

import { verifyGoogleIdToken } from './google-verifier';

import { ForgotPasswordDto } from '../dto/forgot-password.dto';
import { VerifyResetOtpDto } from '../dto/verify-reset-otp.dto';
import { UserRepository } from 'src/modules/user/repository/user.repository';
import { ResetPasswordDto } from '../dto/reset-password.dto';


interface PasswordResetTokenPayload {
  sub: string;
  purpose: 'password-reset';
}

@Injectable()
export class AuthService {
  private readonly saltRounds = 12;
  private readonly resetOtpExpiryMinutes = 10;

  constructor(
    private readonly authRepository: AuthRepository,
    private readonly userRepository: UserRepository,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
    private readonly passwordResetRepository: PasswordResetRepository,
    private readonly mailService: MailService,
  ) {}

  // =========================================================
  // REGISTER
  // =========================================================

  async register(
    email: string,
    username: string,
    password: string,
  ) {
    const normalizedEmail = this.normalizeEmail(email);

    const existing =
      await this.authRepository.findByEmail(normalizedEmail);

    if (existing) {
      throw new BadRequestException(
        'Email already registered.',
      );
    }

    const hashedPassword = await bcrypt.hash(
      password,
      this.saltRounds,
    );

    const user =
      await this.authRepository.createUserWithProfile({
        email: normalizedEmail,
        username: username.trim(),
        password: hashedPassword,
        provider: AuthProvider.EMAIL,
      });

    const tokens =
      await this.createSessionTokens(user);

    return {
      ...tokens,
      user: this.sanitize(user),
    };
  }

  // =========================================================
  // LOGIN
  // =========================================================

  async login(
    email: string,
    password: string,
  ) {
    const user = await this.validateUser(
      this.normalizeEmail(email),
      password,
    );

    const tokens =
      await this.createSessionTokens(user);

    return {
      ...tokens,
      user: this.sanitize(user),
    };
  }

  async validateUser(
    email: string,
    password: string,
  ) {
    const user =
      await this.authRepository.findByEmail(email);

    if (!user) {
      throw new UnauthorizedException(
        'Invalid email or password.',
      );
    }

    if (!user.password) {
      throw new UnauthorizedException(
        'Please login using Google.',
      );
    }

    const valid = await bcrypt.compare(
      password,
      user.password,
    );

    if (!valid) {
      throw new UnauthorizedException(
        'Invalid email or password.',
      );
    }

    return user;
  }

  // =========================================================
  // GOOGLE LOGIN
  // =========================================================

  async googleLogin(idToken: string) {
    const clientId =
      this.config.getOrThrow<string>(
        'GOOGLE_CLIENT_ID',
      );

    let payload;

    try {
      payload = await verifyGoogleIdToken(
        idToken,
        clientId,
      );
    } catch {
      throw new UnauthorizedException(
        'Invalid Google token.',
      );
    }

    const email =
      this.normalizeEmail(payload.email!);

    let user =
      await this.authRepository.findByEmail(email);

    if (!user) {
      user =
        await this.authRepository.createUserWithProfile({
          email,
          username:
            payload.name?.trim() ||
            email.split('@')[0],
          avatar:
            payload.picture ?? undefined,
          provider: AuthProvider.GOOGLE,
        });
    }

    const tokens =
      await this.createSessionTokens(user);

    return {
      ...tokens,
      user: this.sanitize(user),
    };
  }

  // =========================================================
  // REFRESH TOKEN
  // =========================================================

  async refreshToken(refreshToken: string) {
    let payload: RefreshTokenPayload;

    try {
      payload =
        await this.jwtService.verifyAsync<RefreshTokenPayload>(
          refreshToken,
          {
            secret: this.getRefreshSecret(),
          },
        );
    } catch {
      throw new UnauthorizedException(
        'Invalid or expired refresh token.',
      );
    }

    if (
      payload.type !== 'refresh' ||
      !payload.sid
    ) {
      throw new UnauthorizedException(
        'Invalid refresh token.',
      );
    }

    const session =
      await this.authRepository.findRefreshSession(
        payload.sid,
      );

    if (!session) {
      throw new UnauthorizedException(
        'Refresh session not found.',
      );
    }

    if (session.user.deletedAt) {
      throw new UnauthorizedException(
        'User not found.',
      );
    }

    const tokenMatches = await bcrypt.compare(
      refreshToken,
      session.tokenHash,
    );

    if (!tokenMatches) {
      await this.authRepository.revokeRefreshSession(
        session.id,
      );

      throw new UnauthorizedException(
        'Invalid refresh token.',
      );
    }

    return this.rotateRefreshSession(
      session.user,
      session.id,
    );
  }

  // =========================================================
  // LOGOUT
  // =========================================================

  async logout(
    user: AuthenticatedUser,
    sessionId?: string,
  ) {
    if (sessionId) {
      await this.authRepository.revokeRefreshSession(
        sessionId,
      );
    } else {
      await this.authRepository.revokeAllUserSessions(
        user.id,
      );
    }

    return {
      message: 'Logged out successfully.',
    };
  }

  // =========================================================
  // FORGOT PASSWORD
  // =========================================================

  async forgotPassword(dto: ForgotPasswordDto) {
    const normalizedEmail =
      this.normalizeEmail(dto.email);

    /*
     * Jangan memberikan response berbeda antara email
     * terdaftar dan tidak terdaftar.
     *
     * Ini untuk mencegah account enumeration.
     */
    const genericResponse = {
      message:
        'Jika email terdaftar, kode reset password akan dikirim.',
    };

    const user =
      await this.authRepository.findByEmail(
        normalizedEmail,
      );

    if (!user) {
      return genericResponse;
    }

    /*
     * Account Google yang belum punya password lokal
     * tidak menggunakan forgot-password email/password.
     */
    if (!user.password) {
      return genericResponse;
    }

    /*
     * Hapus OTP lama yang masih aktif supaya hanya
     * OTP terbaru yang bisa digunakan.
     */
    await this.passwordResetRepository.deleteUnusedByUserId(
      user.id,
    );

    const otp = this.generateOtp();

    const otpHash = await bcrypt.hash(
      otp,
      this.saltRounds,
    );

    const expiresAt = new Date(
      Date.now() +
        this.resetOtpExpiryMinutes *
          60 *
          1000,
    );

    await this.passwordResetRepository.create({
      userId: user.id,
      otpHash,
      expiresAt,
    });

    /*
     * OTP asli hanya dikirim lewat email.
     * Database hanya menyimpan hash.
     */
    await this.mailService.sendPasswordResetOtp(
      user.email,
      otp,
    );

    return genericResponse;
  }

  // =========================================================
  // VERIFY RESET OTP
  // =========================================================

  async verifyResetOtp(
    dto: VerifyResetOtpDto,
  ) {
    const normalizedEmail =
      this.normalizeEmail(dto.email);

    const user =
      await this.authRepository.findByEmail(
        normalizedEmail,
      );

    if (!user || !user.password) {
      throw new BadRequestException(
        'Kode OTP tidak valid atau sudah kedaluwarsa.',
      );
    }

    const passwordReset =
      await this.passwordResetRepository.findLatestActiveByUserId(
        user.id,
      );

    if (!passwordReset) {
      throw new BadRequestException(
        'Kode OTP tidak valid atau sudah kedaluwarsa.',
      );
    }

    const otpValid = await bcrypt.compare(
      dto.otp,
      passwordReset.otpHash,
    );

    if (!otpValid) {
      throw new BadRequestException(
        'Kode OTP tidak valid atau sudah kedaluwarsa.',
      );
    }

    /*
     * OTP hanya boleh dipakai sekali.
     */
    await this.passwordResetRepository.markUsed(
      passwordReset.id,
    );

    /*
     * Setelah OTP berhasil diverifikasi,
     * FE tidak perlu mengirim OTP lagi.
     *
     * FE akan menerima resetToken sementara.
     */
    const resetToken =
      await this.jwtService.signAsync<PasswordResetTokenPayload>(
        {
          sub: user.id,
          purpose: 'password-reset',
        },
        {
          secret:
            this.getPasswordResetSecret(),
          expiresIn:
            this.getPasswordResetExpiresIn(),
        },
      );

    return {
      message: 'OTP berhasil diverifikasi.',
      resetToken,
    };
  }

  // =========================================================
  // RESET PASSWORD
  // =========================================================

  async resetPassword(
    dto: ResetPasswordDto,
  ) {
    let payload: PasswordResetTokenPayload;

    try {
      payload =
        await this.jwtService.verifyAsync<PasswordResetTokenPayload>(
          dto.resetToken,
          {
            secret:
              this.getPasswordResetSecret(),
          },
        );
    } catch {
      throw new BadRequestException(
        'Token reset password tidak valid atau sudah kedaluwarsa.',
      );
    }

    if (
      payload.purpose !== 'password-reset'
    ) {
      throw new BadRequestException(
        'Token reset password tidak valid.',
      );
    }

    const user =
      await this.userRepository.findById(
        payload.sub,
      );

    if (!user) {
      throw new BadRequestException(
        'Token reset password tidak valid.',
      );
    }

    /*
     * Google-only account seharusnya tidak pernah bisa
     * mendapatkan reset token dari forgotPassword().
     */
    if (!user.password) {
      throw new BadRequestException(
        'Akun ini menggunakan login Google.',
      );
    }

    /*
     * Hindari password baru sama dengan password lama.
     */
    const samePassword = await bcrypt.compare(
      dto.newPassword,
      user.password,
    );

    if (samePassword) {
      throw new BadRequestException(
        'Password baru tidak boleh sama dengan password lama.',
      );
    }

    const hashedPassword = await bcrypt.hash(
      dto.newPassword,
      this.saltRounds,
    );

    await this.userRepository.updatePassword(
      user.id,
      hashedPassword,
    );

    /*
     * Bersihkan request reset lain milik user.
     */
    await this.passwordResetRepository.deleteUnusedByUserId(
      user.id,
    );

    /*
     * Security:
     * setelah password berubah, revoke seluruh refresh
     * session supaya device yang sebelumnya login harus
     * melakukan login kembali.
     */
    await this.authRepository.revokeAllUserSessions(
      user.id,
    );

    return {
      message:
        'Password berhasil diubah. Silakan login kembali.',
    };
  }

  // =========================================================
  // SESSION TOKEN
  // =========================================================

  private async createSessionTokens(
    user: User,
  ) {
    const temporarySession =
      await this.authRepository.createRefreshSession({
        userId: user.id,
        tokenHash: 'pending',
        expiresAt:
          this.getRefreshExpiryDate(),
      });

    const tokens = await this.signTokens(
      user.id,
      temporarySession.id,
    );

    const tokenHash = await bcrypt.hash(
      tokens.refreshToken,
      this.saltRounds,
    );

    await this.authRepository.updateRefreshSession(
      temporarySession.id,
      {
        tokenHash,
      },
    );

    return tokens;
  }

  private async rotateRefreshSession(
    user: User,
    sessionId: string,
  ) {
    const tokens = await this.signTokens(
      user.id,
      sessionId,
    );

    const tokenHash = await bcrypt.hash(
      tokens.refreshToken,
      this.saltRounds,
    );

    await this.authRepository.updateRefreshSession(
      sessionId,
      {
        tokenHash,
        expiresAt:
          this.getRefreshExpiryDate(),
      },
    );

    return tokens;
  }

  private async signTokens(
    userId: string,
    sessionId: string,
  ) {
    const accessPayload: AccessTokenPayload = {
      sub: userId,
      type: 'access',
    };

    const refreshPayload: RefreshTokenPayload = {
      sub: userId,
      sid: sessionId,
      type: 'refresh',
    };

    const accessExpiresIn =
      this.config.get<string>(
        'JWT_ACCESS_EXPIRES_IN',
        '15m',
      ) as JwtSignOptions['expiresIn'];

    const refreshExpiresIn =
      this.config.get<string>(
        'JWT_REFRESH_EXPIRES_IN',
        '30d',
      ) as JwtSignOptions['expiresIn'];

    const [accessToken, refreshToken] =
      await Promise.all([
        this.jwtService.signAsync(
          accessPayload,
          {
            secret:
              this.getAccessSecret(),
            expiresIn:
              accessExpiresIn,
          },
        ),

        this.jwtService.signAsync(
          refreshPayload,
          {
            secret:
              this.getRefreshSecret(),
            expiresIn:
              refreshExpiresIn,
          },
        ),
      ]);

    return {
      accessToken,
      refreshToken,
    };
  }

  // =========================================================
  // HELPERS
  // =========================================================

  private generateOtp(): string {
    return randomInt(
      100000,
      1000000,
    ).toString();
  }

  private sanitize(user: User) {
    const {
      password,
      deletedAt,
      ...safe
    } = user;

    return safe;
  }

  private normalizeEmail(
    email: string,
  ) {
    return email
      .trim()
      .toLowerCase();
  }

  private getAccessSecret() {
    return this.config.getOrThrow<string>(
      'JWT_ACCESS_SECRET',
    );
  }

  private getRefreshSecret() {
    return this.config.getOrThrow<string>(
      'JWT_REFRESH_SECRET',
    );
  }

  private getPasswordResetSecret() {
    return this.config.getOrThrow<string>(
      'PASSWORD_RESET_JWT_SECRET',
    );
  }

  private getPasswordResetExpiresIn(): JwtSignOptions['expiresIn'] {
    return this.config.get<string>(
      'PASSWORD_RESET_JWT_EXPIRES_IN',
      '10m',
    ) as JwtSignOptions['expiresIn'];
  }

  private getRefreshExpiryDate() {
    const days = 30;

    return new Date(
      Date.now() +
        days *
          24 *
          60 *
          60 *
          1000,
    );
  }
}