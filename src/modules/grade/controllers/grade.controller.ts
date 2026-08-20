import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common";

import { GradeService } from "../services/grade.service";

import { CreateGradeDto } from "../dto/create-grade.dto";
import { UpdateGradeDto } from "../dto/update-grade.dto";

@Controller("grades")
export class GradeController {
  constructor(
    private readonly gradeService: GradeService,
  ) {}

  @Get()
  getAll() {
    return this.gradeService.getAll();
  }

  @Get(":id")
  getById(
    @Param("id") id: string,
  ) {
    return this.gradeService.getById(id);
  }

  @Get("education-level/:id")
  getByEducationLevel(
    @Param("id") educationLevelId: string,
  ) {
    return this.gradeService.getByEducationLevel(
      educationLevelId,
    );
  }

  @Post()
  create(
    @Body() dto: CreateGradeDto,
  ) {
    return this.gradeService.create({
      name: dto.name,
      educationLevel: {
        connect: {
          id: dto.educationLevelId,
        },
      },
    });
  }

  @Patch(":id")
  update(
    @Param("id") id: string,
    @Body() dto: UpdateGradeDto,
  ) {
    return this.gradeService.update(id, {
      ...(dto.name !== undefined && {
        name: dto.name,
      }),
      ...(dto.educationLevelId !== undefined && {
        educationLevel: {
          connect: {
            id: dto.educationLevelId,
          },
        },
      }),
    });
  }

  @Delete(":id")
  delete(
    @Param("id") id: string,
  ) {
    return this.gradeService.delete(id);
  }
}