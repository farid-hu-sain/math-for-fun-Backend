import {
  Injectable,
  NotFoundException,
} from "@nestjs/common";


import { TutorTopicSource } from "src/generated";

import { GenerateTopicsDto } from "../dto/generate-topics.dto";
import { AIService } from "src/ai/ai.service";
import { TutorParser } from "../ai/parsers/tutor.parser";
import { TutorRepository } from "../repository/aiTutor.repository";
import { buildTopicGenerationPrompt } from "../ai/prompts/topic-generation.prompt";


@Injectable()
export class TopicGenerationService {
  private readonly defaultTopicCount = 10;

  constructor(
    private readonly tutorRepository: TutorRepository,
    private readonly aiService: AIService,
    private readonly tutorParser: TutorParser,
  ) {}

  async generateTopics(
    dto: GenerateTopicsDto,
  ) {
    const grade =
      await this.tutorRepository.findGradeForEducationLevel(
        dto.educationLevelId,
        dto.gradeId,
      );

    if (!grade) {
      throw new NotFoundException(
        "Grade tidak ditemukan pada education level yang dipilih.",
      );
    }

    const cachedTopics =
      await this.tutorRepository.findActiveTopicsByGrade(
        dto.educationLevelId,
        dto.gradeId,
      );

    if (cachedTopics.length > 0) {
      return {
        source: "CACHE" as const,
        topics: cachedTopics.map((topic) => ({
          ...topic,
          prerequisites: this.parsePrerequisites(
            topic.prerequisites,
          ),
        })),
      };
    }

    const prompt = buildTopicGenerationPrompt({
      educationLevel:
        grade.educationLevel.name,
      grade: grade.name,
      topicCount: this.defaultTopicCount,
    });

    const rawResponse =
      await this.aiService.generate(prompt);

    const generated =
      this.tutorParser.parseGeneratedTopics(
        rawResponse,
      );

    const topics =
      await this.tutorRepository.createManyTutorTopics(
        generated.topics.map((topic) => ({
          educationLevelId:
            dto.educationLevelId,
          gradeId: dto.gradeId,
          name: topic.name,
          normalizedName:
            topic.normalizedName,
          description:
            topic.description,
          minimumEducationLevel:
            topic.minimumEducationLevel,
          minimumGrade:
            topic.minimumGrade,
          maximumGrade:
            topic.maximumGrade,
          prerequisites:
            topic.prerequisites,
          source:
            TutorTopicSource.AI_GENERATED,
        })),
      );

    return {
      source: "AI_GENERATED" as const,
      topics: topics.map((topic) => ({
        ...topic,
        prerequisites: this.parsePrerequisites(
          topic.prerequisites,
        ),
      })),
    };
  }

  private parsePrerequisites(
    value: unknown,
  ): string[] {
    if (!Array.isArray(value)) {
      return [];
    }

    return value.filter(
      (item): item is string =>
        typeof item === "string",
    );
  }
}