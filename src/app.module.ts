import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";

import {
  ThrottlerGuard,
  ThrottlerModule,
} from "@nestjs/throttler";

import { APP_GUARD } from "@nestjs/core";

import { AppController } from "./app.controller";
import { AppService } from "./app.service";

import { PrismaModule } from "./database/prisma/prisma.module";

import { AuthModule } from "./modules/auth/auth.module";
import { UserModule } from "./modules/user/user.module";
import { ProfileModule } from "./modules/profile/profile.module";
import { FavoriteModule } from "./modules/favorite/favorite.module";

import { EducationLevelModule } from "./modules/educationLevel/educationLevel.module";
import { GradeModule } from "./modules/grade/grade.module";
import { TopicModule } from "./modules/topic/topic.module";

import { QuestionModule } from "./modules/question/question.module";
import { QuestionOptionModule } from "./modules/questionOption/questionOption.module";

import { QuizSessionModule } from "./modules/quizSession/quizSession.module";
import { QuizQuestionModule } from "./modules/quizQuestion/quizQuestion.module";
import { UserAnswerModule } from "./modules/userAnswer/userAnswer.module";

import { ResultModule } from "./modules/result/result.module";
import { AnalyticsModule } from "./modules/analytics/analytics.module";
import { HistoryModule } from "./modules/history/history.module";

import { TutorModule } from "./modules/ai-tutor/aiTutor.module";

@Module({
  imports: [
    // =====================================================
    // CONFIG
    // =====================================================

    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ".env",
    }),

    // =====================================================
    // RATE LIMIT
    // =====================================================

    ThrottlerModule.forRoot([
      {
        name: "default",
        ttl: 60_000,
        limit: 100,
      },
    ]),

    // =====================================================
    // DATABASE
    // =====================================================

    PrismaModule,

    // =====================================================
    // AUTHENTICATION
    // =====================================================

    AuthModule,

    // =====================================================
    // USER
    // =====================================================

    UserModule,
    ProfileModule,
    FavoriteModule,
    HistoryModule,

    // =====================================================
    // EDUCATION
    // =====================================================

    EducationLevelModule,
    GradeModule,
    TopicModule,

    // =====================================================
    // QUESTION
    // =====================================================

    QuestionModule,
    QuestionOptionModule,

    // =====================================================
    // QUIZ
    // =====================================================

    QuizSessionModule,
    QuizQuestionModule,
    UserAnswerModule,
    ResultModule,
    AnalyticsModule,

    // =====================================================
    // AI TUTOR
    // =====================================================

    TutorModule,
  ],

  controllers: [
    AppController,
  ],

  providers: [
    AppService,

    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}