import { IsString, MinLength } from 'class-validator';

export class ResetPasswordDto {
  @IsString()
  resetToken!: string;

  @IsString()
  @MinLength(8, {
    message: 'Password minimal 8 karakter',
  })
  newPassword!: string;
}