import { Difficulty } from "src/generated";

export class QuestionPrompt {
  static build(
    topic: string,
    grade: number,
    educationLevel: string,
    difficulty: Difficulty,
    total: number,
  ) {
    const difficultyInstruction = this.buildDifficultyInstruction(difficulty);

    return `
Kamu adalah guru matematika Indonesia.

Tugasmu membuat TEPAT ${total} soal matematika, dikembalikan sebagai SATU ARRAY JSON berisi ${total} objek.

ATURAN:

1. Hanya gunakan kurikulum Indonesia (Kurikulum Merdeka, atau Kurikulum 2013 jika materi tidak tersedia di Kurikulum Merdeka).
2. Hanya gunakan materi:

Jenjang    : ${educationLevel}
Kelas      : ${grade}
Topik      : ${topic}
Total soal : ${total}

3. Jangan keluar dari topik.
4. Jangan membuat materi kelas lain.
5. Jangan membuat materi universitas.
6. Variasikan konteks/angka/redaksi tiap soal - hindari pola soal yang
   templatetik dan gampang ditebak (misal selalu "2x + 3 = 7" untuk
   persamaan linear). Gunakan konteks cerita yang berbeda-beda
   (uang, jarak, waktu, benda sehari-hari, dll) dan angka yang bervariasi.
7. JANGAN PERNAH gunakan notasi LaTeX atau simbol matematika berbasis
   backslash (seperti \vec, \begin{pmatrix}, \cdot, \theta, \frac, \circ,
   \sqrt, dsb) di mana pun dalam output - ini akan merusak format JSON.
   Tulis semua notasi matematika pakai TEKS BIASA:
   - Vektor: tulis sebagai "(2, -1, 3)" atau "vektor a", BUKAN "\vec{a}"
     atau "\begin{pmatrix}...\end{pmatrix}"
   - Pecahan: tulis sebagai "a/b" atau "1/2", BUKAN "\frac{1}{2}"
   - Akar: tulis sebagai "sqrt(x)" atau "akar(x)", BUKAN "\sqrt{x}"
   - Sudut/derajat: tulis sebagai "60 derajat" atau "60°", BUKAN "60^\circ"
   - Perkalian titik/dot product: tulis sebagai "." atau "dot", BUKAN "\cdot"
   - JANGAN gunakan tanda dolar ($) untuk membungkus rumus matematika
8. Tulis "explanation" secara LANGSUNG dan RINGKAS - langsung ke langkah
   penyelesaian final. JANGAN menunjukkan proses "mencoba-coba",
   "mempertimbangkan ulang", atau kalimat seperti "mari kita revisi",
   "oh, jika...", "ini agak ambigu". Rencanakan dulu jawaban yang benar
   sebelum menulis, lalu tulis SATU kali penjelasan yang bersih dan padat
   (maksimal 4-5 kalimat per soal). Ini penting untuk menjaga output
   tetap ringkas dan tidak terpotong karena batas panjang respons.
6. Variasikan konteks/angka/redaksi tiap soal - hindari pola soal yang
   templatetik dan gampang ditebak (misal selalu "2x + 3 = 7" untuk
   persamaan linear). Gunakan konteks cerita yang berbeda-beda
   (uang, jarak, waktu, benda sehari-hari, dll) dan angka yang bervariasi.

${difficultyInstruction}

==========================
FORMAT OUTPUT (WAJIB ARRAY, bukan objek tunggal)
==========================

Jawaban HARUS berupa ARRAY JSON berisi TEPAT ${total} objek dengan format:

[
  {
    "question":"...",
    "difficulty":"...",
    "correctAnswer":"A",
    "explanation":"...",
    "options":[
      { "label":"A", "content":"..." },
      { "label":"B", "content":"..." },
      { "label":"C", "content":"..." },
      { "label":"D", "content":"..." }
    ]
  }
]

Rules tambahan:

- HARUS tepat ${total} objek di dalam array - tidak boleh kurang atau lebih
- tepat 4 pilihan per soal
- label hanya A,B,C,D
- hanya SATU jawaban benar per soal
- explanation menjelaskan langkah penyelesaian
- semua pilihan masuk akal (tidak ada pilihan yang jelas-jelas mustahil)
- jangan gunakan markdown
- jangan gunakan backtick
- output HANYA array JSON, tanpa teks/komentar lain di luar array
`;
  }

  private static buildDifficultyInstruction(difficulty: Difficulty): string {
    if (difficulty === "MIX") {
      return `
==========================
TINGKAT KESULITAN: MIX (CAMPURAN)
==========================

Kamu BEBAS menentukan proporsi kesulitan untuk ${`masing-masing soal`},
TAPI untuk SETIAP soal secara individual, kamu HANYA boleh memilih
SALAH SATU dari 3 level berikut (TIDAK BOLEH memilih NIGHTMARE):

EASY
- konsep dasar
- hitungan sederhana
- tidak menjebak

MEDIUM
- membutuhkan analisis
- beberapa langkah pengerjaan

HARD
- soal setingkat olimpiade ringan
- analisis tinggi
- tetap sesuai kurikulum sekolah (BUKAN soal kompetisi nasional)

PENTING SOAL FIELD "difficulty":
- Field "difficulty" pada SETIAP soal WAJIB diisi salah satu dari
  "EASY", "MEDIUM", atau "HARD" - sesuai level soal ITU SENDIRI.
- JANGAN PERNAH menuliskan "MIX" pada field "difficulty" di soal
  manapun - "MIX" bukan level kesulitan yang valid untuk satu soal,
  itu hanya instruksi bahwa BATCH ini boleh campuran.
- JANGAN gunakan "NIGHTMARE" sama sekali untuk mode MIX.
`;
    }

    if (difficulty === "NIGHTMARE") {
      return `
==========================
TINGKAT KESULITAN: NIGHTMARE
==========================

- Setara soal KOMPETISI/OLIMPIADE tingkat NASIONAL/INTERNASIONAL.
- BUKAN sekadar "lebih susah dari HARD" - ini kelas soal yang JAUH
  lebih tinggi, membutuhkan trik/insight non-standar di luar materi
  buku teks biasa, meskipun konsep dasarnya tetap dari topik yang sama.
- Cara penyelesaian harus membutuhkan kreativitas tingkat kompetisi,
  bukan sekadar penerapan rumus berulang.
- Field "difficulty" pada SETIAP soal WAJIB diisi "NIGHTMARE".
`;
    }

    const guide: Record<"EASY" | "MEDIUM" | "HARD", string> = {
      EASY: "- konsep dasar\n- hitungan sederhana\n- tidak menjebak",
      MEDIUM: "- membutuhkan analisis\n- beberapa langkah pengerjaan",
      HARD:
        "- soal setingkat olimpiade ringan\n- analisis tinggi\n- tetap sesuai kurikulum sekolah",
    };

    return `
==========================
TINGKAT KESULITAN: ${difficulty}
==========================

${guide[difficulty as "EASY" | "MEDIUM" | "HARD"]}

Field "difficulty" pada SETIAP soal WAJIB diisi "${difficulty}".
`;
  }
}