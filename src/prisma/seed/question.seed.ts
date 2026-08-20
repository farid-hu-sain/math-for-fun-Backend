import {
  Difficulty,
  OptionLabel,
  PrismaClient,
} from "../../generated";

export async function seedQuestions(
  prisma: PrismaClient,
) {
  const topic = await prisma.topic.findFirst();

  if (!topic) {
    throw new Error(
      "Topic belum ada. Jalankan TopicSeeder terlebih dahulu.",
    );
  }

  const questions = [
    {
      difficulty: Difficulty.EASY,
      question: "2 + 3 = ?",
      explanation: "2 ditambah 3 menghasilkan 5.",
      correct: OptionLabel.A,
      options: [
        "5",
        "4",
        "6",
        "7",
      ],
    },
    {
      difficulty: Difficulty.EASY,
      question: "7 - 2 = ?",
      explanation: "7 dikurangi 2 adalah 5.",
      correct: OptionLabel.C,
      options: [
        "6",
        "4",
        "5",
        "3",
      ],
    },
    {
      difficulty: Difficulty.EASY,
      question: "8 + 5 = ?",
      explanation: "8 + 5 = 13.",
      correct: OptionLabel.D,
      options: [
        "11",
        "12",
        "14",
        "13",
      ],
    },
    {
      difficulty: Difficulty.MEDIUM,
      question: "12 × 4 = ?",
      explanation: "12 × 4 = 48.",
      correct: OptionLabel.B,
      options: [
        "44",
        "48",
        "46",
        "52",
      ],
    },
    {
      difficulty: Difficulty.MEDIUM,
      question: "36 ÷ 6 = ?",
      explanation: "36 ÷ 6 = 6.",
      correct: OptionLabel.C,
      options: [
        "5",
        "8",
        "6",
        "7",
      ],
    },
    {
      difficulty: Difficulty.MEDIUM,
      question: "15 × 3 = ?",
      explanation: "15 × 3 = 45.",
      correct: OptionLabel.A,
      options: [
        "45",
        "35",
        "40",
        "50",
      ],
    },
    {
      difficulty: Difficulty.HARD,
      question: "144 ÷ 12 = ?",
      explanation: "144 ÷ 12 = 12.",
      correct: OptionLabel.D,
      options: [
        "10",
        "14",
        "11",
        "12",
      ],
    },
    {
      difficulty: Difficulty.HARD,
      question: "25 × 12 = ?",
      explanation: "25 × 12 = 300.",
      correct: OptionLabel.B,
      options: [
        "250",
        "300",
        "325",
        "350",
      ],
    },
    {
      difficulty: Difficulty.HARD,
      question: "96 ÷ 8 = ?",
      explanation: "96 ÷ 8 = 12.",
      correct: OptionLabel.A,
      options: [
        "12",
        "10",
        "14",
        "16",
      ],
    },
    {
      difficulty: Difficulty.HARD,
      question: "45 + 55 = ?",
      explanation: "45 + 55 = 100.",
      correct: OptionLabel.C,
      options: [
        "90",
        "95",
        "100",
        "105",
      ],
    },
  ];

  for (const item of questions) {
    const exist = await prisma.question.findFirst({
      where: {
        topicId: topic.id,
        question: item.question,
      },
    });

    if (exist) continue;

    const question = await prisma.question.create({
      data: {
        topicId: topic.id,
        difficulty: item.difficulty,
        question: item.question,
        explanation: item.explanation,
        correctAnswer: item.correct,
      },
    });

    await prisma.questionOption.createMany({
      data: [
        {
          questionId: question.id,
          label: OptionLabel.A,
          content: item.options[0],
        },
        {
          questionId: question.id,
          label: OptionLabel.B,
          content: item.options[1],
        },
        {
          questionId: question.id,
          label: OptionLabel.C,
          content: item.options[2],
        },
        {
          questionId: question.id,
          label: OptionLabel.D,
          content: item.options[3],
        },
      ],
    });
  }

  console.log("✅ Question");
}