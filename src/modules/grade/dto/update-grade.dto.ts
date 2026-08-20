import {
  IsInt,
  IsOptional,
  IsUUID,
  Max,
  Min,
} from "class-validator";

export class UpdateGradeDto {
  @IsOptional()
  @IsUUID()
  educationLevelId?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(12)
  name?: number;
}