import {
    Difficulty,
    OptionLabel,
} from "src/generated";

export interface AIQuestion {

    question: string;

    explanation: string;

    difficulty: Difficulty;

    correctAnswer: OptionLabel;

    options: {

        label: OptionLabel;

        content: string;

    }[];
}