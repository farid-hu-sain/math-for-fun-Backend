import {
  IsEnum,
  IsInt,
  IsUUID,
  Max,
  Min,
} from "class-validator";

import { Difficulty } from "src/generated";

export class GenerateQuizDto {
  @IsUUID()
  gradeId!: string;

  @IsEnum(Difficulty)
  difficulty!: Difficulty;

  @IsInt()
  @Min(5)
  @Max(50)
  totalQuestion!: number;
}