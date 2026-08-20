import { IsUUID } from "class-validator";

export class RecommendationDto {
  @IsUUID()
  topicId!: string;
}