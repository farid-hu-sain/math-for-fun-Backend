import {
  IsInt,
  IsNotEmpty,
  IsUUID,
  Max,
  Min,
} from "class-validator";

export class CreateGradeDto {
  @IsUUID()
  @IsNotEmpty()
  educationLevelId!: string;

  @IsInt()
  @Min(1)
  @Max(12)
  name!: number;
}