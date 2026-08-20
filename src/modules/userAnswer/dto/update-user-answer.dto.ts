import {
  IsBoolean,
  IsEnum,
  IsOptional,
} from "class-validator";

import { OptionLabel } from "src/generated";

export class UpdateUserAnswerDto {
  @IsOptional()
  @IsEnum(OptionLabel)
  selected?: OptionLabel;

}