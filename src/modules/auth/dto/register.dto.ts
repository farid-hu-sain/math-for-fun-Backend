import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
} from "class-validator";

export class RegisterDto {
  @IsEmail()
  email!: string;

  @IsString()
  @Length(8, 50)
  password!: string;

  @IsString()
  @Length(3, 30)
  username!: string;

}
