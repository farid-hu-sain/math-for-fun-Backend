import {
  IsNotEmpty,
  IsString,
  IsUUID,
  Length,
} from "class-validator";

export class CreateTopicDto {
  @IsUUID()
  @IsNotEmpty()
  gradeId!: string;

  @IsString()
  @IsNotEmpty()
  @Length(2, 100)
  name!: string;
}
