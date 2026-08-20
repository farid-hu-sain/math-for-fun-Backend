import {
  IsEnum,
  IsUUID,
} from "class-validator";

import { OptionLabel } from "src/generated";

export class CreateUserAnswerDto {
  @IsUUID()
  quizId!: string;

  @IsUUID()
  questionId!: string;

  @IsEnum(OptionLabel)
  selected!: OptionLabel;

}