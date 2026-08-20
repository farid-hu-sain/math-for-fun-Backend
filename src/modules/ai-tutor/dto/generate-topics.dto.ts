import {
  IsNotEmpty,
  IsUUID,
} from "class-validator";

export class GenerateTopicsDto {
  @IsUUID()
  @IsNotEmpty()
  educationLevelId!: string;

  @IsUUID()
  @IsNotEmpty()
  gradeId!: string;
}