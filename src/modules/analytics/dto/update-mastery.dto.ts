import {
  IsNumber,
  IsUUID,
  Max,
  Min,
} from "class-validator";

export class UpdateMasteryDto {
  @IsUUID("4", {
    message: "topicId must be a valid UUID.",
  })
  topicId!: string;

  @IsNumber(
    {
      allowInfinity: false,
      allowNaN: false,
    },
    {
      message: "mastery must be a number.",
    },
  )
  @Min(0)
  @Max(100)
  mastery!: number;
}