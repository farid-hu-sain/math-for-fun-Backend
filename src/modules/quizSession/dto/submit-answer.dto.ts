import {
  IsEnum,
  IsUUID,
} from "class-validator";

import { OptionLabel } from "src/generated";

export class SubmitAnswerDto {
  @IsUUID()
  questionId!: string;

  @IsEnum(OptionLabel)
  selected!: OptionLabel;
}