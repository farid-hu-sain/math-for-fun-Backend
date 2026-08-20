export class ResultCalculator {

  /**
   * Menghitung jumlah jawaban benar
   */
  static calculateCorrect(
    answers: {
      isCorrect: boolean;
    }[],
  ): number {
    return answers.filter(
      (answer) => answer.isCorrect,
    ).length;
  }

  /**
   * Menghitung jumlah jawaban salah
   */
  static calculateWrong(
    totalQuestion: number,
    correct: number,
  ): number {
    return totalQuestion - correct;
  }

  /**
   * Menghitung persentase nilai
   */
  static calculatePercentage(
    correct: number,
    totalQuestion: number,
  ): number {
    if (totalQuestion === 0) {
      return 0;
    }

    return Number(
      (
        (correct / totalQuestion) *
        100
      ).toFixed(2),
    );
  }

  /**
   * Menghitung score akhir
   * Untuk sementara score = percentage
   */
  static calculateScore(
    percentage: number,
  ): number {
    return percentage;
  }

  /**
   * Menghitung durasi quiz (detik)
   */
  static calculateDuration(
    startedAt: Date,
    finishedAt: Date,
  ): number {
    return Math.floor(
      (
        finishedAt.getTime() -
        startedAt.getTime()
      ) / 1000,
    );
  }
}