import {
  IsNotEmpty,
  IsString,
  IsUUID,
  Length,
} from "class-validator";

export class CreateManyQuestionOptionDto {
  @IsUUID()
  questionId!: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 1000)
  optionA!: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 1000)
  optionB!: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 1000)
  optionC!: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 1000)
  optionD!: string;
}