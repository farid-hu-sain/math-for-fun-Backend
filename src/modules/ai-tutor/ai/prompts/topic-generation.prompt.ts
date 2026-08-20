interface TopicGenerationPromptInput {
  educationLevel: string;
  grade: number;
  topicCount?: number;
}

export function buildTopicGenerationPrompt(
  input: TopicGenerationPromptInput,
): string {
  const topicCount = input.topicCount ?? 10;

  return `
You are an expert Indonesian mathematics curriculum designer.

Generate exactly ${topicCount} mathematics learning topics for:

Education level: ${input.educationLevel}
Grade: ${input.grade}

The topics must:

1. Be appropriate for the selected education level and grade.
2. Cover distinct mathematical concepts.
3. Avoid duplicate or nearly identical topics.
4. Use clear and formal Indonesian topic names.
5. Include a short description that is understandable by students.
6. Include realistic prerequisite topics.
7. Specify the minimum and maximum recommended grade.
8. Only contain mathematics-related subjects.
9. Avoid topics that are far above the student's current level.
10. Be suitable for an AI tutoring application.

Return ONLY valid JSON.

Do not include markdown.
Do not include code fences.
Do not include explanations outside the JSON.
Do not include trailing commas.

Use exactly this structure:

{
  "topics": [
    {
      "name": "Persamaan Linear Satu Variabel",
      "normalizedName": "persamaan-linear-satu-variabel",
      "description": "Mempelajari persamaan yang memiliki satu variabel berpangkat satu.",
      "minimumEducationLevel": "SMP",
      "minimumGrade": 7,
      "maximumGrade": 8,
      "prerequisites": [
        "Operasi bilangan bulat",
        "Aljabar dasar"
      ]
    }
  ]
}

Rules for normalizedName:

- Use lowercase letters.
- Replace spaces with hyphens.
- Remove punctuation.
- Do not include duplicate hyphens.
- Do not include grade or education-level names unless they are part of the actual topic.
`.trim();
}