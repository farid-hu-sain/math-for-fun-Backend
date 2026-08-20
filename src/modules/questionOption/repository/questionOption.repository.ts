import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/database/prisma/prisma.service";
import { Prisma, OptionLabel } from "src/generated";

@Injectable()
export class QuestionOptionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByQuestion(questionId: string) {
    return this.prisma.questionOption.findMany({
      where: {
        questionId,
      },
      orderBy: {
        label: "asc",
      },
    });
  }

  async findById(id: string) {
    return this.prisma.questionOption.findUnique({
      where: {
        id,
      },
    });
  }

  async findByQuestionAndLabel(
    questionId: string,
    label: OptionLabel,
  ) {
    return this.prisma.questionOption.findFirst({
      where: {
        questionId,
        label,
      },
    });
  }

  async create(data: Prisma.QuestionOptionCreateInput) {
    return this.prisma.questionOption.create({
      data,
    });
  }

  async createMany(data: Prisma.QuestionOptionCreateManyInput[]) {
    return this.prisma.questionOption.createMany({
      data,
    });
  }

  async update(id: string, data: Prisma.QuestionOptionUpdateInput) {
    return this.prisma.questionOption.update({
      where: {
        id,
      },
      data,
    });
  }

  async delete(id: string) {
    return this.prisma.questionOption.delete({
      where: {
        id,
      },
    });
  }

  async deleteByQuestion(questionId: string) {
    return this.prisma.questionOption.deleteMany({
      where: {
        questionId,
      },
    });
  }
}