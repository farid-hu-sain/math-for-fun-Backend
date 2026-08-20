import { Injectable, BadRequestException } from "@nestjs/common";

export interface TopicItem {
  name: string;
}

@Injectable()
export class TopicParser {
  parse(text: string): TopicItem[] {
    if (!text) {
      throw new BadRequestException("AI tidak mengembalikan respon.");
    }

    const cleaned = text
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    const firstObject = cleaned.indexOf("{");
    const firstArray = cleaned.indexOf("[");

    const start =
      firstObject === -1
        ? firstArray
        : firstArray === -1
          ? firstObject
          : Math.min(firstObject, firstArray);

    if (start === -1) {
      throw new BadRequestException(
        "AI tidak mengembalikan JSON yang valid.",
      );
    }

    try {
      const json = JSON.parse(cleaned.substring(start));

      if (!Array.isArray(json)) {
        throw new BadRequestException(
          "Output AI harus berupa array.",
        );
      }

      return json as TopicItem[];
    } catch {
      throw new BadRequestException(
        "Gagal membaca JSON dari AI.",
      );
    }
  }
}