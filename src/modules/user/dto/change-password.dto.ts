import {
  IsString,
  Length,
} from "class-validator";

export class ChangePasswordDto {
  @IsString()
  @Length(8, 50)
  currentPassword!: string;

  @IsString()
  @Length(8, 50)
  newPassword!: string;
}