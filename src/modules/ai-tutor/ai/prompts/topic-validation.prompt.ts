interface TopicValidationPromptInput {
  educationLevel: string;
  grade: number;
  topic: string;
}

export function buildTopicValidationPrompt(
  input: TopicValidationPromptInput,
): string {
  return `
You are an expert Indonesian mathematics education evaluator.

Evaluate whether the following mathematics topic is appropriate for the student's education level and grade.

Student education level: ${input.educationLevel}
Student grade: ${input.grade}
Requested topic: ${input.topic}

Your responsibilities:

1. Normalize the topic into a clear formal Indonesian mathematics topic name.
2. Determine whether the topic is related to mathematics.
3. Determine whether the topic matches the student's current level.
4. Recommend the most appropriate education level and grade.
5. Identify prerequisite topics.
6. Choose the correct action for the tutoring application.
7. Provide a short Indonesian message for the student.
8. Return a confidence score between 0 and 1.

Use one of these levelMatch values:

- MATCH
  The topic is appropriate for the selected level and grade.

- SLIGHTLY_ABOVE
  The topic is slightly above the current grade but still reasonable.

- FAR_ABOVE
  The topic is significantly above the current education level or grade.

- BELOW_LEVEL
  The topic is considerably below the student's current level.

- UNKNOWN
  The topic is unclear, ambiguous, unrelated to mathematics, or cannot be classified reliably.

Use one of these action values:

- START
  Start the tutor session normally.

- START_WITH_WARNING
  Allow the student to continue but show a warning.

- OFFER_FOUNDATION_PATH
  Recommend learning prerequisites or beginning from foundational concepts.

- ASK_CLARIFICATION
  Ask the student to clarify the requested topic.

Return ONLY valid JSON.

Do not include markdown.
Do not include code fences.
Do not include explanations outside the JSON.
Do not include trailing commas.

Use exactly this structure:

{
  "originalTopic": "${input.topic}",
  "normalizedTopic": "Persamaan Linear Satu Variabel",
  "isMathematics": true,
  "levelMatch": "MATCH",
  "action": "START",
  "recommendedLevel": "SMP",
  "recommendedGrade": 7,
  "prerequisites": [
    "Operasi bilangan bulat",
    "Aljabar dasar"
  ],
  "message": "Materi ini sesuai untuk tingkat SMP kelas 7.",
  "clarificationQuestion": null,
  "confidence": 0.95
}

Additional rules:

- If the input is not mathematics-related, use:
  levelMatch = "UNKNOWN"
  action = "ASK_CLARIFICATION"
  isMathematics = false

- If the topic is ambiguous, clarificationQuestion must contain a concise Indonesian question.

- If action is not ASK_CLARIFICATION, clarificationQuestion must be null.

- recommendedGrade must be an integer from 1 to 12 when known.

- prerequisites must contain unique and relevant topic names.

- Do not refuse advanced topics automatically. For topics far above the selected level, use OFFER_FOUNDATION_PATH.
`.trim();
}