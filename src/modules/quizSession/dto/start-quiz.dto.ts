import {
  IsArray,
  IsEnum,
  IsUUID,
} from "class-validator";

import { Difficulty } from "src/generated";

export class StartQuizDto {
  @IsUUID()
  gradeId!: string;

  @IsEnum(Difficulty)
  difficulty!: Difficulty;

  @IsArray()
  @IsUUID("4", { each: true })
  questionIds!: string[];
}