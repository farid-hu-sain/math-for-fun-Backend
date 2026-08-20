import {
  IsEnum,
  IsInt,
  IsOptional,
  IsUUID,
  Max,
  Min,
} from "class-validator";

import { Difficulty } from "src/generated";

export class RandomQuestionDto {
  @IsUUID()
  topicId!: string;

  @IsOptional()
  @IsEnum(Difficulty)
  difficulty?: Difficulty;

  @IsInt()
  @Min(1)
  @Max(100)
  limit!: number;
}