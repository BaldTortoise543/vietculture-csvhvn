export type Difficulty = "basic" | "understanding" | "application" | "analysis";

export type QuestionType =
  | "single_choice"
  | "multiple_select"
  | "true_false"
  | "matching"
  | "ordering";

export type QuizMode = "lesson" | "chapter" | "random" | "incorrect" | "exam";

export interface KeyConcept {
  term: string;
  definition: string;
  ref?: string;
}

export interface HistoricalEvent {
  period: string;
  title: string;
  description: string;
}

export interface MindMapNode {
  id: string;
  label: string;
  children?: MindMapNode[];
}

export interface Flashcard {
  id: string;
  chapterId: string;
  lessonId: string;
  front: string;
  back: string;
  ref: string;
}

export interface LessonSection {
  id: string;
  title: string;
  content: string[];
  highlights?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface Lesson {
  id: string;
  chapterId: string;
  order: number;
  title: string;
  subtitle: string;
  refPages: string;
  estimatedMinutes: number;
  objectives: string[];
  sections: LessonSection[];
  keyConcepts: KeyConcept[];
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  refPages: string;
  accentColor: "purple" | "blue" | "indigo";
  introduction: string;
  objectives: string[];
  lessons: Lesson[];
  keyConcepts: KeyConcept[];
  historicalEvents: HistoricalEvent[];
  mindMap: MindMapNode;
  flashcards: Flashcard[];
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface Question {
  id: string;
  chapterId: string;
  lessonId: string;
  type: QuestionType;
  difficulty: Difficulty;
  question: string;
  options?: string[];
  correctIndex?: number;
  correctIndices?: number[];
  correctBoolean?: boolean;
  matchingPairs?: MatchingPair[];
  orderingItems?: string[];
  explanation: string;
  sourceRef: string;
  published?: boolean;
}

export interface QuizAnswerRecord {
  questionId: string;
  isCorrect: boolean;
  isAnswered: boolean;
  selectedIndex?: number;
  selectedIndices?: number[];
  selectedBoolean?: boolean;
  matchingSelection?: Record<string, string>;
  orderingSelection?: string[];
}

export interface QuizResult {
  id: string;
  mode: QuizMode;
  title: string;
  chapterId?: string;
  lessonId?: string;
  score: number;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  timeSpentSeconds: number;
  createdAt: string;
  answers: QuizAnswerRecord[];
  questionIds: string[];
}

export interface DailyActivity {
  date: string; // YYYY-MM-DD
  lessonsCompleted: number;
  questionsAnswered: number;
  minutesStudied: number;
}

export interface UserLearningState {
  completedLessonIds: string[];
  masteredFlashcardIds: string[];
  incorrectQuestionIds: string[];
  quizResults: QuizResult[];
  dailyActivity: DailyActivity[];
  lastVisitedLessonId?: string;
}
