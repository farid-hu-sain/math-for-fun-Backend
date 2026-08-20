import {
  IsEnum,
  IsNotEmpty,
  IsString,
  IsUUID,
  Length,
} from "class-validator";

import { OptionLabel } from "src/generated";

export class CreateQuestionOptionDto {
  @IsUUID()
  questionId!: string;

  @IsEnum(OptionLabel)
  label!: OptionLabel;

  @IsString()
  @IsNotEmpty()
  @Length(1, 1000)
  content!: string;
}