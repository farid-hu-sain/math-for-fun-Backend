import {
  Injectable,
  InternalServerErrorException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

interface OllamaGenerateResponse {
  model: string;
  created_at: string;

  response: string;
  thinking?: string;

  done: boolean;
  done_reason?: string;

  total_duration?: number;
  load_duration?: number;

  prompt_eval_count?: number;
  prompt_eval_duration?: number;

  eval_count?: number;
  eval_duration?: number;
}

export type AIJsonSchema = Record<string, unknown>;

export interface AIGenerateOptions {
  json?: boolean;
  jsonSchema?: AIJsonSchema;
  maxOutputTokens?: number;
  temperature?: number;
}

@Injectable()
export class AIService {
  private readonly baseUrl: string;
  private readonly model: string;

  constructor(
    private readonly configService: ConfigService,
  ) {
    this.baseUrl =
      this.configService.get<string>(
        'OLLAMA_BASE_URL',
        'http://127.0.0.1:11434',
      );

    this.model =
      this.configService.get<string>(
        'OLLAMA_MODEL',
        'qwen3:4b',
      );
  }

  async generate(
    prompt: string,
    options: AIGenerateOptions = {},
  ): Promise<string> {
    try {
      const {
        json = false,
        jsonSchema,
        maxOutputTokens = 2048,
        temperature = json || jsonSchema
          ? 0
          : 0.3,
      } = options;

      const format =
        jsonSchema ??
        (json
          ? 'json'
          : undefined);

      const response =
        await fetch(
          `${this.baseUrl}/api/generate`,
          {
            method: 'POST',

            headers: {
              'Content-Type':
                'application/json',
            },

            body: JSON.stringify({
              model: this.model,

              prompt,

              stream: false,

              /*
               * Qwen3 mendukung thinking.
               * Kita hanya membutuhkan final answer
               * untuk flow aplikasi.
               */
              think: false,

              ...(format !== undefined
                ? {
                    format,
                  }
                : {}),

              keep_alive: '30m',

              options: {
                num_predict:
                  maxOutputTokens,

                temperature,

                top_p: 0.9,
              },
            }),
          },
        );

      if (!response.ok) {
        const errorBody =
          await response.text();

        console.error(
          `Ollama HTTP error ${response.status}:`,
          errorBody,
        );

        throw new ServiceUnavailableException(
          'Layanan AI lokal sedang tidak tersedia.',
        );
      }

      const data =
        (await response.json()) as
          OllamaGenerateResponse;

      const text =
        data.response?.trim();

      if (!text) {
        console.error(
          'Ollama returned empty response:',
          {
            model: data.model,
            done: data.done,
            doneReason:
              data.done_reason,
            thinkingLength:
              data.thinking?.length ?? 0,
          },
        );

        throw new InternalServerErrorException(
          'AI tidak menghasilkan respons.',
        );
      }

      /*
       * Kalau output mentok limit, jangan lanjut parse.
       * Besar kemungkinan JSON terpotong.
       */
      if (
        data.done_reason === 'length'
      ) {
        console.error(
          'Ollama response truncated because output token limit was reached.',
          {
            model: data.model,
            outputTokens:
              data.eval_count,
            responseLength:
              text.length,
          },
        );

        throw new InternalServerErrorException(
          'Respons AI terlalu panjang dan terpotong.',
        );
      }

      this.logGenerationStats(
        data,
        format !== undefined,
      );

      return text;
    } catch (error) {
      if (
        error instanceof
          InternalServerErrorException ||
        error instanceof
          ServiceUnavailableException
      ) {
        throw error;
      }

      console.error(
        'Ollama generation error:',
        error,
      );

      throw new ServiceUnavailableException(
        'Tidak dapat terhubung ke Ollama. Pastikan Ollama sedang berjalan.',
      );
    }
  }

  private logGenerationStats(
    data: OllamaGenerateResponse,
    structuredOutput: boolean,
  ): void {
    const totalDurationMs =
      data.total_duration
        ? data.total_duration /
          1_000_000
        : undefined;

    const loadDurationMs =
      data.load_duration
        ? data.load_duration /
          1_000_000
        : undefined;

    const evalDurationSeconds =
      data.eval_duration
        ? data.eval_duration /
          1_000_000_000
        : undefined;

    const tokensPerSecond =
      data.eval_count &&
      evalDurationSeconds &&
      evalDurationSeconds > 0
        ? data.eval_count /
          evalDurationSeconds
        : undefined;

    console.log(
      'Ollama generation completed',
      {
        model: data.model,
        structuredOutput,

        doneReason:
          data.done_reason,

        totalDurationMs:
          totalDurationMs != null
            ? Number(
                totalDurationMs.toFixed(
                  2,
                ),
              )
            : undefined,

        loadDurationMs:
          loadDurationMs != null
            ? Number(
                loadDurationMs.toFixed(
                  2,
                ),
              )
            : undefined,

        promptTokens:
          data.prompt_eval_count,

        outputTokens:
          data.eval_count,

        thinkingLength:
          data.thinking?.length ?? 0,

        tokensPerSecond:
          tokensPerSecond != null
            ? Number(
                tokensPerSecond.toFixed(
                  2,
                ),
              )
            : undefined,
      },
    );
  }
}