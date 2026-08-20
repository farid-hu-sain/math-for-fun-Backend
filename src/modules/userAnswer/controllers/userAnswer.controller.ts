import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common";

import { UserAnswerService } from "../services/userAnswer.service";

import { CreateUserAnswerDto } from "../dto/create-user-answer.dto";
import { UpdateUserAnswerDto } from "../dto/update-user-answer.dto";

@Controller("user-answers")
export class UserAnswerController {
  constructor(
    private readonly userAnswerService: UserAnswerService,
  ) {}

  @Get(":quizId")
  getAnswers(
    @Param("quizId") quizId: string,
  ) {
    return this.userAnswerService.getAnswers(
      quizId,
    );
  }

@Post()
saveAnswer(
  @Body()
  dto: CreateUserAnswerDto,
) {
  return this.userAnswerService.saveAnswer(
    dto,
  );
}

  @Patch(":id")
updateAnswer(
  @Param("id") id: string,
  @Body() dto: UpdateUserAnswerDto,
) {
  return this.userAnswerService.updateAnswer(
    id,
    dto,
);
}

  @Delete(":id")
  deleteAnswer(
    @Param("id") id: string,
  ) {
    return this.userAnswerService.deleteAnswer(
      id,
    );
  }
}