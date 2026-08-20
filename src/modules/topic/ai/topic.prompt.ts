export interface TopicPromptInput {
  educationLevel: string;
  grade: number;
}

export function buildTopicPrompt({
  educationLevel,
  grade,
}: TopicPromptInput): string {
  return `
Anda adalah seorang penyusun kurikulum Matematika Indonesia.

Tugas Anda adalah menghasilkan daftar TOPIK pelajaran Matematika berdasarkan jenjang pendidikan yang diberikan.

==========================
DATA PENGGUNA
==========================

Jenjang Pendidikan : ${educationLevel}
Kelas              : ${grade}

==========================
ATURAN
==========================

1. Gunakan Kurikulum Merdeka Indonesia sebagai referensi utama.

2. Jika materi pada Kurikulum Merdeka tidak tersedia, gunakan Kurikulum 2013 Indonesia.

3. Jangan menggunakan kurikulum negara lain.

4. Jangan membuat topik yang belum dipelajari pada jenjang tersebut.

5. Jangan membuat topik dari kelas yang lebih rendah.

6. Jangan membuat topik dari kelas yang lebih tinggi.

7. Jangan membuat topik di luar mata pelajaran Matematika.

8. Jangan memberikan penjelasan.

9. Jangan memberikan nomor urut.

10. Jangan memberikan markdown.

11. Jangan memberikan komentar.

12. Output HARUS berupa JSON VALID.

==========================
FORMAT OUTPUT
==========================

[
  {
    "name": "..."
  }
]

==========================
CONTOH
==========================

Input

Jenjang : SMA
Kelas : 10

Output

[
  {
    "name":"Persamaan Linear"
  },
  {
    "name":"Fungsi"
  }
]

Sekarang buat daftar topik Matematika untuk:

Jenjang : ${educationLevel}
Kelas : ${grade}

Pastikan seluruh topik memang diajarkan pada jenjang tersebut di Indonesia.
`;
}