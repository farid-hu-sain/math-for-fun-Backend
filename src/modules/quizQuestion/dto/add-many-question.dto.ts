import {
  IsArray,
  IsInt,
  IsUUID,
  Max,
  Min,
  ValidateNested,
} from "class-validator";
import { Type } from "class-transformer";

class QuizQuestionItemDto {
  @IsUUID()
  questionId!: string;

  @IsInt()
  @Min(1)
  @Max(100)
  number!: number;
}

export class AddManyQuestionDto {
  @IsUUID()
  quizId!: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => QuizQuestionItemDto)
  questions!: QuizQuestionItemDto[];
}