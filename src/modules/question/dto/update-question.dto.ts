import {
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
} from "class-validator";

import {
  Difficulty,
  OptionLabel,
} from "src/generated";

export class UpdateQuestionDto {
  @IsOptional()
  @IsUUID()
  topicId?: string;

  @IsOptional()
  @IsEnum(Difficulty)
  difficulty?: Difficulty;

  @IsOptional()
  @IsString()
  question?: string;

  @IsOptional()
  @IsString()
  explanation?: string;

  @IsOptional()
  @IsEnum(OptionLabel)
  correctAnswer?: OptionLabel;
}