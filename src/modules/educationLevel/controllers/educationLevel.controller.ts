import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common";


import { CreateEducationLevelDto } from "../dto/create-education-level.dto";
import { UpdateEducationLevelDto } from "../dto/update-education-level.dto";
import { EducationLevelService } from "../services/educationLevel.service";

@Controller("education-levels")
export class EducationLevelController {
  constructor(
    private readonly educationLevelService: EducationLevelService,
  ) {}

  @Get()
  getAll() {
    return this.educationLevelService.getAll();
  }

  @Get(":id")
  getById(
    @Param("id") id: string,
  ) {
    return this.educationLevelService.getById(id);
  }

  @Post()
  create(
    @Body() dto: CreateEducationLevelDto,
  ) {
    return this.educationLevelService.create({
      name: dto.name,
    });
  }

  @Patch(":id")
  update(
    @Param("id") id: string,
    @Body() dto: UpdateEducationLevelDto,
  ) {
    return this.educationLevelService.update(id, {
      ...(dto.name !== undefined && {
        name: dto.name,
      }),
    });
  }

  @Delete(":id")
  delete(
    @Param("id") id: string,
  ) {
    return this.educationLevelService.delete(id);
  }
}