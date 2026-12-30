"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { QuizResult, UserLearningState } from "@/types/course";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const STORAGE_KEY = "vietculture_learning_state_v1";

function getTodayISO() {
  return new Date().toISOString().slice(0, 10);
}

function getDefaultState(): UserLearningState {
  return {
    completedLessonIds: [],
    masteredFlashcardIds: [],
    incorrectQuestionIds: [],
    quizResults: [],
    dailyActivity: [],
    lastVisitedLessonId: "ch1-l1",
  };
}

export interface AuthUserSummary {
  id: string;
  email?: string;
  fullName?: string;
}

interface AppContextValue {
  state: UserLearningState;
  hydrated: boolean;
  user: AuthUserSummary | null;
  setUser: (user: AuthUserSummary | null) => void;
  toggleLessonComplete: (lessonId: string) => void;
  setLastVisitedLesson: (lessonId: string) => void;
  toggleFlashcardMastered: (flashcardId: string) => void;
  recordQuizResult: (result: QuizResult) => void;
  resetAllProgress: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<UserLearningState>(getDefaultState);
  const [hydrated, setHydrated] = useState(false);
  const [user, setUser] = useState<AuthUserSummary | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<UserLearningState>;
        setState({
          ...getDefaultState(),
          ...parsed,
        });
      }
    } catch {
      // Ignore invalid localStorage payload
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        setUser({
          id: data.user.id,
          email: data.user.email,
          fullName:
            (data.user.user_metadata?.full_name as string | undefined) ??
            data.user.email,
        });
      }
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, hydrated]);

  const toggleLessonComplete = (lessonId: string) => {
    setState((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      const completedLessonIds = exists
        ? prev.completedLessonIds.filter((id) => id !== lessonId)
        : [...prev.completedLessonIds, lessonId];

      const today = getTodayISO();
      const existingDay = prev.dailyActivity.find((d) => d.date === today);
      const delta = exists ? -1 : 1;
      const dailyActivity = existingDay
        ? prev.dailyActivity.map((d) =>
            d.date === today
              ? {
                  ...d,
                  lessonsCompleted: Math.max(0, d.lessonsCompleted + delta),
                  minutesStudied: d.minutesStudied + (exists ? 0 : 12),
                }
              : d
          )
        : [
            ...prev.dailyActivity,
            {
              date: today,
              lessonsCompleted: exists ? 0 : 1,
              questionsAnswered: 0,
              minutesStudied: exists ? 0 : 12,
            },
          ];

      return {
        ...prev,
        completedLessonIds,
        dailyActivity,
      };
    });
  };

  const setLastVisitedLesson = (lessonId: string) => {
    setState((prev) => ({
      ...prev,
      lastVisitedLessonId: lessonId,
    }));
  };

  const toggleFlashcardMastered = (flashcardId: string) => {
    setState((prev) => {
      const exists = prev.masteredFlashcardIds.includes(flashcardId);
      return {
        ...prev,
        masteredFlashcardIds: exists
          ? prev.masteredFlashcardIds.filter((id) => id !== flashcardId)
          : [...prev.masteredFlashcardIds, flashcardId],
      };
    });
  };

  const recordQuizResult = (result: QuizResult) => {
    setState((prev) => {
      const wrongSet = new Set(prev.incorrectQuestionIds);
      for (const ans of result.answers) {
        if (ans.isAnswered) {
          if (ans.isCorrect) {
            wrongSet.delete(ans.questionId);
          } else {
            wrongSet.add(ans.questionId);
          }
        }
      }

      const today = getTodayISO();
      const answeredCount = result.answers.filter((a) => a.isAnswered).length;
      const minutes = Math.max(1, Math.round(result.timeSpentSeconds / 60));
      const existingDay = prev.dailyActivity.find((d) => d.date === today);
      const dailyActivity = existingDay
        ? prev.dailyActivity.map((d) =>
            d.date === today
              ? {
                  ...d,
                  questionsAnswered: d.questionsAnswered + answeredCount,
                  minutesStudied: d.minutesStudied + minutes,
                }
              : d
          )
        : [
            ...prev.dailyActivity,
            {
              date: today,
              lessonsCompleted: 0,
              questionsAnswered: answeredCount,
              minutesStudied: minutes,
            },
          ];

      return {
        ...prev,
        incorrectQuestionIds: Array.from(wrongSet),
        quizResults: [result, ...prev.quizResults].slice(0, 50),
        dailyActivity,
      };
    });
  };

  const resetAllProgress = () => {
    const fresh = getDefaultState();
    setState(fresh);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // ignore
    }
  };

  return (
    <AppContext.Provider
      value={{
        state,
        hydrated,
        user,
        setUser,
        toggleLessonComplete,
        setLastVisitedLesson,
        toggleFlashcardMastered,
        recordQuizResult,
        resetAllProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppState must be used within AppProvider");
  }
  return ctx;
}
