import {
  IsString,
  Length,
} from "class-validator";

export class DeleteAccountDto {
  @IsString()
  @Length(8, 50)
  password!: string;
}