import {
  IsOptional,
  IsString,
  Length,
} from "class-validator";

export class UpdateEducationLevelDto {
  @IsOptional()
  @IsString()
  @Length(2, 100)
  name?: string;
}