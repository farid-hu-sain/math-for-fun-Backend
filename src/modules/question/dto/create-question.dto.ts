import {
  IsEnum,
  IsNotEmpty,
  IsString,
  IsUUID,
} from "class-validator";

import {
  Difficulty,
  OptionLabel,
} from "src/generated";

export class CreateQuestionDto {
  @IsUUID()
  topicId!: string;

  @IsEnum(Difficulty)
  difficulty!: Difficulty;

  @IsString()
  @IsNotEmpty()
  question!: string;

  @IsString()
  @IsNotEmpty()
  explanation!: string;

  @IsEnum(OptionLabel)
  correctAnswer!: OptionLabel;
}