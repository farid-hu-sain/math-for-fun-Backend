import {
  IsOptional,
  IsString,
  IsUUID,
  Length,
} from "class-validator";

export class UpdateTopicDto {
  @IsOptional()
  @IsUUID()
  gradeId?: string;

  @IsOptional()
  @IsString()
  @Length(2, 100)
  name?: string;
}