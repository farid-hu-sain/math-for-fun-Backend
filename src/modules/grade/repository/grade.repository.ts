import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma/prisma.service';
import { Prisma } from 'src/generated';

@Injectable()
export class GradeRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.grade.findMany({
      include: {
        educationLevel: true,
      },
      orderBy: [
        {
          educationLevel: {
            name: 'asc',
          },
        },
        {
          name: 'asc',
        },
      ],
    });
  }

  async findById(id: string) {
    return this.prisma.grade.findUnique({
      where: {
        id,
      },
      include: {
        educationLevel: true,
      },
    });
  }

  async findByEducationLevel(educationLevelId: string) {
    return this.prisma.grade.findMany({
      where: {
        educationLevelId,
      },
      orderBy: {
        name: 'asc',
      },
    });
  }

  async create(data: Prisma.GradeCreateInput) {
    return this.prisma.grade.create({
      data,
    });
  }

  async findByIdWithTopics(id: string) {
    return this.prisma.grade.findUnique({
      where: {
        id,
      },
      include: {
        topics: true,
      },
    });
  }

  async findAllWithTopics() {
    return this.prisma.grade.findMany({
      include: {
        topics: true,
        educationLevel: true,
      },
      orderBy: {
        name: 'asc',
      },
    });
  }

  async findByEducationLevelAndName(
  educationLevelId: string,
  name: number,
) {
  return this.prisma.grade.findFirst({
    where: {
      educationLevelId,
      name,
    },
  });
}

  async update(id: string, data: Prisma.GradeUpdateInput) {
    return this.prisma.grade.update({
      where: {
        id,
      },
      data,
    });
  }

  async delete(id: string) {
    return this.prisma.grade.delete({
      where: {
        id,
      },
    });
  }
}
