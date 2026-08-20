import { Injectable, BadRequestException } from "@nestjs/common";
import { AIQuestion } from "../question.types";

@Injectable()
export class QuestionParser {
  parse(text: string): AIQuestion[] {
    if (!text) {
      throw new BadRequestException("AI tidak mengembalikan respon.");
    }

    let cleaned = text.trim();
    cleaned = cleaned.replace(/```json/gi, "");
    cleaned = cleaned.replace(/```/g, "");

    const jsonArrayString = this.extractJsonArray(cleaned);
    const sanitized = this.sanitizeBackslashes(jsonArrayString);

    try {
      const json = JSON.parse(sanitized);

      if (!Array.isArray(json)) {
        throw new BadRequestException(
          "Output AI harus berupa array.",
        );
      }

      return json as AIQuestion[];
    } catch (err) {
      if (err instanceof BadRequestException) {
        throw err;
      }

      throw new BadRequestException(
        "AI returned invalid JSON.",
      );
    }
  }

  // Jaring pengaman: kalau AI tetap nyelipin notasi LaTeX (\vec, \begin,
  // \cdot, dll) walau sudah dilarang di prompt, backslash-nya akan
  // di-escape jadi "\\" di sini - supaya JSON.parse gak langsung gagal
  // cuma karena escape sequence yang gak dikenali standar JSON.
  // Escape sequence JSON yang VALID: \" \\ \/ \b \f \n \r \t \uXXXX -
  // backslash yang TIDAK diikuti salah satu dari itu berarti backslash
  // "liar" (biasanya dari LaTeX) dan perlu di-escape ulang.
  private sanitizeBackslashes(str: string): string {
    return str.replace(/\\(?!["\\/bfnrtu])/g, "\\\\");
  }

  // Cari array JSON yang VALID di dalam teks, dengan menghitung pasangan
  // "[" dan "]" secara presisi - sambil "ngerti" isi string (supaya
  // tanda kurung di dalam teks soal/pembahasan gak keitung sebagai
  // bagian dari struktur array). Ini menangkap 2 kasus sekaligus:
  // 1. AI nambahin teks di DEPAN array (walau sudah dilarang di prompt)
  // 2. AI nambahin teks/komentar di BELAKANG array setelah "]" penutup
  private extractJsonArray(text: string): string {
    const start = text.indexOf("[");

    if (start === -1) {
      throw new BadRequestException(
        "AI tidak mengembalikan array JSON yang valid.",
      );
    }

    let depth = 0;
    let inString = false;
    let escapeNext = false;

    for (let i = start; i < text.length; i++) {
      const char = text[i];

      if (escapeNext) {
        escapeNext = false;
        continue;
      }

      if (char === "\\") {
        escapeNext = true;
        continue;
      }

      if (char === '"') {
        inString = !inString;
        continue;
      }

      if (inString) {
        continue;
      }

      if (char === "[") {
        depth++;
      } else if (char === "]") {
        depth--;

        if (depth === 0) {
          return text.substring(start, i + 1);
        }
      }
    }

    // Depth gak pernah balik ke 0 sampai teks habis - berarti responsnya
    // KEPOTONG (biasanya karena limit token AI). Pesan error ini beda
    // dari "invalid JSON" biasa, biar lebih gampang di-diagnosa.
    throw new BadRequestException(
      "AI tidak mengembalikan array JSON yang lengkap (kemungkinan " +
        "respons terpotong - coba kurangi jumlah soal per request).",
    );
  }
}