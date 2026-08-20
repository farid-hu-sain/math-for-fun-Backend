import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/database/prisma/prisma.service";
import { Prisma } from "src/generated";

@Injectable()
export class TopicRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.topic.findMany({
      include: {
        grade: true,
      },
      orderBy: [
        {
          grade: {
            name: "asc",
          },
        },
        {
          name: "asc",
        },
      ],
    });
  }

  async findById(id: string) {
    return this.prisma.topic.findUnique({
      where: {
        id,
      },
      include: {
        grade: true,
      },
    });
  }

  async findByName(name: string) {
    return this.prisma.topic.findFirst({
      where: {
        name,
      },
    });
  }

  async findByGrade(gradeId: string) {
    return this.prisma.topic.findMany({
      where: {
        gradeId,
      },
      orderBy: {
        name: "asc",
      },
    });
  }

  async findByGradeWithQuestions(gradeId: string) {
    return this.prisma.topic.findMany({
      where: {
        gradeId,
      },
      include: {
        questions: true,
      },
      orderBy: {
        name: "asc",
      },
    });
  }

  async findByIdWithQuestions(id: string) {
    return this.prisma.topic.findUnique({
      where: {
        id,
      },
      include: {
        questions: true,
      },
    });
  }

  async findByIdWithAnalytics(id: string) {
    return this.prisma.topic.findUnique({
      where: {
        id,
      },
      include: {
        analytics: true,
      },
    });
  }

  async findByGradeAndName(
  gradeId: string,
  name: string,
) {
  return this.prisma.topic.findFirst({
    where: {
      gradeId,
      name,
    },
  });
}

async findGradeWithEducationLevel(
  gradeId: string,
) {
  return this.prisma.grade.findUnique({
    where: {
      id: gradeId,
    },
    include: {
      educationLevel: true,
    },
  });
}

  async create(data: Prisma.TopicCreateInput) {
    return this.prisma.topic.create({
      data,
    });
  }

  

  async update(id: string, data: Prisma.TopicUpdateInput) {
    return this.prisma.topic.update({
      where: {
        id,
      },
      data,
    });
  }

  async delete(id: string) {
    return this.prisma.topic.delete({
      where: {
        id,
      },
    });
  }
}