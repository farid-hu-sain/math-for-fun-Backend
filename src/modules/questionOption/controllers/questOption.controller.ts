import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common";

import { OptionLabel } from "src/generated";
import { CreateQuestionOptionDto } from "../dto/create-question-option.dto";
import { CreateManyQuestionOptionDto } from "../dto/create-many-question-option.dto";
import { UpdateQuestionOptionDto } from "../dto/update-question-option.dto";
import { QuestionOptionService } from "../services/question.service";

@Controller("question-options")
export class QuestionOptionController {
  constructor(
    private readonly questionOptionService: QuestionOptionService,
  ) {}

  @Get("question/:questionId")
  getOptions(
    @Param("questionId") questionId: string,
  ) {
    return this.questionOptionService.getOptions(
      questionId,
    );
  }

  @Post()
  createOption(
    @Body() dto: CreateQuestionOptionDto,
  ) {
    return this.questionOptionService.createOption({
  label: dto.label,
  content: dto.content,
  question: {
    connect: {
      id: dto.questionId,
    },
  },
});
  }

  @Post("many")
  createManyOptions(
    @Body() dto: CreateManyQuestionOptionDto,
  ) {
    return this.questionOptionService.createManyOptions([
  {
    questionId: dto.questionId,
    label: OptionLabel.A,
    content: dto.optionA,
  },
  {
    questionId: dto.questionId,
    label: OptionLabel.B,
    content: dto.optionB,
  },
  {
    questionId: dto.questionId,
    label: OptionLabel.C,
    content: dto.optionC,
  },
  {
    questionId: dto.questionId,
    label: OptionLabel.D,
    content: dto.optionD,
  },
]);
  }

  @Patch(":id")
  updateOption(
    @Param("id") id: string,
    @Body() dto: UpdateQuestionOptionDto,
  ) {
    return this.questionOptionService.updateOption(id, {
  label: dto.label,
  content: dto.content,
});
  }

  @Delete(":id")
  deleteOption(
    @Param("id") id: string,
  ) {
    return this.questionOptionService.deleteOption(
      id,
    );
  }

  @Delete("question/:questionId")
  deleteOptionsByQuestion(
    @Param("questionId") questionId: string,
  ) {
    return this.questionOptionService.deleteOptionsByQuestion(
      questionId,
    );
  }
}