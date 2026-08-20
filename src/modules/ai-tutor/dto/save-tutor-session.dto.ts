import { IsBoolean } from "class-validator";

export class SaveTutorSessionDto {
  @IsBoolean()
  isSaved!: boolean;
}