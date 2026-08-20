import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";



import { ValidateTopicDto } from "../dto/validate-topic.dto";
import { TopicValidationResult } from "../ai/validation/tutor.validation";
import { TutorRepository } from "../repository/aiTutor.repository";
import { AIService } from "src/ai/ai.service";
import { TutorParser } from "../ai/parsers/tutor.parser";
import { buildTopicValidationPrompt } from "../ai/prompts/topic-validation.prompt";


interface ValidateResolvedTopicInput {
  educationLevelId: string;
  gradeId: string;
  topicId?: string;
  customTopic?: string;
}

export interface ResolvedTopicValidation {
  tutorTopicId: string | null;
  customTopic: string | null;
  topicName: string;
  validation: TopicValidationResult;
}

@Injectable()
export class TopicValidationService {
  constructor(
    private readonly tutorRepository: TutorRepository,
    private readonly aiService: AIService,
    private readonly tutorParser: TutorParser,
  ) {}

  async validateTopic(
    dto: ValidateTopicDto,
  ) {
    const resolved =
      await this.validateResolvedTopic({
        educationLevelId:
          dto.educationLevelId,
        gradeId: dto.gradeId,
        topicId: dto.topicId,
        customTopic: dto.customTopic,
      });

    return {
      topicId: resolved.tutorTopicId,
      customTopic: resolved.customTopic,
      ...resolved.validation,
    };
  }

  async validateResolvedTopic(
    input: ValidateResolvedTopicInput,
  ): Promise<ResolvedTopicValidation> {
    this.validateTopicSelection(
      input.topicId,
      input.customTopic,
    );

    const grade =
      await this.tutorRepository.findGradeForEducationLevel(
        input.educationLevelId,
        input.gradeId,
      );

    if (!grade) {
      throw new NotFoundException(
        "Grade tidak ditemukan pada education level yang dipilih.",
      );
    }

    let tutorTopicId: string | null = null;
    let customTopic: string | null = null;
    let topicName: string;

    if (input.topicId) {
      const tutorTopic =
        await this.tutorRepository.findTutorTopicForGrade(
          input.topicId,
          input.educationLevelId,
          input.gradeId,
        );

      if (!tutorTopic) {
        throw new NotFoundException(
          "Topic tidak ditemukan untuk grade yang dipilih.",
        );
      }

      tutorTopicId = tutorTopic.id;
      topicName = tutorTopic.name;
    } else {
      customTopic =
        input.customTopic?.trim() ?? null;

      if (!customTopic) {
        throw new BadRequestException(
          "Custom topic tidak boleh kosong.",
        );
      }

      topicName = customTopic;
    }

    const prompt = buildTopicValidationPrompt({
      educationLevel:
        grade.educationLevel.name,
      grade: grade.name,
      topic: topicName,
    });

    const rawResponse =
      await this.aiService.generate(prompt);

    const validation =
      this.tutorParser.parseTopicValidation(
        rawResponse,
      );

    return {
      tutorTopicId,
      customTopic,
      topicName,
      validation,
    };
  }

  private validateTopicSelection(
    topicId?: string,
    customTopic?: string,
  ) {
    const hasTopicId =
      typeof topicId === "string" &&
      topicId.trim().length > 0;

    const hasCustomTopic =
      typeof customTopic === "string" &&
      customTopic.trim().length > 0;

    if (hasTopicId === hasCustomTopic) {
      throw new BadRequestException(
        "Pilih salah satu antara topicId atau customTopic.",
      );
    }
  }
}