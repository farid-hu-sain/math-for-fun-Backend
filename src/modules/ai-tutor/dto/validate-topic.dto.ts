import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  MinLength,
} from "class-validator";

export class ValidateTopicDto {
  @IsUUID()
  @IsNotEmpty()
  educationLevelId!: string;

  @IsUUID()
  @IsNotEmpty()
  gradeId!: string;

  @IsOptional()
  @IsUUID()
  topicId?: string;

  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(150)
  customTopic?: string;
}