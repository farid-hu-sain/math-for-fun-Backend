import {
  IsEnum,
  IsOptional,
  IsString,
  Length,
} from "class-validator";

import { OptionLabel } from "src/generated";

export class UpdateQuestionOptionDto {
  @IsOptional()
  @IsEnum(OptionLabel)
  label?: OptionLabel;

  @IsOptional()
  @IsString()
  @Length(1, 1000)
  content?: string;
}