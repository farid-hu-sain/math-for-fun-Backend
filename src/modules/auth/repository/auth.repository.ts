import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma/prisma.service';
import { Prisma } from 'src/generated';

@Injectable()
export class AuthRepository {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  findByEmail(email: string) {
    return this.prisma.user.findFirst({
      where: {
        email,
        deletedAt: null,
      },
    });
  }

  findById(id: string) {
    return this.prisma.user.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });
  }

  createUserWithProfile(
    data: Omit<
      Prisma.UserCreateInput,
      'profile'
    >,
  ) {
    return this.prisma.user.create({
      data: {
        ...data,
        profile: {
          create: {},
        },
      },
    });
  }

  update(
    id: string,
    data: Prisma.UserUpdateInput,
  ) {
    return this.prisma.user.update({
      where: {
        id,
      },
      data,
    });
  }

  createRefreshSession(data: {
    userId: string;
    tokenHash: string;
    expiresAt: Date;
  }) {
    return this.prisma.refreshSession.create({
      data,
    });
  }

  findRefreshSession(
    sessionId: string,
  ) {
    return this.prisma.refreshSession.findFirst({
      where: {
        id: sessionId,
        revokedAt: null,
        expiresAt: {
          gt: new Date(),
        },
      },
      include: {
        user: true,
      },
    });
  }

  updateRefreshSession(
    sessionId: string,
    data: Prisma.RefreshSessionUpdateInput,
  ) {
    return this.prisma.refreshSession.update({
      where: {
        id: sessionId,
      },
      data,
    });
  }

  revokeRefreshSession(
    sessionId: string,
  ) {
    return this.prisma.refreshSession.updateMany({
      where: {
        id: sessionId,
        revokedAt: null,
      },
      data: {
        revokedAt: new Date(),
      },
    });
  }

  revokeAllUserSessions(
    userId: string,
  ) {
    return this.prisma.refreshSession.updateMany({
      where: {
        userId,
        revokedAt: null,
      },
      data: {
        revokedAt: new Date(),
      },
    });
  }
}