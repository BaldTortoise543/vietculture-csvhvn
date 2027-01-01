"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  BookOpen,
  ClipboardCheck,
  Flame,
  GraduationCap,
  Layers,
  Shuffle,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { QuizEngine } from "@/components/quiz/quiz-engine";
import { useAppState } from "@/components/providers/app-provider";
import { CHAPTERS, getAllLessons } from "@/data/chapters";
import { ALL_QUESTIONS, getQuestionsForMode } from "@/data/questions";
import type { Question, QuizMode } from "@/types/course";

function QuizCenterContent() {
  const searchParams = useSearchParams();
  const { state } = useAppState();
  const allLessons = getAllLessons();

  const [mode, setMode] = useState<QuizMode>("chapter");
  const [selectedChapter, setSelectedChapter] = useState<string>("ch1");
  const [selectedLesson, setSelectedLesson] = useState<string>("ch1-l1");
  const [questionCount, setQuestionCount] = useState<number>(20);
  const [customCountInput, setCustomCountInput] = useState<string>("20");
  const [activeSession, setActiveSession] = useState<{
    questions: Question[];
    mode: QuizMode;
    title: string;
    chapterId?: string;
    lessonId?: string;
    durationMinutes: number;
  } | null>(null);

  const maxAvailable = React.useMemo(() => {
    if (mode === "lesson") {
      return ALL_QUESTIONS.filter(
        (q) => q.lessonId === selectedLesson && q.chapterId !== "exam"
      ).length;
    }
    if (mode === "chapter") {
      return ALL_QUESTIONS.filter((q) => q.chapterId === selectedChapter).length;
    }
    if (mode === "incorrect") {
      return state.incorrectQuestionIds.length;
    }
    if (mode === "exam") {
      return ALL_QUESTIONS.filter((q) => q.chapterId === "exam").length;
    }
    return ALL_QUESTIONS.length;
  }, [mode, selectedChapter, selectedLesson, state.incorrectQuestionIds.length]);

  const handleSelectCount = (num: number) => {
    const safe = Math.max(1, num);
    setQuestionCount(safe);
    setCustomCountInput(String(safe));
  };

  const startQuiz = (
    overrideMode?: QuizMode,
    overrideChapter?: string,
    overrideLesson?: string,
    overrideCount?: number
  ) => {
    const m = overrideMode ?? mode;
    const ch = overrideChapter ?? selectedChapter;
    const ls = overrideLesson ?? selectedLesson;
    const parsedInput = parseInt(customCountInput, 10);
    const desiredCount =
      overrideCount ??
      (Number.isFinite(parsedInput) && parsedInput > 0 ? parsedInput : questionCount);

    const qs = getQuestionsForMode({
      mode: m,
      chapterId: ch,
      lessonId: ls,
      incorrectIds: state.incorrectQuestionIds,
      limit: desiredCount,
    });

    if (qs.length === 0) return;

    let title = "Luyện tập trắc nghiệm";
    if (m === "lesson") {
      const lessonObj = allLessons.find((l) => l.id === ls);
      title = `Luyện tập bài: ${lessonObj?.title ?? ls}`;
    } else if (m === "chapter") {
      const chObj = CHAPTERS.find((c) => c.id === ch);
      title = `Luyện tập Chương ${chObj?.number ?? ""}: ${chObj?.title ?? ch}`;
    } else if (m === "random") {
      title = `Đề ngẫu nhiên (${qs.length} câu)`;
    } else if (m === "incorrect") {
      title = `Ôn lại câu đã trả lời sai (${qs.length} câu)`;
    } else if (m === "exam") {
      title = `Đề thi tổng hợp toàn học phần (${qs.length} câu)`;
    }

    setActiveSession({
      questions: qs,
      mode: m,
      title,
      chapterId: m === "chapter" || m === "lesson" ? ch : undefined,
      lessonId: m === "lesson" ? ls : undefined,
      durationMinutes: m === "exam" ? 45 : Math.max(10, Math.round(qs.length * 0.8)),
    });
  };

  useEffect(() => {
    const qMode = searchParams.get("mode") as QuizMode | null;
    const qChapter = searchParams.get("chapter");
    const qLesson = searchParams.get("lesson");
    if (qMode) {
      setMode(qMode);
      if (qChapter) setSelectedChapter(qChapter);
      if (qLesson) setSelectedLesson(qLesson);
      startQuiz(
        qMode,
        qChapter ?? undefined,
        qLesson ?? undefined,
        qMode === "exam" ? 50 : 15
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (activeSession) {
    return (
      <QuizEngine
        questions={activeSession.questions}
        mode={activeSession.mode}
        title={activeSession.title}
        chapterId={activeSession.chapterId}
        lessonId={activeSession.lessonId}
        durationMinutes={activeSession.durationMinutes}
        onExit={() => setActiveSession(null)}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Badge className="mb-2">Ngân hàng {ALL_QUESTIONS.length} câu hỏi chuẩn giáo trình</Badge>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Trung tâm Luyện tập &amp; Thi thử
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-slate-600">
          Hỗ trợ 5 dạng câu hỏi (1 đáp án, nhiều đáp án, Đúng/Sai, ghép đôi, sắp xếp) và 5 chế độ thi linh hoạt.
        </p>
      </div>

      {/* Mode Selection Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          {
            id: "lesson" as QuizMode,
            label: "Theo bài học",
            desc: "Ôn sát từng bài",
            icon: BookOpen,
          },
          {
            id: "chapter" as QuizMode,
            label: "Theo chương",
            desc: "Chương 1, 2 hoặc 3",
            icon: Layers,
          },
          {
            id: "random" as QuizMode,
            label: "Ngẫu nhiên",
            desc: "Trộn toàn ngân hàng",
            icon: Shuffle,
          },
          {
            id: "incorrect" as QuizMode,
            label: "Câu làm sai",
            desc: `${state.incorrectQuestionIds.length} câu cần ôn`,
            icon: Flame,
          },
          {
            id: "exam" as QuizMode,
            label: "Thi tổng hợp",
            desc: "Chuẩn đề thi cuối kỳ",
            icon: GraduationCap,
          },
        ].map((item) => {
          const Icon = item.icon;
          const active = mode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className={`text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                active
                  ? "border-violet-500 bg-violet-50/80 shadow-sm"
                  : "border-slate-200/80 bg-white hover:border-violet-200"
              }`}
            >
              <div
                className={`mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl ${
                  active
                    ? "bg-violet-600 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                <Icon className="h-4.5 w-4.5" />
              </div>
              <p className="text-sm font-semibold text-slate-900">{item.label}</p>
              <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
            </button>
          );
        })}
      </div>

      {/* Configuration Card */}
      <Card>
        <CardHeader>
          <CardTitle>Cấu hình bài kiểm tra</CardTitle>
          <CardDescription>
            Tùy chỉnh phạm vi và số lượng câu hỏi trước khi bắt đầu
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {(mode === "chapter" || mode === "lesson") && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Chọn chương
                </label>
                <select
                  value={selectedChapter}
                  onChange={(e) => {
                    const chId = e.target.value;
                    setSelectedChapter(chId);
                    const ch = CHAPTERS.find((c) => c.id === chId);
                    if (ch?.lessons[0]) setSelectedLesson(ch.lessons[0].id);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500"
                >
                  {CHAPTERS.map((c) => (
                    <option key={c.id} value={c.id}>
                      Chương {c.number}: {c.title}
                    </option>
                  ))}
                </select>
              </div>

              {mode === "lesson" && (
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Chọn bài học
                  </label>
                  <select
                    value={selectedLesson}
                    onChange={(e) => setSelectedLesson(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  >
                    {CHAPTERS.find((c) => c.id === selectedChapter)?.lessons.map(
                      (l) => (
                        <option key={l.id} value={l.id}>
                          Bài {l.order}: {l.title}
                        </option>
                      )
                    )}
                  </select>
                </div>
              )}
            </div>
          )}

          {(mode !== "incorrect" || state.incorrectQuestionIds.length > 0) && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="custom-question-count"
                  className="block text-xs font-semibold text-slate-600"
                >
                  Số lượng câu hỏi (tối đa {maxAvailable} câu khả dụng)
                </label>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {[10, 20, 30, 50]
                  .filter((num) => num <= maxAvailable)
                  .map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => handleSelectCount(num)}
                      className={`rounded-xl px-4 py-2 text-sm font-medium border cursor-pointer transition-all ${
                        questionCount === num
                          ? "border-violet-500 bg-violet-600 text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {num} câu
                    </button>
                  ))}
                {maxAvailable > 0 && (
                  <button
                    type="button"
                    onClick={() => handleSelectCount(maxAvailable)}
                    className={`rounded-xl px-4 py-2 text-sm font-medium border cursor-pointer transition-all ${
                      questionCount === maxAvailable
                        ? "border-violet-500 bg-violet-600 text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    Tất cả ({maxAvailable})
                  </button>
                )}
                <div className="flex items-center gap-2 ml-auto sm:ml-2">
                  <span className="text-xs text-slate-500">Hoặc nhập tùy ý:</span>
                  <input
                    id="custom-question-count"
                    type="number"
                    min={1}
                    max={Math.max(1, maxAvailable)}
                    value={customCountInput}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCustomCountInput(val);
                      const parsed = parseInt(val, 10);
                      if (Number.isFinite(parsed) && parsed > 0) {
                        setQuestionCount(Math.min(parsed, Math.max(1, maxAvailable)));
                      }
                    }}
                    className="w-24 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500"
                    placeholder="Số câu"
                  />
                </div>
              </div>
            </div>
          )}

          {mode === "incorrect" && state.incorrectQuestionIds.length === 0 ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
              Bạn chưa có câu hỏi nào trả lời sai. Hãy làm một bài luyện tập trước nhé!
            </div>
          ) : (
            <div className="pt-2">
              <Button size="lg" onClick={() => startQuiz()}>
                <ClipboardCheck className="h-4.5 w-4.5" />
                <span>Bắt đầu làm bài</span>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default function QuizPage() {
  return (
    <AppShell>
      <Suspense
        fallback={
          <div className="py-12 text-center text-sm text-slate-500">
            Đang tải trung tâm luyện đề...
          </div>
        }
      >
        <QuizCenterContent />
      </Suspense>
    </AppShell>
  );
}
