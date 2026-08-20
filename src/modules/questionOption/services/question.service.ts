import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { Prisma, OptionLabel } from "src/generated";
import { QuestionOptionRepository } from "../repository/questionOption.repository";


@Injectable()
export class QuestionOptionService {
  constructor(
    private readonly questionOptionRepository: QuestionOptionRepository,
  ) {}

  async getOptions(questionId: string) {
    return this.questionOptionRepository.findByQuestion(
      questionId,
    );
  }

  async createOption(
    data: Prisma.QuestionOptionCreateInput,
  ) {
    const questionId = data.question.connect?.id;
    const label = data.label;

    if (!questionId || !label) {
      throw new NotFoundException(
        "Question and label are required.",
      );
    }

    const exists =
      await this.questionOptionRepository.findByQuestionAndLabel(
        questionId,
        label as OptionLabel,
      );

    if (exists) {
      throw new ConflictException(
        "Option label already exists for this question.",
      );
    }

    return this.questionOptionRepository.create(
      data,
    );
  }

  async createManyOptions(
    data: Prisma.QuestionOptionCreateManyInput[],
  ) {
    return this.questionOptionRepository.createMany(
      data,
    );
  }

  async updateOption(
    id: string,
    data: Prisma.QuestionOptionUpdateInput,
  ) {
    const option =
      await this.questionOptionRepository.findById(
        id,
      );

    if (!option) {
      throw new NotFoundException(
        "Question option not found.",
      );
    }

    return this.questionOptionRepository.update(
      id,
      data,
    );
  }

  async deleteOption(id: string) {
    const option =
      await this.questionOptionRepository.findById(
        id,
      );

    if (!option) {
      throw new NotFoundException(
        "Question option not found.",
      );
    }

    return this.questionOptionRepository.delete(id);
  }

  async deleteOptionsByQuestion(
    questionId: string,
  ) {
    return this.questionOptionRepository.deleteByQuestion(
      questionId,
    );
  }
}