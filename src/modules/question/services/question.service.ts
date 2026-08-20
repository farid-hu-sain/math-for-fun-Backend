import {
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import {
  Prisma,
  Difficulty,
} from "src/generated";

import { QuestionRepository } from "../repository/question.repository";
import { QuestionValidator } from "../ai/question.validator";
import { QuestionParser } from "../ai/question.parser";
import { JsonParser } from "src/ai/parsers/json.parser";
import { AIService } from "src/ai/ai.service";
import { GenerateQuestionDto } from "../dto/generate-question.dto";
import { QuestionPrompt } from "../ai/question.prompt";

@Injectable()
export class QuestionService {
  constructor(
    private readonly questionRepository: QuestionRepository,

    private readonly ai: AIService,
    private readonly jsonParser: JsonParser,
    private readonly parser: QuestionParser,
    private readonly validator: QuestionValidator,
  ) {}

  async getAll() {
  return this.questionRepository.findAll();
}

  async getRandomQuestions(
    limit: number,
    topicId?: string,
    difficulty?: Difficulty,
  ) {
    if (topicId && difficulty) {
      return this.questionRepository.findRandomByTopicAndDifficulty(
        topicId,
        difficulty,
        limit,
      );
    }

    if (topicId) {
      return this.questionRepository.findRandomByTopic(
        topicId,
        limit,
      );
    }

    return this.questionRepository.findRandom(limit);
  }

  async getByTopic(topicId: string) {
    return this.questionRepository.findByTopic(topicId);
  }

   async generateQuestions(dto: GenerateQuestionDto) {
    const topic = await this.questionRepository.findTopicWithGrade(
      dto.topicId,
    );
 
    if (!topic) {
      throw new NotFoundException("Topic not found.");
    }
 
    const prompt = QuestionPrompt.build(
      topic.name,
      topic.grade.name,
      topic.grade.educationLevel.name,
      dto.difficulty,
      dto.total,
    );
 
    const raw = await this.ai.generate(prompt);
    console.log("RAW AI OUTPUT:", raw);
    const questions = this.parser.parse(raw);
 
    this.validator.validate(
      questions,
      dto.total,
      dto.difficulty,
    );
 
    // Titik penting: soal yang sudah lolos validasi BARU disimpan ke DB
    // di sini, sekaligus dengan opsi jawabannya, dibungkus 1 transaction.
    return this.questionRepository.createManyWithOptions(
      dto.topicId,
      questions,
    );
  }


  async createQuestion(
    data: Prisma.QuestionCreateInput,
  ) {
    return this.questionRepository.create(data);
  }

  async updateQuestion(
    id: string,
    data: Prisma.QuestionUpdateInput,
  ) {
    const question =
      await this.questionRepository.findById(id);

    if (!question) {
      throw new NotFoundException(
        "Question not found.",
      );
    }

    return this.questionRepository.update(
      id,
      data,
    );
  }

  async deleteQuestion(id: string) {
    const question =
      await this.questionRepository.findById(id);

    if (!question) {
      throw new NotFoundException(
        "Question not found.",
      );
    }

    return this.questionRepository.delete(id);
  }
}