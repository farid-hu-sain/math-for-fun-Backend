import { Injectable } from "@nestjs/common";

import { PrismaService } from "src/database/prisma/prisma.service";

import {
  Prisma,
  TutorLevelMatch,
  TutorLearningGoal,
  TutorMessageRole,
  TutorTopicSource,
  TutorUnderstandingLevel,
  TutorValidationAction,
} from "src/generated";

interface CreateTutorTopicInput {
  educationLevelId: string;
  gradeId: string;
  name: string;
  normalizedName: string;
  description?: string | null;
  minimumEducationLevel?: string | null;
  minimumGrade?: number | null;
  maximumGrade?: number | null;
  prerequisites?: string[];
  source?: TutorTopicSource;
}

interface CreateTutorSessionInput {
  userId: string;
  educationLevelId: string;
  gradeId: string;
  tutorTopicId?: string | null;
  customTopic?: string | null;
  normalizedTopic: string;
  title: string;
  learningGoal: TutorLearningGoal;
  understandingLevel: TutorUnderstandingLevel;
  levelMatch: TutorLevelMatch;
  validationAction: TutorValidationAction;
  validationMessage?: string | null;
  recommendedLevel?: string | null;
  recommendedGrade?: number | null;
  prerequisites?: string[];
}

@Injectable()
export class TutorRepository {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  // =========================================================
  // EDUCATION LEVEL DAN GRADE
  // =========================================================

  findEducationLevelById(
    educationLevelId: string,
  ) {
    return this.prisma.educationLevel.findUnique({
      where: {
        id: educationLevelId,
      },
      select: {
        id: true,
        name: true,
      },
    });
  }

  findGradeById(
    gradeId: string,
  ) {
    return this.prisma.grade.findUnique({
      where: {
        id: gradeId,
      },
      select: {
        id: true,
        name: true,
        educationLevelId: true,
        educationLevel: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  findGradeForEducationLevel(
    educationLevelId: string,
    gradeId: string,
  ) {
    return this.prisma.grade.findFirst({
      where: {
        id: gradeId,
        educationLevelId,
      },
      select: {
        id: true,
        name: true,
        educationLevel: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  // =========================================================
  // TUTOR TOPIC
  // =========================================================

  findActiveTopicsByGrade(
    educationLevelId: string,
    gradeId: string,
  ) {
    return this.prisma.tutorTopic.findMany({
      where: {
        educationLevelId,
        gradeId,
        isActive: true,
      },
      select: {
        id: true,
        name: true,
        normalizedName: true,
        description: true,
        minimumEducationLevel: true,
        minimumGrade: true,
        maximumGrade: true,
        prerequisites: true,
        source: true,
        createdAt: true,
      },
      orderBy: {
        name: "asc",
      },
    });
  }

  findTutorTopicById(
    topicId: string,
  ) {
    return this.prisma.tutorTopic.findUnique({
      where: {
        id: topicId,
      },
      select: {
        id: true,
        educationLevelId: true,
        gradeId: true,
        name: true,
        normalizedName: true,
        description: true,
        minimumEducationLevel: true,
        minimumGrade: true,
        maximumGrade: true,
        prerequisites: true,
        source: true,
        isActive: true,
        educationLevel: {
          select: {
            id: true,
            name: true,
          },
        },
        grade: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  findTutorTopicForGrade(
    topicId: string,
    educationLevelId: string,
    gradeId: string,
  ) {
    return this.prisma.tutorTopic.findFirst({
      where: {
        id: topicId,
        educationLevelId,
        gradeId,
        isActive: true,
      },
      select: {
        id: true,
        name: true,
        normalizedName: true,
        description: true,
        minimumEducationLevel: true,
        minimumGrade: true,
        maximumGrade: true,
        prerequisites: true,
        source: true,
      },
    });
  }

  findTutorTopicByNormalizedName(
    gradeId: string,
    normalizedName: string,
  ) {
    return this.prisma.tutorTopic.findUnique({
      where: {
        gradeId_normalizedName: {
          gradeId,
          normalizedName,
        },
      },
    });
  }

  createTutorTopic(
    input: CreateTutorTopicInput,
  ) {
    return this.prisma.tutorTopic.create({
      data: {
        educationLevelId:
          input.educationLevelId,
        gradeId: input.gradeId,
        name: input.name,
        normalizedName:
          input.normalizedName,
        description:
          input.description ?? null,
        minimumEducationLevel:
          input.minimumEducationLevel ?? null,
        minimumGrade:
          input.minimumGrade ?? null,
        maximumGrade:
          input.maximumGrade ?? null,
        prerequisites:
          input.prerequisites ??
          Prisma.JsonNull,
        source:
          input.source ??
          TutorTopicSource.AI_GENERATED,
      },
      select: {
        id: true,
        name: true,
        normalizedName: true,
        description: true,
        minimumEducationLevel: true,
        minimumGrade: true,
        maximumGrade: true,
        prerequisites: true,
        source: true,
        createdAt: true,
      },
    });
  }

  createManyTutorTopics(
    inputs: CreateTutorTopicInput[],
  ) {
    return this.prisma.$transaction(
      inputs.map((input) =>
        this.prisma.tutorTopic.upsert({
          where: {
            gradeId_normalizedName: {
              gradeId: input.gradeId,
              normalizedName:
                input.normalizedName,
            },
          },
          update: {
            name: input.name,
            description:
              input.description ?? null,
            minimumEducationLevel:
              input.minimumEducationLevel ??
              null,
            minimumGrade:
              input.minimumGrade ?? null,
            maximumGrade:
              input.maximumGrade ?? null,
            prerequisites:
              input.prerequisites ??
              Prisma.JsonNull,
            isActive: true,
          },
          create: {
            educationLevelId:
              input.educationLevelId,
            gradeId: input.gradeId,
            name: input.name,
            normalizedName:
              input.normalizedName,
            description:
              input.description ?? null,
            minimumEducationLevel:
              input.minimumEducationLevel ??
              null,
            minimumGrade:
              input.minimumGrade ?? null,
            maximumGrade:
              input.maximumGrade ?? null,
            prerequisites:
              input.prerequisites ??
              Prisma.JsonNull,
            source:
              input.source ??
              TutorTopicSource.AI_GENERATED,
          },
          select: {
            id: true,
            name: true,
            normalizedName: true,
            description: true,
            minimumEducationLevel: true,
            minimumGrade: true,
            maximumGrade: true,
            prerequisites: true,
            source: true,
            createdAt: true,
          },
        }),
      ),
    );
  }

  // =========================================================
  // TUTOR SESSION
  // =========================================================

  createTutorSession(
    input: CreateTutorSessionInput,
  ) {
    return this.prisma.tutorSession.create({
      data: {
        userId: input.userId,
        educationLevelId:
          input.educationLevelId,
        gradeId: input.gradeId,
        tutorTopicId:
          input.tutorTopicId ?? null,
        customTopic:
          input.customTopic ?? null,
        normalizedTopic:
          input.normalizedTopic,
        title: input.title,
        learningGoal:
          input.learningGoal,
        understandingLevel:
          input.understandingLevel,
        levelMatch:
          input.levelMatch,
        validationAction:
          input.validationAction,
        validationMessage:
          input.validationMessage ?? null,
        recommendedLevel:
          input.recommendedLevel ?? null,
        recommendedGrade:
          input.recommendedGrade ?? null,
        prerequisites:
          input.prerequisites ??
          Prisma.JsonNull,
      },
      select: {
        id: true,
        title: true,
        normalizedTopic: true,
        customTopic: true,
        learningGoal: true,
        understandingLevel: true,
        levelMatch: true,
        validationAction: true,
        isSaved: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  createTutorSessionWithInitialMessage(
    input: CreateTutorSessionInput,
    initialExplanation: string,
  ) {
    return this.prisma.tutorSession.create({
      data: {
        userId: input.userId,
        educationLevelId:
          input.educationLevelId,
        gradeId: input.gradeId,
        tutorTopicId:
          input.tutorTopicId ?? null,
        customTopic:
          input.customTopic ?? null,
        normalizedTopic:
          input.normalizedTopic,
        title: input.title,
        learningGoal:
          input.learningGoal,
        understandingLevel:
          input.understandingLevel,
        levelMatch:
          input.levelMatch,
        validationAction:
          input.validationAction,
        validationMessage:
          input.validationMessage ?? null,
        recommendedLevel:
          input.recommendedLevel ?? null,
        recommendedGrade:
          input.recommendedGrade ?? null,
        prerequisites:
          input.prerequisites ??
          Prisma.JsonNull,
        messages: {
          create: {
            role:
              TutorMessageRole.ASSISTANT,
            content: initialExplanation,
          },
        },
      },
      select: {
        id: true,
        title: true,
        normalizedTopic: true,
        learningGoal: true,
        understandingLevel: true,
        levelMatch: true,
        validationAction: true,
        isSaved: true,
        createdAt: true,
        updatedAt: true,
        educationLevel: {
          select: {
            id: true,
            name: true,
          },
        },
        grade: {
          select: {
            id: true,
            name: true,
          },
        },
        messages: {
          select: {
            id: true,
            role: true,
            content: true,
            createdAt: true,
          },
          orderBy: {
            createdAt: "asc",
          },
        },
      },
    });
  }

  findSessionById(
    sessionId: string,
  ) {
    return this.prisma.tutorSession.findUnique({
      where: {
        id: sessionId,
      },
    });
  }

  findSessionByUserAndId(
    userId: string,
    sessionId: string,
  ) {
    return this.prisma.tutorSession.findFirst({
      where: {
        id: sessionId,
        userId,
      },
      select: {
        id: true,
        userId: true,
        title: true,
        normalizedTopic: true,
        customTopic: true,
        learningGoal: true,
        understandingLevel: true,
        levelMatch: true,
        validationAction: true,
        validationMessage: true,
        recommendedLevel: true,
        recommendedGrade: true,
        prerequisites: true,
        summary: true,
        isSaved: true,
        createdAt: true,
        updatedAt: true,
        tutorTopic: {
          select: {
            id: true,
            name: true,
            description: true,
          },
        },
        educationLevel: {
          select: {
            id: true,
            name: true,
          },
        },
        grade: {
          select: {
            id: true,
            name: true,
          },
        },
        messages: {
          select: {
            id: true,
            role: true,
            content: true,
            createdAt: true,
          },
          orderBy: {
            createdAt: "asc",
          },
        },
      },
    });
  }

  async findSessionsByUser(
    userId: string,
    page: number,
    limit: number,
  ) {
    const skip = (page - 1) * limit;

    const [data, total] =
      await this.prisma.$transaction([
        this.prisma.tutorSession.findMany({
          where: {
            userId,
          },
          skip,
          take: limit,
          select: {
            id: true,
            title: true,
            normalizedTopic: true,
            isSaved: true,
            createdAt: true,
            updatedAt: true,
            educationLevel: {
              select: {
                id: true,
                name: true,
              },
            },
            grade: {
              select: {
                id: true,
                name: true,
              },
            },
            _count: {
              select: {
                messages: true,
              },
            },
          },
          orderBy: {
            updatedAt: "desc",
          },
        }),
        this.prisma.tutorSession.count({
          where: {
            userId,
          },
        }),
      ]);

    return {
      data,
      total,
    };
  }

  async findSavedSessionsByUser(
    userId: string,
    page: number,
    limit: number,
  ) {
    const skip = (page - 1) * limit;

    const [data, total] =
      await this.prisma.$transaction([
        this.prisma.tutorSession.findMany({
          where: {
            userId,
            isSaved: true,
          },
          skip,
          take: limit,
          select: {
            id: true,
            title: true,
            normalizedTopic: true,
            isSaved: true,
            createdAt: true,
            updatedAt: true,
            educationLevel: {
              select: {
                id: true,
                name: true,
              },
            },
            grade: {
              select: {
                id: true,
                name: true,
              },
            },
            _count: {
              select: {
                messages: true,
              },
            },
          },
          orderBy: {
            updatedAt: "desc",
          },
        }),
        this.prisma.tutorSession.count({
          where: {
            userId,
            isSaved: true,
          },
        }),
      ]);

    return {
      data,
      total,
    };
  }

  updateSessionSavedStatus(
    userId: string,
    sessionId: string,
    isSaved: boolean,
  ) {
    return this.prisma.tutorSession.update({
      where: {
        id: sessionId,
        userId,
      },
      data: {
        isSaved,
      },
      select: {
        id: true,
        title: true,
        isSaved: true,
        updatedAt: true,
      },
    });
  }

  updateSessionSummary(
    userId: string,
    sessionId: string,
    summary: string,
  ) {
    return this.prisma.tutorSession.update({
      where: {
        id: sessionId,
        userId,
      },
      data: {
        summary,
      },
      select: {
        id: true,
        summary: true,
        updatedAt: true,
      },
    });
  }

  touchSession(
    sessionId: string,
  ) {
    return this.prisma.tutorSession.update({
      where: {
        id: sessionId,
      },
      data: {
        updatedAt: new Date(),
      },
    });
  }

  deleteSession(
    userId: string,
    sessionId: string,
  ) {
    return this.prisma.tutorSession.delete({
      where: {
        id: sessionId,
        userId,
      },
    });
  }

  // =========================================================
  // TUTOR MESSAGE
  // =========================================================

  createMessage(
    sessionId: string,
    role: TutorMessageRole,
    content: string,
  ) {
    return this.prisma.tutorMessage.create({
      data: {
        sessionId,
        role,
        content,
      },
      select: {
        id: true,
        role: true,
        content: true,
        createdAt: true,
      },
    });
  }

  async createUserAndAssistantMessages(
    sessionId: string,
    userContent: string,
    assistantContent: string,
  ) {
    return this.prisma.$transaction(
      async (transaction) => {
        const userMessage =
          await transaction.tutorMessage.create({
            data: {
              sessionId,
              role:
                TutorMessageRole.USER,
              content: userContent,
            },
            select: {
              id: true,
              role: true,
              content: true,
              createdAt: true,
            },
          });

        const assistantMessage =
          await transaction.tutorMessage.create({
            data: {
              sessionId,
              role:
                TutorMessageRole.ASSISTANT,
              content: assistantContent,
            },
            select: {
              id: true,
              role: true,
              content: true,
              createdAt: true,
            },
          });

        await transaction.tutorSession.update({
          where: {
            id: sessionId,
          },
          data: {
            updatedAt: new Date(),
          },
        });

        return {
          userMessage,
          assistantMessage,
        };
      },
    );
  }

  findMessagesBySession(
    sessionId: string,
  ) {
    return this.prisma.tutorMessage.findMany({
      where: {
        sessionId,
      },
      select: {
        id: true,
        role: true,
        content: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: "asc",
      },
    });
  }

  findRecentMessages(
    sessionId: string,
    limit: number = 20,
  ) {
    return this.prisma.tutorMessage.findMany({
      where: {
        sessionId,
      },
      take: limit,
      select: {
        id: true,
        role: true,
        content: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }
}