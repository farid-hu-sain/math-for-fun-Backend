import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import {
  ConfigModule,
  ConfigService,
} from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';

import { PrismaModule } from 'src/database/prisma/prisma.module';
import { MailModule } from 'src/mail/mail.module';

import { UserModule } from 'src/modules/user/user.module';

import { AuthController } from './controllers/auth.controller';

import { AuthService } from './services/auth.service';

import { AuthRepository } from './repository/auth.repository';
import { PasswordResetRepository } from './repository/password-reset.repository';

import { JwtStrategy } from './strategies/jwt.strategy';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Module({
  imports: [
    PrismaModule,
    MailModule,
    UserModule,

    PassportModule.register({
      defaultStrategy: 'jwt',
    }),

    ConfigModule,

    JwtModule.registerAsync({
      imports: [
        ConfigModule,
      ],

      inject: [
        ConfigService,
      ],

      useFactory: (
        config: ConfigService,
      ) => {
        return {
          secret:
            config.getOrThrow<string>(
              'JWT_ACCESS_SECRET',
            ),
        };
      },
    }),
  ],

  controllers: [
    AuthController,
  ],

  providers: [
    AuthRepository,
    PasswordResetRepository,
    AuthService,
    JwtStrategy,
    JwtAuthGuard,
  ],

  exports: [
    AuthService,
    JwtAuthGuard,
  ],
})
export class AuthModule {}