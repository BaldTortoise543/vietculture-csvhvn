import { CH1_PART_A } from "./ch1a";
import { CH1_PART_B } from "./ch1b";
import { CH2_PART_A } from "./ch2a";
import { CH2_PART_B } from "./ch2b";
import { CH3_PART_A } from "./ch3a";
import { CH3_PART_B } from "./ch3b";
import { EXAM_QUESTIONS } from "./exam";
import type { Question, QuizMode } from "@/types/course";

export const CH1_QUESTIONS: Question[] = [...CH1_PART_A, ...CH1_PART_B];
export const CH2_QUESTIONS: Question[] = [...CH2_PART_A, ...CH2_PART_B];
export const CH3_QUESTIONS: Question[] = [...CH3_PART_A, ...CH3_PART_B];
export { EXAM_QUESTIONS };

export const ALL_QUESTIONS: Question[] = [
  ...CH1_QUESTIONS,
  ...CH2_QUESTIONS,
  ...CH3_QUESTIONS,
  ...EXAM_QUESTIONS,
];

export function getQuestionById(id: string): Question | undefined {
  return ALL_QUESTIONS.find((q) => q.id === id);
}

export function getQuestionsForMode(params: {
  mode: QuizMode;
  chapterId?: string;
  lessonId?: string;
  incorrectIds?: string[];
  limit?: number;
}): Question[] {
  const { mode, chapterId, lessonId, incorrectIds = [], limit } = params;
  let pool: Question[] = [];

  if (mode === "lesson" && lessonId) {
    pool = ALL_QUESTIONS.filter((q) => q.lessonId === lessonId && q.chapterId !== "exam");
  } else if (mode === "chapter" && chapterId) {
    pool = ALL_QUESTIONS.filter((q) => q.chapterId === chapterId);
  } else if (mode === "incorrect") {
    pool = ALL_QUESTIONS.filter((q) => incorrectIds.includes(q.id));
  } else if (mode === "exam") {
    pool = [...EXAM_QUESTIONS];
  } else {
    pool = [...ALL_QUESTIONS];
  }

  // Shuffle pool (Fisher-Yates)
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return limit && limit > 0 ? shuffled.slice(0, limit) : shuffled;
}
