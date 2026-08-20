import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ConfigService } from "@nestjs/config";
import { ExtractJwt, Strategy } from "passport-jwt";

import {
  AccessTokenPayload,
  AuthenticatedUser,
} from "../interfaces/jwt-payload.interface";
import { AuthRepository } from "../repository/auth.repository";

@Injectable()
export class JwtStrategy extends PassportStrategy(
  Strategy,
) {
  constructor(
    config: ConfigService,
    private readonly authRepository:
      AuthRepository,
  ) {
    super({
      jwtFromRequest:
        ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey:
        config.getOrThrow<string>(
          'JWT_ACCESS_SECRET',
        ),
    });
  }

  async validate(
    payload: AccessTokenPayload,
  ): Promise<AuthenticatedUser> {
    if (payload.type !== 'access') {
      throw new UnauthorizedException(
        'Invalid access token.',
      );
    }

    const user =
      await this.authRepository.findById(
        payload.sub,
      );

    if (!user) {
      throw new UnauthorizedException(
        'User not found.',
      );
    }

    return {
      id: user.id,
      email: user.email,
      username: user.username,
      provider: user.provider,
    };
  }
}