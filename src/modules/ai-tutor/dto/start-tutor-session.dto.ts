import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  MinLength,
} from "class-validator";

import {
  TutorLearningGoal,
  TutorUnderstandingLevel,
} from "src/generated";

export class StartTutorSessionDto {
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

  @IsEnum(TutorLearningGoal)
  learningGoal!: TutorLearningGoal;

  @IsEnum(TutorUnderstandingLevel)
  understandingLevel!: TutorUnderstandingLevel;
}