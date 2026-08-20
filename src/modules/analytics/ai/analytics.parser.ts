import { Injectable } from "@nestjs/common";

import { JsonParser } from "src/ai/parsers/json.parser";

export interface ParsedAnalyticsResult {
  summary: unknown;
  strengths: unknown;
  weaknesses: unknown;
  recommendations: unknown;
  suggestedTopics: unknown;
  suggestedDifficulty: unknown;
}

@Injectable()
export class AnalyticsParser {
  constructor(
    private readonly jsonParser: JsonParser,
  ) {}

  parse(rawResponse: string): ParsedAnalyticsResult {
    if (!rawResponse.trim()) {
      throw new Error(
        "AI mengembalikan response kosong.",
      );
    }

    const parsed =
      this.jsonParser.parse<unknown>(
        rawResponse,
      );

    if (
      typeof parsed !== "object" ||
      parsed === null ||
      Array.isArray(parsed)
    ) {
      throw new Error(
        "Response analytics AI harus berupa JSON object.",
      );
    }

    const result =
      parsed as Record<string, unknown>;

    return {
      summary: result.summary,
      strengths: result.strengths,
      weaknesses: result.weaknesses,
      recommendations:
        result.recommendations,
      suggestedTopics:
        result.suggestedTopics,
      suggestedDifficulty:
        result.suggestedDifficulty,
    };
  }
}