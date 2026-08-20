import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/database/prisma/prisma.service";
import {
  Prisma,
  Difficulty,
  OptionLabel,
} from "src/generated";
import { AIQuestion } from "../question.types";

@Injectable()
export class QuestionRepository {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findAll() {
    return this.prisma.question.findMany({
      include: {
        topic: true,
        options: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findById(id: string) {
    return this.prisma.question.findUnique({
      where: {
        id,
      },
      include: {
        topic: true,
        options: true,
      },
    });
  }

  async findByTopic(topicId: string) {
    return this.prisma.question.findMany({
      where: {
        topicId,
      },
      include: {
        options: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findByDifficulty(
    difficulty: Difficulty,
  ) {
    return this.prisma.question.findMany({
      where: {
        difficulty,
      },
      include: {
        topic: true,
        options: true,
      },
    });
  }

  async findByTopicAndDifficulty(
    topicId: string,
    difficulty: Difficulty,
  ) {
    return this.prisma.question.findMany({
      where: {
        topicId,
        difficulty,
      },
      include: {
        options: true,
      },
    });
  }

  async findRandom(limit: number) {
    return this.prisma.question.findMany({
      include: {
        topic: true,
        options: true,
      },
      take: limit,
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findRandomByTopic(
    topicId: string,
    limit: number,
  ) {
    return this.prisma.question.findMany({
      where: {
        topicId,
      },
      include: {
        options: true,
      },
      take: limit,
    });
  }

  async findRandomByTopicAndDifficulty(
    topicId: string,
    difficulty: Difficulty,
    limit: number,
  ) {
    return this.prisma.question.findMany({
      where: {
        topicId,
        difficulty,
      },
      include: {
        options: true,
      },
      take: limit,
    });
  }

  async findByIdWithAnswers(id: string) {
    return this.prisma.question.findUnique({
      where: {
        id,
      },
      include: {
        topic: true,
        options: true,
        userAnswers: true,
      },
    });
  }

  async findTopicWithGrade(
    topicId: string,
  ) {
    return this.prisma.topic.findUnique({
      where: {
        id: topicId,
      },
      include: {
        grade: {
          include: {
            educationLevel: true,
          },
        },
      },
    });
  }

  async create(
    data: Prisma.QuestionCreateInput,
  ) {
    return this.prisma.question.create({
      data,
    });
  }

  async createManyWithOptions(
    topicId: string,
    questions: AIQuestion[],
  ) {
    return this.prisma.$transaction(
      questions.map((question) =>
        this.prisma.question.create({
          data: {
            topic: {
              connect: {
                id: topicId,
              },
            },
            difficulty:
              question.difficulty,
            question:
              question.question,
            explanation:
              question.explanation,
            correctAnswer:
              question.correctAnswer,
            options: {
              create:
                question.options.map(
                  (option) => ({
                    label:
                      option.label as OptionLabel,
                    content:
                      option.content,
                  }),
                ),
            },
          },
          include: {
            options: true,
          },
        }),
      ),
    );
  }

  async update(
    id: string,
    data: Prisma.QuestionUpdateInput,
  ) {
    return this.prisma.question.update({
      where: {
        id,
      },
      data,
    });
  }

  async delete(id: string) {
    return this.prisma.question.delete({
      where: {
        id,
      },
    });
  }
}