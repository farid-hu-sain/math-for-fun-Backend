import {
  BadRequestException,
  Injectable,
} from "@nestjs/common";

import { Difficulty } from "src/generated";

const LABELS = ["A", "B", "C", "D"];

// Level yang BOLEH muncul di field "difficulty" tiap soal, tergantung
// difficulty yang di-request di level batch/request.
const ALLOWED_PER_QUESTION_DIFFICULTY: Record<Difficulty, string[]> = {
  EASY: ["EASY"],
  MEDIUM: ["MEDIUM"],
  HARD: ["HARD"],
  NIGHTMARE: ["NIGHTMARE"],
  // MIX -> per soal HARUS salah satu dari 3 ini, TIDAK BOLEH "MIX" atau "NIGHTMARE"
  MIX: ["EASY", "MEDIUM", "HARD"],
};

@Injectable()
export class QuestionValidator {
  validate(
    questions: any[],
    expectedCount: number,
    requestedDifficulty: Difficulty,
  ) {
    if (!Array.isArray(questions)) {
      throw new BadRequestException(
        "AI must return an array.",
      );
    }

    if (questions.length !== expectedCount) {
      throw new BadRequestException(
        `AI returned ${questions.length} questions instead of ${expectedCount}.`,
      );
    }

    for (const question of questions) {
      this.validateOne(question, requestedDifficulty);
    }

    return questions;
  }

  private validateOne(question: any, requestedDifficulty: Difficulty) {
    if (!question.question) {
      throw new BadRequestException(
        "Question is empty.",
      );
    }

    if (!question.explanation) {
      throw new BadRequestException(
        "Explanation is empty.",
      );
    }

    if (!question.correctAnswer) {
      throw new BadRequestException(
        "Correct answer missing.",
      );
    }

    if (!LABELS.includes(question.correctAnswer)) {
      throw new BadRequestException(
        "Correct answer invalid.",
      );
    }

    // Validasi field "difficulty" per soal - ini yang menangkap kasus
    // AI "curang" nulis "MIX" atau "NIGHTMARE" di soal individual padahal
    // request-nya MIX (yang cuma boleh EASY/MEDIUM/HARD per soal).
    const allowed = ALLOWED_PER_QUESTION_DIFFICULTY[requestedDifficulty];

    if (!question.difficulty || !allowed.includes(question.difficulty)) {
      throw new BadRequestException(
        `Invalid difficulty "${question.difficulty}" for a question in a ` +
          `"${requestedDifficulty}" batch. Expected one of: ${allowed.join(", ")}.`,
      );
    }

    if (!Array.isArray(question.options)) {
      throw new BadRequestException(
        "Options invalid.",
      );
    }

    if (question.options.length !== 4) {
      throw new BadRequestException(
        "Question must contain exactly 4 options.",
      );
    }

    const labels = question.options.map(
      (o: any) => o.label,
    );

    for (const label of LABELS) {
      if (!labels.includes(label)) {
        throw new BadRequestException(
          `Missing option ${label}`,
        );
      }
    }

    if (new Set(labels).size !== 4) {
      throw new BadRequestException(
        "Duplicate option labels.",
      );
    }

    for (const option of question.options) {
      if (!option.content) {
        throw new BadRequestException(
          `Option ${option.label} is empty.`,
        );
      }
    }

    const correct = question.options.find(
      (o: any) =>
        o.label === question.correctAnswer,
    );

    if (!correct) {
      throw new BadRequestException(
        "Correct answer not found in options.",
      );
    }
  }
}