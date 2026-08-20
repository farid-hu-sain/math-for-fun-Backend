import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { Prisma } from "src/generated";
import { TopicRepository } from "../repository/topic.repository";
import { AIService } from "src/ai/ai.service";
import { TopicParser } from "../ai/topic.parser";
import { TopicValidator } from "../ai/topic.validator";
import { buildTopicPrompt } from "../ai/topic.prompt";

@Injectable()
export class TopicService {
  constructor(
    private readonly topicRepository: TopicRepository,
    private readonly ai: AIService,
    private readonly parser: TopicParser,
    private readonly validator: TopicValidator,
  ) {}

  async getAll() {
    return this.topicRepository.findAll();
  }

  async getById(id: string) {
  const topic =
    await this.topicRepository.findByIdWithQuestions(id);

  if (!topic) {
    throw new NotFoundException(
      "Topic not found.",
    );
  }

  return topic;
}

  async getByGrade(gradeId: string) {
    return this.topicRepository.findByGradeWithQuestions(
      gradeId,
    );
  }

  async generateTopics(gradeId: string) {
  const grade =
    await this.topicRepository.findGradeWithEducationLevel(
      gradeId,
    );

  if (!grade) {
    throw new NotFoundException(
      "Grade not found.",
    );
  }

  const prompt = buildTopicPrompt({
    educationLevel:
      grade.educationLevel.name,
    grade: grade.name,
  });

  const aiResult =
    await this.ai.generate(prompt);

  const topics =
    this.parser.parse(aiResult);

  this.validator.validate(topics);

  return topics;
}

  async selectTopic(gradeId: string, name: string) {
    const trimmedName = name.trim();
 
    const existing = await this.topicRepository.findByGradeAndName(
      gradeId,
      trimmedName,
    );
 
    if (existing) {
      return existing;
    }
 
    return this.topicRepository.create({
      name: trimmedName,
      grade: {
        connect: {
          id: gradeId,
        },
      },
    });
  }
  
  async create(data: Prisma.TopicCreateInput) {
    const gradeId = data.grade.connect?.id;

    if (!gradeId) {
      throw new NotFoundException(
        "Grade is required.",
      );
    }

    const exists =
      await this.topicRepository.findByGradeAndName(
        gradeId,
        data.name,
      );

    if (exists) {
      throw new ConflictException(
        "Topic already exists in this grade.",
      );
    }

    return this.topicRepository.create(data);
  }

  async update(
    id: string,
    data: Prisma.TopicUpdateInput,
  ) {
    const topic =
      await this.topicRepository.findById(id);

    if (!topic) {
      throw new NotFoundException(
        "Topic not found.",
      );
    }

    if (
      data.name &&
      typeof data.name === "string"
    ) {
      const gradeId =
        topic.gradeId;

      const exists =
        await this.topicRepository.findByGradeAndName(
          gradeId,
          data.name,
        );

      if (exists && exists.id !== id) {
        throw new ConflictException(
          "Topic already exists in this grade.",
        );
      }
    }

    return this.topicRepository.update(
      id,
      data,
    );
  }

  async delete(id: string) {
    const topic =
      await this.topicRepository.findById(id);

    if (!topic) {
      throw new NotFoundException(
        "Topic not found.",
      );
    }

    return this.topicRepository.delete(id);
  }
}