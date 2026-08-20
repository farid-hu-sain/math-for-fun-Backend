import {
  Injectable,
  ConflictException,
  NotFoundException,
} from "@nestjs/common";

import { Prisma } from "src/generated";
import { EducationLevelRepository } from "../repository/educationlevel.repository";

@Injectable()
export class EducationLevelService {
  constructor(
    private readonly educationLevelRepository: EducationLevelRepository,
  ) {}

  async getAll() {
    return this.educationLevelRepository.findAllWithGrades();
  }

  async getById(id: string) {
    const educationLevel =
      await this.educationLevelRepository.findById(id);

    if (!educationLevel) {
      throw new NotFoundException(
        "Education level not found.",
      );
    }

    return educationLevel;
  }

  async create(
    data: Prisma.EducationLevelCreateInput,
  ) {
    const exists =
      await this.educationLevelRepository.findByName(
        data.name,
      );

    if (exists) {
      throw new ConflictException(
        "Education level already exists.",
      );
    }

    return this.educationLevelRepository.create(data);
  }

  async update(
    id: string,
    data: Prisma.EducationLevelUpdateInput,
  ) {
    const educationLevel =
      await this.educationLevelRepository.findById(id);

    if (!educationLevel) {
      throw new NotFoundException(
        "Education level not found.",
      );
    }

    if (data.name && typeof data.name === "string") {
      const exists =
        await this.educationLevelRepository.findByName(
          data.name,
        );

      if (exists && exists.id !== id) {
        throw new ConflictException(
          "Education level already exists.",
        );
      }
    }

    return this.educationLevelRepository.update(
      id,
      data,
    );
  }

  async delete(id: string) {
    const educationLevel =
      await this.educationLevelRepository.findById(id);

    if (!educationLevel) {
      throw new NotFoundException(
        "Education level not found.",
      );
    }

    return this.educationLevelRepository.delete(id);
  }
}