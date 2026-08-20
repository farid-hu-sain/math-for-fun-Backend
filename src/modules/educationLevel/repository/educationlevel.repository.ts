import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/database/prisma/prisma.service";
import { Prisma } from "src/generated";

@Injectable()
export class EducationLevelRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.educationLevel.findMany({
      orderBy: {
        createdAt: "asc",
      },
    });
  }

  async findById(id: string) {
    return this.prisma.educationLevel.findUnique({
      where: {
        id,
      },
    });
  }

  async findByName(name: string) {
    return this.prisma.educationLevel.findUnique({
      where: {
        name,
      },
    });
  }

  async findAllWithGrades() {
  return this.prisma.educationLevel.findMany({
    include: {
      grades: true,
    },
    orderBy: {
      createdAt: "asc",
    },
  });
}

  async create(data: Prisma.EducationLevelCreateInput) {
    return this.prisma.educationLevel.create({
      data,
    });
  }

  async update(id: string, data: Prisma.EducationLevelUpdateInput) {
    return this.prisma.educationLevel.update({
      where: {
        id,
      },
      data,
    });
  }

  async delete(id: string) {
    return this.prisma.educationLevel.delete({
      where: {
        id,
      },
    });
  }
}