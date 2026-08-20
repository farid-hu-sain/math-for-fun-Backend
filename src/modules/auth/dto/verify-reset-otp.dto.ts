import { IsEmail, IsString, Length } from 'class-validator';

export class VerifyResetOtpDto {
  @IsEmail({}, { message: 'Format email tidak valid' })
  email!: string;

  @IsString()
  @Length(6, 6, {
    message: 'OTP harus terdiri dari 6 digit',
  })
  otp!: string;
}