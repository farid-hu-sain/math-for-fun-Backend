import {
  BadGatewayException,
  Injectable,
  Logger,
} from "@nestjs/common";

import {
  GeneratedTopicsResult,
  TopicValidationResult,
  validateGeneratedTopics,
  validateTopicValidationResult,
} from "../validation/tutor.validation";

@Injectable()
export class TutorParser {
  private readonly logger =
    new Logger(TutorParser.name);

  parseGeneratedTopics(
    rawResponse: string,
  ): GeneratedTopicsResult {
    const parsed = this.parseJson(rawResponse);

    try {
      return validateGeneratedTopics(parsed);
    } catch (error) {
      this.logger.error(
        "AI generated-topics response gagal divalidasi.",
        error instanceof Error
          ? error.stack
          : undefined,
      );

      throw new BadGatewayException(
        error instanceof Error
          ? error.message
          : "Invalid generated topics response.",
      );
    }
  }

  parseTopicValidation(
    rawResponse: string,
  ): TopicValidationResult {
    const parsed = this.parseJson(rawResponse);

    try {
      return validateTopicValidationResult(
        parsed,
      );
    } catch (error) {
      this.logger.error(
        "AI topic-validation response gagal divalidasi.",
        error instanceof Error
          ? error.stack
          : undefined,
      );

      throw new BadGatewayException(
        error instanceof Error
          ? error.message
          : "Invalid topic validation response.",
      );
    }
  }

  private parseJson(
    rawResponse: string,
  ): unknown {
    if (
      typeof rawResponse !== "string" ||
      rawResponse.trim().length === 0
    ) {
      throw new BadGatewayException(
        "AI mengembalikan response kosong.",
      );
    }

    const cleanedResponse =
      this.removeMarkdownCodeFence(
        rawResponse,
      );

    const jsonContent =
      this.extractJsonObject(cleanedResponse);

    try {
      return JSON.parse(jsonContent);
    } catch (error) {
      this.logger.error(
        "Response AI bukan JSON yang valid.",
        error instanceof Error
          ? error.stack
          : undefined,
      );

      this.logger.debug(
        `Raw AI response: ${rawResponse.slice(0, 1000)}`,
      );

      throw new BadGatewayException(
        "AI mengembalikan format JSON yang tidak valid.",
      );
    }
  }

  private removeMarkdownCodeFence(
    value: string,
  ): string {
    return value
      .trim()
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();
  }

  private extractJsonObject(
    value: string,
  ): string {
    const firstOpeningBrace =
      value.indexOf("{");

    const lastClosingBrace =
      value.lastIndexOf("}");

    if (
      firstOpeningBrace === -1 ||
      lastClosingBrace === -1 ||
      lastClosingBrace <
        firstOpeningBrace
    ) {
      throw new BadGatewayException(
        "Object JSON tidak ditemukan pada response AI.",
      );
    }

    return value.slice(
      firstOpeningBrace,
      lastClosingBrace + 1,
    );
  }
}