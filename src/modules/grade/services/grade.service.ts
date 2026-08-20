import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { Prisma } from "src/generated";
import { GradeRepository } from "../repository/grade.repository";

@Injectable()
export class GradeService {
  constructor(
    private readonly gradeRepository: GradeRepository,
  ) {}

  async getAll() {
    return this.gradeRepository.findAllWithTopics();
  }

  async getById(id: string) {
  const grade = await this.gradeRepository.findByIdWithTopics(id);

  if (!grade) {
    throw new NotFoundException("Grade not found.");
  }

  return grade;
}

  async getByEducationLevel(educationLevelId: string) {
    return this.gradeRepository.findByEducationLevel(
      educationLevelId,
    );
  }

  async create(data: Prisma.GradeCreateInput) {
    const educationLevelId = data.educationLevel.connect?.id;

    if (!educationLevelId) {
      throw new NotFoundException(
        "Education level is required.",
      );
    }

    const exists =
      await this.gradeRepository.findByEducationLevelAndName(
        educationLevelId,
        data.name,
      );

    if (exists) {
      throw new ConflictException(
        "Grade already exists in this education level.",
      );
    }

    return this.gradeRepository.create(data);
  }

  async update(
    id: string,
    data: Prisma.GradeUpdateInput,
  ) {
    const grade = await this.gradeRepository.findById(id);

    if (!grade) {
      throw new NotFoundException(
        "Grade not found.",
      );
    }

    return this.gradeRepository.update(id, data);
  }

  async delete(id: string) {
    const grade = await this.gradeRepository.findById(id);

    if (!grade) {
      throw new NotFoundException(
        "Grade not found.",
      );
    }

    return this.gradeRepository.delete(id);
  }
}