import { IsUUID } from "class-validator";

export class QuizAnalysisParamDto {
  @IsUUID("4", {
    message: "quizId must be a valid UUID.",
  })
  quizId!: string;
}