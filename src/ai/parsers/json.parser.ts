import { Injectable } from "@nestjs/common";

@Injectable()
export class JsonParser {
  parse<T>(text: string): T {
    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const first = cleaned.indexOf("{");
    const firstArray = cleaned.indexOf("[");

    const start =
      first === -1
        ? firstArray
        : firstArray === -1
          ? first
          : Math.min(first, firstArray);

    if (start === -1) {
      throw new Error("AI tidak mengembalikan JSON.");
    }

    return JSON.parse(cleaned.substring(start));
  }
}