import { BadRequestException, Injectable } from "@nestjs/common";
import { TopicItem } from "./topic.parser";

@Injectable()
export class TopicValidator {
  validate(topics: TopicItem[]): TopicItem[] {
    if (!topics.length) {
      throw new BadRequestException(
        "AI tidak menghasilkan topic.",
      );
    }

    const uniqueTopics = new Map<string, TopicItem>();

    for (const topic of topics) {
      if (!topic.name) {
        continue;
      }

      let name = topic.name.trim();

      if (!name.length) {
        continue;
      }

      name = name.replace(/\s+/g, " ");

      uniqueTopics.set(name.toLowerCase(), {
        name,
      });
    }

    const result = [...uniqueTopics.values()];

    if (!result.length) {
      throw new BadRequestException(
        "Seluruh topic yang dihasilkan AI tidak valid.",
      );
    }

    return result;
  }
}