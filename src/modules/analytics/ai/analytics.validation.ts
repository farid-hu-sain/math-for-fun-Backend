import {
  Injectable,
  UnprocessableEntityException,
} from '@nestjs/common';

import {
  Difficulty,
} from 'src/generated';

import type {
  ParsedAnalyticsResult,
} from './analytics.parser';

export interface ValidatedAnalyticsResult {
  summary: string;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  suggestedTopics: string[];
  suggestedDifficulty: Difficulty;
}

@Injectable()
export class AnalyticsValidation {
  validate(
    result: ParsedAnalyticsResult,
  ): ValidatedAnalyticsResult {
    const summary =
      this.validateString(
        result.summary,
        'summary',
      );

    const strengths =
      this.validateStringArray(
        result.strengths,
        'strengths',
        {
          minimumItems: 0,
          maximumItems: 5,
        },
      );

    const weaknesses =
      this.validateStringArray(
        result.weaknesses,
        'weaknesses',
        {
          minimumItems: 0,
          maximumItems: 5,
        },
      );

    const recommendations =
      this.validateStringArray(
        result.recommendations,
        'recommendations',
        {
          minimumItems: 1,
          maximumItems: 5,
        },
      );

    const suggestedTopics =
      this.validateStringArray(
        result.suggestedTopics,
        'suggestedTopics',
        {
          minimumItems: 0,
          maximumItems: 5,
        },
      );

    const suggestedDifficulty =
      this.validateDifficulty(
        result.suggestedDifficulty,
      );

    return {
      summary,
      strengths,
      weaknesses,
      recommendations,
      suggestedTopics,
      suggestedDifficulty,
    };
  }

  /*
   * ==========================================
   * STRING
   * ==========================================
   */

  private validateString(
    value: unknown,
    fieldName: string,
  ): string {
    if (
      typeof value !==
      'string'
    ) {
      throw new UnprocessableEntityException(
        `AI analytics field '${fieldName}' harus berupa string.`,
      );
    }

    const trimmedValue =
      value.trim();

    if (!trimmedValue) {
      throw new UnprocessableEntityException(
        `AI analytics field '${fieldName}' tidak boleh kosong.`,
      );
    }

    return trimmedValue;
  }

  /*
   * ==========================================
   * STRING ARRAY
   * ==========================================
   */

  private validateStringArray(
    value: unknown,
    fieldName: string,
    constraints: {
      minimumItems: number;
      maximumItems: number;
    },
  ): string[] {
    if (!Array.isArray(value)) {
      throw new UnprocessableEntityException(
        `AI analytics field '${fieldName}' harus berupa array.`,
      );
    }

    if (
      value.length <
      constraints.minimumItems
    ) {
      throw new UnprocessableEntityException(
        `AI analytics field '${fieldName}' minimal berisi ${constraints.minimumItems} item.`,
      );
    }

    if (
      value.length >
      constraints.maximumItems
    ) {
      throw new UnprocessableEntityException(
        `AI analytics field '${fieldName}' maksimal berisi ${constraints.maximumItems} item.`,
      );
    }

    const normalizedItems =
      value.map(
        (
          item,
          index,
        ) => {
          if (
            typeof item !==
            'string'
          ) {
            throw new UnprocessableEntityException(
              `Item ke-${index + 1} pada field '${fieldName}' harus berupa string.`,
            );
          }

          const trimmedItem =
            item.trim();

          if (!trimmedItem) {
            throw new UnprocessableEntityException(
              `Item ke-${index + 1} pada field '${fieldName}' tidak boleh kosong.`,
            );
          }

          return trimmedItem;
        },
      );

    /*
     * Hilangkan item duplikat.
     */
    return [
      ...new Set(
        normalizedItems,
      ),
    ];
  }

  /*
   * ==========================================
   * DIFFICULTY
   * ==========================================
   *
   * Analytics hanya boleh menyarankan:
   *
   * EASY
   * MEDIUM
   * HARD
   *
   * MIX tidak boleh menjadi suggestedDifficulty.
   * ==========================================
   */

  private validateDifficulty(
    value: unknown,
  ): Difficulty {
    if (
      typeof value !==
      'string'
    ) {
      throw new UnprocessableEntityException(
        "AI analytics field 'suggestedDifficulty' harus berupa string.",
      );
    }

    const normalizedValue =
      value
        .trim()
        .toUpperCase();

    const allowedDifficulties:
      Difficulty[] = [
        Difficulty.EASY,
        Difficulty.MEDIUM,
        Difficulty.HARD,
      ];

    if (
      !allowedDifficulties.includes(
        normalizedValue as Difficulty,
      )
    ) {
      throw new UnprocessableEntityException(
        `Suggested difficulty tidak valid. Nilai yang diperbolehkan: ${allowedDifficulties.join(', ')}.`,
      );
    }

    return normalizedValue as Difficulty;
  }
}