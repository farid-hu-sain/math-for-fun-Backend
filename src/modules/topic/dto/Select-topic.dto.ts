import {
  IsNotEmpty,
  IsString,
  IsUUID,
} from "class-validator";

export class SelectTopicDto {
  @IsUUID()
  gradeId!: string;

  @IsString()
  @IsNotEmpty()
  name!: string;
}