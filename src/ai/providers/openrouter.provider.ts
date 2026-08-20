import { Injectable } from "@nestjs/common";
import OpenAI from "openai";

@Injectable()
export class OpenRouterProvider {
  private readonly client = new OpenAI({
    apiKey: process.env. OPEN_ROUTER_AI_API_KEY,
    baseURL: "https://openrouter.ai/api/v1",
    defaultHeaders: {
      "HTTP-Referer": process.env.OPENROUTER_SITE_URL ?? "http://localhost:5000",
      "X-OpenRouter-Title": process.env.OPENROUTER_APP_NAME ?? "Math For Fun",
    },
  });

  getClient() {
    return this.client;
  }
}