import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from "@nestjs/common";

import { Difficulty } from "src/generated";

import { QuestionService } from "../services/question.service";

import { CreateQuestionDto } from "../dto/create-question.dto";
import { UpdateQuestionDto } from "../dto/update-question.dto";
import { RandomQuestionDto } from "../dto/random-question.dto";
import { GenerateQuestionDto } from "../dto/generate-question.dto";

@Controller("questions")
export class QuestionController {
  constructor(
    private readonly questionService: QuestionService,
  ) {}

  @Get()
  getAll() {
    return this.questionService.getAll();
  }

  @Get("random")
  getRandomQuestions(
    @Query() dto: RandomQuestionDto,
  ) {
    return this.questionService.getRandomQuestions(
      dto.limit,
      dto.topicId,
      dto.difficulty as Difficulty | undefined,
    );
  }

  @Get("topic/:id")
  getByTopic(
    @Param("id") topicId: string,
  ) {
    return this.questionService.getByTopic(topicId);
  }

  @Post()
createQuestion(
  @Body() dto: CreateQuestionDto,
) {
  return this.questionService.createQuestion({
    question: dto.question,
    explanation: dto.explanation,
    correctAnswer: dto.correctAnswer,
    difficulty: dto.difficulty,
    topic: {
      connect: {
        id: dto.topicId,
      },
    },
  });
}

@Post("generate")
generate(
    @Body()
    dto: GenerateQuestionDto,
) {
    return this.questionService.generateQuestions(
        dto,
    );
}

  @Patch(":id")
updateQuestion(
  @Param("id") id: string,
  @Body() dto: UpdateQuestionDto,
) {
  return this.questionService.updateQuestion(id, {
    ...(dto.question !== undefined && {
      question: dto.question,
    }),
    ...(dto.explanation !== undefined && {
      explanation: dto.explanation,
    }),
    ...(dto.correctAnswer !== undefined && {
      correctAnswer: dto.correctAnswer,
    }),
    ...(dto.difficulty !== undefined && {
      difficulty: dto.difficulty,
    }),
    ...(dto.topicId !== undefined && {
      topic: {
        connect: {
          id: dto.topicId,
        },
      },
    }),
  });
}

  @Delete(":id")
  deleteQuestion(
    @Param("id") id: string,
  ) {
    return this.questionService.deleteQuestion(id);
  }
}