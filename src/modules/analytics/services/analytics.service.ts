import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import {
  AbilityLevel,
  Difficulty,
} from 'src/generated';

import { AIService } from 'src/ai/ai.service';

import { AnalyticsRepository } from '../repository/analytics.repository';

import {
  AnalyticsPromptInput,
  buildAnalyticsPrompt,
} from '../ai/analytics.prompt';

import { AnalyticsParser } from '../ai/analytics.parser';
import { AnalyticsValidation } from '../ai/analytics.validation';
import { analyticsJsonSchema } from '../ai/analytics.schema';

@Injectable()
export class AnalyticsService {
  constructor(
    private readonly analyticsRepository: AnalyticsRepository,
    private readonly aiService: AIService,
    private readonly analyticsParser: AnalyticsParser,
    private readonly analyticsValidation: AnalyticsValidation,
  ) {}

  /*
   * ==========================================
   * ANALYTICS PER TOPIC
   * ==========================================
   */

  async updateMastery(
    userId: string,
    topicId: string,
    mastery: number,
  ) {
    const analytics =
      await this.analyticsRepository.findByUserAndTopic(
        userId,
        topicId,
      );

    if (!analytics) {
      return this.analyticsRepository.create({
        mastery,
        recommendation: '',

        user: {
          connect: {
            id: userId,
          },
        },

        topic: {
          connect: {
            id: topicId,
          },
        },
      });
    }

    return this.analyticsRepository.update(
      analytics.id,
      {
        mastery,
      },
    );
  }

  async calculateMastery(
    userId: string,
  ) {
    const analytics =
      await this.analyticsRepository.findUserAnalytics(
        userId,
      );

    if (!analytics.length) {
      throw new NotFoundException(
        'Analytics not found.',
      );
    }

    const averageMastery =
      analytics.reduce(
        (total, item) =>
          total + item.mastery,
        0,
      ) / analytics.length;

    return {
      mastery: averageMastery,
      topics: analytics,
    };
  }

  async getRecommendations(
    userId: string,
  ) {
    const weakTopics =
      await this.analyticsRepository.findWeakTopics(
        userId,
      );

    return weakTopics.map(
      (item) => ({
        topicId: item.topicId,
        topic: item.topic.name,
        mastery: item.mastery,

        recommendation:
          item.recommendation ||
          'Latih topik ini lebih sering untuk meningkatkan pemahaman.',
      }),
    );
  }

  async getDashboard(
    userId: string,
  ) {
    const [
      analytics,
      weakTopics,
      strongTopics,
    ] = await Promise.all([
      this.analyticsRepository.findUserAnalytics(
        userId,
      ),

      this.analyticsRepository.findWeakTopics(
        userId,
      ),

      this.analyticsRepository.findStrongTopics(
        userId,
      ),
    ]);

    const averageMastery =
      analytics.length === 0
        ? 0
        : analytics.reduce(
            (total, item) =>
              total + item.mastery,
            0,
          ) / analytics.length;

    return {
      totalTopics:
        analytics.length,

      averageMastery,

      weakTopics,

      strongTopics,
    };
  }

  /*
   * ==========================================
   * QUIZ AI ANALYSIS
   * ==========================================
   */

  async generateQuizAnalysis(
    userId: string,
    quizId: string,
  ) {
    /*
     * Cari quiz milik user yang:
     * - sesuai quizId
     * - sudah COMPLETED
     */
    const quiz =
      await this.analyticsRepository.findQuizForAnalysis(
        userId,
        quizId,
      );

    if (!quiz) {
      throw new NotFoundException(
        'Completed quiz not found.',
      );
    }

    /*
     * Jangan generate ulang kalau
     * analysis sudah pernah dibuat.
     */
    if (quiz.analysis) {
      return quiz.analysis;
    }

    /*
     * Quiz completed seharusnya sudah
     * memiliki result.
     */
    if (!quiz.result) {
      throw new ConflictException(
        'Quiz result is not available.',
      );
    }

    /*
     * Map jawaban berdasarkan questionId
     * supaya lookup lebih efisien.
     */
    const answersByQuestionId =
      new Map(
        quiz.answers.map(
          (answer) => [
            answer.questionId,
            answer,
          ],
        ),
      );

    const promptInput:
      AnalyticsPromptInput = {
      educationLevel:
        quiz.grade.educationLevel
          .name,

      grade:
        quiz.grade.name,

      difficulty:
        quiz.difficulty,

      totalQuestion:
        quiz.totalQuestion,

      correct:
        quiz.result.correct,

      wrong:
        quiz.result.wrong,

      score:
        quiz.result.score,

      percentage:
        quiz.result.percentage,

      duration:
        quiz.result.duration,

      questions:
        quiz.questions.map(
          (
            quizQuestion,
          ) => {
            const answer =
              answersByQuestionId.get(
                quizQuestion.questionId,
              );

            return {
              number:
                quizQuestion.number,

              topic:
                quizQuestion
                  .question
                  .topic
                  .name,

              question:
                quizQuestion
                  .question
                  .question,

              selectedAnswer:
                answer?.selected ??
                null,

              correctAnswer:
                quizQuestion
                  .question
                  .correctAnswer,

              isCorrect:
                answer?.isCorrect ??
                false,

              explanation:
                quizQuestion
                  .question
                  .explanation,
            };
          },
        ),
    };

    /*
     * Build prompt analytics.
     */
    const prompt =
      buildAnalyticsPrompt(
        promptInput,
      );

    /*
     * ======================================
     * AI GENERATION
     * ======================================
     *
     * Pakai JSON Schema supaya Ollama
     * memaksa output sesuai struktur
     * analytics.
     */
    const rawResponse =
      await this.aiService.generate(
        prompt,
        {
          jsonSchema:
            analyticsJsonSchema,

          maxOutputTokens:
            2048,

          temperature:
            0,
        },
      );

    /*
     * TEMP DEBUG
     *
     * Hapus setelah analytics sudah stabil.
     */
    console.log(
      '[Analytics] RAW AI RESPONSE:',
      rawResponse,
    );

    /*
     * ======================================
     * PARSE
     * ======================================
     */
    let parsedResult;

    try {
      parsedResult =
        this.analyticsParser.parse(
          rawResponse,
        );
    } catch (error) {
      console.error(
        '[Analytics] PARSE FAILED',
        {
          rawResponse,
          error,
        },
      );

      throw error;
    }

    /*
     * ======================================
     * VALIDATE
     * ======================================
     */
    let validatedResult;

    try {
      validatedResult =
        this.analyticsValidation.validate(
          parsedResult,
        );
    } catch (error) {
      console.error(
        '[Analytics] VALIDATION FAILED',
        {
          parsedResult,
          error,
        },
      );

      throw error;
    }

    console.log(
      '[Analytics] VALIDATED RESULT:',
      validatedResult,
    );

    /*
     * Ability level tetap dihitung
     * oleh backend berdasarkan percentage,
     * bukan dipercayakan ke AI.
     */
    const abilityLevel =
      this.determineAbilityLevel(
        quiz.result.percentage,
      );

    /*
     * ======================================
     * SAVE ANALYSIS
     * ======================================
     */
    try {
      return await this.analyticsRepository
        .createQuizAnalysis({
          abilityLevel,

          summary:
            validatedResult.summary,

          strengths:
            validatedResult.strengths,

          weaknesses:
            validatedResult.weaknesses,

          recommendations:
            validatedResult.recommendations,

          suggestedTopics:
            validatedResult.suggestedTopics,

          suggestedDifficulty:
            validatedResult.suggestedDifficulty,

          quiz: {
            connect: {
              id: quiz.id,
            },
          },
        });
    } catch (error) {
      console.error(
        '[Analytics] DATABASE SAVE FAILED',
        error,
      );

      throw error;
    }
  }

  async getQuizAnalysis(
    userId: string,
    quizId: string,
  ) {
    const analysis =
      await this.analyticsRepository.findQuizAnalysis(
        userId,
        quizId,
      );

    if (!analysis) {
      throw new NotFoundException(
        'Quiz analysis not found.',
      );
    }

    return analysis;
  }

  /*
   * ==========================================
   * ABILITY LEVEL
   * ==========================================
   */

  private determineAbilityLevel(
    percentage: number,
  ): AbilityLevel {
    if (percentage >= 80) {
      return AbilityLevel.EXCELLENT;
    }

    if (percentage >= 60) {
      return AbilityLevel.GOOD;
    }

    if (percentage >= 40) {
      return AbilityLevel.BASIC;
    }

    return AbilityLevel.NEEDS_IMPROVEMENT;
  }
}