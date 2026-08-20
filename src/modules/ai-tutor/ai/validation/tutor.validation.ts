import {
  TutorLevelMatch,
  TutorValidationAction,
} from "src/generated";

export interface GeneratedTutorTopic {
  name: string;
  normalizedName: string;
  description: string;
  minimumEducationLevel: string | null;
  minimumGrade: number | null;
  maximumGrade: number | null;
  prerequisites: string[];
}

export interface GeneratedTopicsResult {
  topics: GeneratedTutorTopic[];
}

export interface TopicValidationResult {
  originalTopic: string;
  normalizedTopic: string;
  isMathematics: boolean;
  levelMatch: TutorLevelMatch;
  action: TutorValidationAction;
  recommendedLevel: string | null;
  recommendedGrade: number | null;
  prerequisites: string[];
  message: string;
  clarificationQuestion: string | null;
  confidence: number;
}

const levelMatches = new Set<string>(
  Object.values(TutorLevelMatch),
);

const validationActions = new Set<string>(
  Object.values(TutorValidationAction),
);

export function validateGeneratedTopics(
  value: unknown,
): GeneratedTopicsResult {
  if (!isRecord(value)) {
    throw new Error(
      "AI topic response harus berupa object.",
    );
  }

  if (!Array.isArray(value.topics)) {
    throw new Error(
      "Field topics pada response AI harus berupa array.",
    );
  }

  if (value.topics.length === 0) {
    throw new Error(
      "AI tidak menghasilkan topic apa pun.",
    );
  }

  const topics = value.topics.map(
    (topic, index) =>
      validateGeneratedTopic(topic, index),
  );

  const uniqueTopics = new Map<
    string,
    GeneratedTutorTopic
  >();

  for (const topic of topics) {
    const normalizedKey =
      normalizeTopicSlug(topic.normalizedName);

    if (!uniqueTopics.has(normalizedKey)) {
      uniqueTopics.set(normalizedKey, {
        ...topic,
        normalizedName: normalizedKey,
      });
    }
  }

  if (uniqueTopics.size === 0) {
    throw new Error(
      "Semua topic hasil AI tidak valid.",
    );
  }

  return {
    topics: Array.from(uniqueTopics.values()),
  };
}

export function validateTopicValidationResult(
  value: unknown,
): TopicValidationResult {
  if (!isRecord(value)) {
    throw new Error(
      "AI validation response harus berupa object.",
    );
  }

  const originalTopic = readRequiredString(
    value.originalTopic,
    "originalTopic",
    2,
    150,
  );

  const normalizedTopic = readRequiredString(
    value.normalizedTopic,
    "normalizedTopic",
    2,
    150,
  );

  if (typeof value.isMathematics !== "boolean") {
    throw new Error(
      "Field isMathematics harus berupa boolean.",
    );
  }

  const levelMatch = readEnumValue(
    value.levelMatch,
    levelMatches,
    "levelMatch",
  ) as TutorLevelMatch;

  const action = readEnumValue(
    value.action,
    validationActions,
    "action",
  ) as TutorValidationAction;

  const recommendedLevel =
    readNullableString(
      value.recommendedLevel,
      "recommendedLevel",
      50,
    );

  const recommendedGrade =
    readNullableGrade(
      value.recommendedGrade,
    );

  const prerequisites =
    readStringArray(
      value.prerequisites,
      "prerequisites",
      20,
    );

  const message = readRequiredString(
    value.message,
    "message",
    2,
    500,
  );

  const clarificationQuestion =
    readNullableString(
      value.clarificationQuestion,
      "clarificationQuestion",
      500,
    );

  const confidence = readConfidence(
    value.confidence,
  );

  if (
    action ===
      TutorValidationAction.ASK_CLARIFICATION &&
    !clarificationQuestion
  ) {
    throw new Error(
      "clarificationQuestion wajib diisi ketika action adalah ASK_CLARIFICATION.",
    );
  }

  return {
    originalTopic,
    normalizedTopic,
    isMathematics: value.isMathematics,
    levelMatch,
    action,
    recommendedLevel,
    recommendedGrade,
    prerequisites,
    message,
    clarificationQuestion:
      action ===
      TutorValidationAction.ASK_CLARIFICATION
        ? clarificationQuestion
        : null,
    confidence,
  };
}

function validateGeneratedTopic(
  value: unknown,
  index: number,
): GeneratedTutorTopic {
  if (!isRecord(value)) {
    throw new Error(
      `Topic pada index ${index} harus berupa object.`,
    );
  }

  const name = readRequiredString(
    value.name,
    `topics[${index}].name`,
    2,
    150,
  );

  const rawNormalizedName =
    readRequiredString(
      value.normalizedName,
      `topics[${index}].normalizedName`,
      2,
      180,
    );

  const normalizedName =
    normalizeTopicSlug(rawNormalizedName);

  const description =
    readRequiredString(
      value.description,
      `topics[${index}].description`,
      5,
      500,
    );

  const minimumEducationLevel =
    readNullableString(
      value.minimumEducationLevel,
      `topics[${index}].minimumEducationLevel`,
      50,
    );

  const minimumGrade = readNullableGrade(
    value.minimumGrade,
    `topics[${index}].minimumGrade`,
  );

  const maximumGrade = readNullableGrade(
    value.maximumGrade,
    `topics[${index}].maximumGrade`,
  );

  if (
    minimumGrade !== null &&
    maximumGrade !== null &&
    minimumGrade > maximumGrade
  ) {
    throw new Error(
      `minimumGrade tidak boleh lebih besar dari maximumGrade pada topic index ${index}.`,
    );
  }

  const prerequisites = readStringArray(
    value.prerequisites,
    `topics[${index}].prerequisites`,
    20,
  );

  return {
    name,
    normalizedName,
    description,
    minimumEducationLevel,
    minimumGrade,
    maximumGrade,
    prerequisites,
  };
}

function normalizeTopicSlug(
  value: string,
): string {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

function isRecord(
  value: unknown,
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function readRequiredString(
  value: unknown,
  fieldName: string,
  minLength: number,
  maxLength: number,
): string {
  if (typeof value !== "string") {
    throw new Error(
      `Field ${fieldName} harus berupa string.`,
    );
  }

  const result = value.trim();

  if (
    result.length < minLength ||
    result.length > maxLength
  ) {
    throw new Error(
      `Panjang field ${fieldName} harus antara ${minLength} dan ${maxLength} karakter.`,
    );
  }

  return result;
}

function readNullableString(
  value: unknown,
  fieldName: string,
  maxLength: number,
): string | null {
  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return null;
  }

  if (typeof value !== "string") {
    throw new Error(
      `Field ${fieldName} harus berupa string atau null.`,
    );
  }

  const result = value.trim();

  if (result.length > maxLength) {
    throw new Error(
      `Field ${fieldName} maksimal ${maxLength} karakter.`,
    );
  }

  return result || null;
}

function readStringArray(
  value: unknown,
  fieldName: string,
  maxItems: number,
): string[] {
  if (value === null || value === undefined) {
    return [];
  }

  if (!Array.isArray(value)) {
    throw new Error(
      `Field ${fieldName} harus berupa array.`,
    );
  }

  const result = value
    .filter(
      (item): item is string =>
        typeof item === "string",
    )
    .map((item) => item.trim())
    .filter(Boolean)
    .filter(
      (item, index, array) =>
        array.findIndex(
          (candidate) =>
            candidate.toLowerCase() ===
            item.toLowerCase(),
        ) === index,
    )
    .slice(0, maxItems);

  return result;
}

function readNullableGrade(
  value: unknown,
  fieldName = "recommendedGrade",
): number | null {
  if (value === null || value === undefined) {
    return null;
  }

  if (
    typeof value !== "number" ||
    !Number.isInteger(value) ||
    value < 1 ||
    value > 12
  ) {
    throw new Error(
      `Field ${fieldName} harus berupa integer antara 1 dan 12 atau null.`,
    );
  }

  return value;
}

function readConfidence(
  value: unknown,
): number {
  if (
    typeof value !== "number" ||
    !Number.isFinite(value) ||
    value < 0 ||
    value > 1
  ) {
    throw new Error(
      "Field confidence harus berupa angka antara 0 dan 1.",
    );
  }

  return value;
}

function readEnumValue(
  value: unknown,
  validValues: Set<string>,
  fieldName: string,
): string {
  if (
    typeof value !== "string" ||
    !validValues.has(value)
  ) {
    throw new Error(
      `Field ${fieldName} memiliki nilai yang tidak valid.`,
    );
  }

  return value;
}