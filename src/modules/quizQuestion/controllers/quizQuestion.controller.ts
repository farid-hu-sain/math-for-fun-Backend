import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
} from "@nestjs/common";

import { QuizQuestionService } from "../services/quizQuestion.service";

import { AddQuestionDto } from "../dto/add-question.dto";
import { AddManyQuestionDto } from "../dto/add-many-question.dto";

@Controller("quiz-questions")
export class QuizQuestionController {
  constructor(
    private readonly quizQuestionService: QuizQuestionService,
  ) {}

  @Get(":quizId")
  getQuestions(
    @Param("quizId") quizId: string,
  ) {
    return this.quizQuestionService.getQuestions(
      quizId,
    );
  }

  @Post()
  addQuestion(
    @Body() dto: AddQuestionDto,
  ) {
    return this.quizQuestionService.addQuestion({
      number: dto.number,
      quiz: {
        connect: {
          id: dto.quizId,
        },
      },
      question: {
        connect: {
          id: dto.questionId,
        },
      },
    });
  }

  @Post("many")
  addQuestions(
    @Body() dto: AddManyQuestionDto,
  ) {
    return this.quizQuestionService.addQuestions(
      dto.questions.map((item) => ({
        quizId: dto.quizId,
        questionId: item.questionId,
        number: item.number,
      })),
    );
  }

  @Delete(":quizId/:questionId")
  removeQuestion(
    @Param("quizId") quizId: string,
    @Param("questionId") questionId: string,
  ) {
    return this.quizQuestionService.removeQuestion(
      quizId,
      questionId,
    );
  }

  @Delete(":quizId")
  clearQuiz(
    @Param("quizId") quizId: string,
  ) {
    return this.quizQuestionService.clearQuiz(
      quizId,
    );
  }

  @Get(":quizId/count")
  countQuestions(
    @Param("quizId") quizId: string,
  ) {
    return this.quizQuestionService.countQuestions(
      quizId,
    );
  }
}