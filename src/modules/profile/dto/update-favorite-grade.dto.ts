import {
  IsNotEmpty,
  IsUUID,
} from "class-validator";

export class UpdateFavoriteGradeDto {
  @IsUUID()
  @IsNotEmpty()
  favoriteGradeId!: string;
}