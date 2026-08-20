import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma/prisma.service';



@Injectable()
export class PasswordResetRepository {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  create(data: {
    userId: string;
    otpHash: string;
    expiresAt: Date;
  }) {
    return this.prisma.passwordReset.create({
      data,
    });
  }

  findLatestActiveByUserId(userId: string) {
    return this.prisma.passwordReset.findFirst({
      where: {
        userId,
        usedAt: null,
        expiresAt: {
          gt: new Date(),
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  markUsed(id: string) {
    return this.prisma.passwordReset.update({
      where: {
        id,
      },
      data: {
        usedAt: new Date(),
      },
    });
  }

  deleteUnusedByUserId(userId: string) {
    return this.prisma.passwordReset.deleteMany({
      where: {
        userId,
        usedAt: null,
      },
    });
  }

  deleteExpired() {
    return this.prisma.passwordReset.deleteMany({
      where: {
        expiresAt: {
          lt: new Date(),
        },
      },
    });
  }
}