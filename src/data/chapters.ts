import { CHAPTER_1 } from "./chapter1";
import { CHAPTER_2 } from "./chapter2";
import { CHAPTER_3 } from "./chapter3";
import type { Chapter, Lesson } from "@/types/course";

export const CHAPTERS: Chapter[] = [CHAPTER_1, CHAPTER_2, CHAPTER_3];

export function getChapterById(id: string): Chapter | undefined {
  return CHAPTERS.find((c) => c.id === id);
}

export function getAllLessons(): Lesson[] {
  return CHAPTERS.flatMap((c) => c.lessons);
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return getAllLessons().find((l) => l.id === lessonId);
}

export function getAllFlashcards() {
  return CHAPTERS.flatMap((c) => c.flashcards);
}
