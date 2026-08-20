import {
  IsOptional,
  IsString,
  Length,
} from "class-validator";

export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  @Length(3, 30)
  username!: string;

  @IsOptional()
  @IsString()
  avatar?: string;
}