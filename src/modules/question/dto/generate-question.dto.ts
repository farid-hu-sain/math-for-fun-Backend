import {
  IsEnum,
  IsInt,
  IsUUID,
  Max,
  Min,
} from "class-validator";

import { Difficulty } from "src/generated";

export class GenerateQuestionDto {
  @IsUUID()
  topicId!: string;

  @IsEnum(Difficulty)
  difficulty!: Difficulty;

  @IsInt()
  @Min(1)
  @Max(20)
  total!: number;
}