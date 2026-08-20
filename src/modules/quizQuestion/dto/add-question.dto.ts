import {
  IsInt,
  IsUUID,
  Max,
  Min,
} from "class-validator";

export class AddQuestionDto {
  @IsUUID()
  quizId!: string;

  @IsUUID()
  questionId!: string;

  @IsInt()
  @Min(1)
  @Max(100)
  number!: number;
}