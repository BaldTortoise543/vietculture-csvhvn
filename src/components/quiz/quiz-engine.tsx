"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Clock,
  Flag,
  HelpCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAppState } from "@/components/providers/app-provider";
import type {
  Question,
  QuizAnswerRecord,
  QuizMode,
  QuizResult,
} from "@/types/course";

interface PreparedQuestion {
  original: Question;
  shuffledOptions?: { label: string; origIndex: number }[];
  shuffledRightItems?: string[];
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const DIFFICULTY_LABEL: Record<Question["difficulty"], string> = {
  basic: "Nhận biết",
  understanding: "Thông hiểu",
  application: "Vận dụng",
  analysis: "Phân tích",
};

const TYPE_LABEL: Record<Question["type"], string> = {
  single_choice: "Trắc nghiệm 1 đáp án",
  multiple_select: "Chọn nhiều đáp án",
  true_false: "Đúng / Sai",
  matching: "Ghép đôi",
  ordering: "Sắp xếp thứ tự",
};

export function QuizEngine({
  questions,
  mode,
  title,
  chapterId,
  lessonId,
  durationMinutes,
  onExit,
}: {
  questions: Question[];
  mode: QuizMode;
  title: string;
  chapterId?: string;
  lessonId?: string;
  durationMinutes: number;
  onExit: () => void;
}) {
  const router = useRouter();
  const { recordQuizResult } = useAppState();

  // Prepare randomized option orders once on mount
  const prepared: PreparedQuestion[] = useMemo(() => {
    return questions.map((q) => {
      if (
        (q.type === "single_choice" || q.type === "multiple_select") &&
        q.options
      ) {
        const mapped = q.options.map((label, origIndex) => ({
          label,
          origIndex,
        }));
        return { original: q, shuffledOptions: shuffleArray(mapped) };
      }
      if (q.type === "matching" && q.matchingPairs) {
        return {
          original: q,
          shuffledRightItems: shuffleArray(q.matchingPairs.map((p) => p.right)),
        };
      }
      return { original: q };
    });
  }, [questions]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [singleAnswers, setSingleAnswers] = useState<Record<string, number>>({});
  const [multiAnswers, setMultiAnswers] = useState<Record<string, number[]>>({});
  const [boolAnswers, setBoolAnswers] = useState<Record<string, boolean>>({});
  const [matchAnswers, setMatchAnswers] = useState<
    Record<string, Record<string, string>>
  >({});
  const [orderAnswers, setOrderAnswers] = useState<Record<string, string[]>>(() => {
    const init: Record<string, string[]> = {};
    for (const q of questions) {
      if (q.type === "ordering" && q.orderingItems) {
        init[q.id] = shuffleArray(q.orderingItems);
      }
    }
    return init;
  });

  const totalSeconds = durationMinutes * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isQuestionAnswered = (q: Question): boolean => {
    if (q.type === "single_choice") return singleAnswers[q.id] !== undefined;
    if (q.type === "multiple_select")
      return (multiAnswers[q.id]?.length ?? 0) > 0;
    if (q.type === "true_false") return boolAnswers[q.id] !== undefined;
    if (q.type === "matching") {
      const pairs = q.matchingPairs ?? [];
      const sel = matchAnswers[q.id] ?? {};
      return pairs.length > 0 && pairs.every((p) => Boolean(sel[p.id]));
    }
    if (q.type === "ordering") return (orderAnswers[q.id]?.length ?? 0) > 0;
    return false;
  };

  const answeredCount = prepared.filter((p) =>
    isQuestionAnswered(p.original)
  ).length;

  const gradeAndFinish = () => {
    if (submitted) return;
    setSubmitted(true);

    const answers: QuizAnswerRecord[] = prepared.map(({ original: q }) => {
      const isAnswered = isQuestionAnswered(q);
      if (!isAnswered) {
        return { questionId: q.id, isAnswered: false, isCorrect: false };
      }

      if (q.type === "single_choice") {
        const chosen = singleAnswers[q.id];
        return {
          questionId: q.id,
          isAnswered: true,
          isCorrect: chosen === q.correctIndex,
          selectedIndex: chosen,
        };
      }

      if (q.type === "multiple_select") {
        const chosen = [...(multiAnswers[q.id] ?? [])].sort((a, b) => a - b);
        const target = [...(q.correctIndices ?? [])].sort((a, b) => a - b);
        const isCorrect =
          chosen.length === target.length &&
          chosen.every((v, i) => v === target[i]);
        return {
          questionId: q.id,
          isAnswered: true,
          isCorrect,
          selectedIndices: chosen,
        };
      }

      if (q.type === "true_false") {
        const chosen = boolAnswers[q.id];
        return {
          questionId: q.id,
          isAnswered: true,
          isCorrect: chosen === q.correctBoolean,
          selectedBoolean: chosen,
        };
      }

      if (q.type === "matching") {
        const sel = matchAnswers[q.id] ?? {};
        const pairs = q.matchingPairs ?? [];
        const isCorrect =
          pairs.length > 0 && pairs.every((p) => sel[p.id] === p.right);
        return {
          questionId: q.id,
          isAnswered: true,
          isCorrect,
          matchingSelection: sel,
        };
      }

      // ordering
      const sel = orderAnswers[q.id] ?? [];
      const target = q.orderingItems ?? [];
      const isCorrect =
        sel.length === target.length && sel.every((v, i) => v === target[i]);
      return {
        questionId: q.id,
        isAnswered: true,
        isCorrect,
        orderingSelection: sel,
      };
    });

    const correctCount = answers.filter((a) => a.isCorrect).length;
    const unansweredCount = answers.filter((a) => !a.isAnswered).length;
    const incorrectCount = answers.length - correctCount - unansweredCount;
    const score =
      answers.length > 0 ? Math.round((correctCount / answers.length) * 100) : 0;

    const resultId = `res-${Date.now()}`;
    const result: QuizResult = {
      id: resultId,
      mode,
      title,
      chapterId,
      lessonId,
      score,
      totalQuestions: answers.length,
      correctCount,
      incorrectCount,
      unansweredCount,
      timeSpentSeconds: Math.max(1, totalSeconds - secondsLeft),
      createdAt: new Date().toISOString(),
      answers,
      questionIds: prepared.map((p) => p.original.id),
    };

    recordQuizResult(result);
    router.push(`/results/${resultId}`);
  };

  useEffect(() => {
    if (submitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [submitted]);

  useEffect(() => {
    if (secondsLeft === 0 && !submitted) {
      gradeAndFinish();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, submitted]);

  const currentItem = prepared[currentIndex];
  const q = currentItem.original;

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const timeFormatted = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

  const moveOrderItem = (qId: string, idx: number, dir: -1 | 1) => {
    setOrderAnswers((prev) => {
      const list = [...(prev[qId] ?? [])];
      const targetIdx = idx + dir;
      if (targetIdx < 0 || targetIdx >= list.length) return prev;
      [list[idx], list[targetIdx]] = [list[targetIdx], list[idx]];
      return { ...prev, [qId]: list };
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onExit}>
            <ArrowLeft className="h-4 w-4" />
            <span>Thoát</span>
          </Button>
          <div>
            <p className="text-sm font-semibold text-slate-900">{title}</p>
            <p className="text-xs text-slate-500">
              Đã trả lời {answeredCount}/{prepared.length} câu
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-semibold ${
              secondsLeft <= 60
                ? "bg-rose-50 text-rose-700 border border-rose-200"
                : "bg-blue-50 text-blue-700 border border-blue-200/80"
            }`}
          >
            <Clock className="h-4 w-4" />
            <span>{timeFormatted}</span>
          </div>
          <Button onClick={() => setConfirmOpen(true)}>
            <Flag className="h-4 w-4" />
            <span>Nộp bài</span>
          </Button>
        </div>
      </div>

      <Progress
        value={Math.round(((currentIndex + 1) / prepared.length) * 100)}
      />

      {/* Main Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Question Card */}
        <div className="lg:col-span-8">
          <Card>
            <CardHeader className="border-b border-slate-100">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge>
                    Câu {currentIndex + 1}/{prepared.length}
                  </Badge>
                  <Badge variant="blue">{TYPE_LABEL[q.type]}</Badge>
                  <Badge variant="slate">{DIFFICULTY_LABEL[q.difficulty]}</Badge>
                </div>
                <span className="text-xs text-slate-400">{q.sourceRef}</span>
              </div>
              <CardTitle className="mt-3 text-lg leading-relaxed text-slate-900">
                {q.question}
              </CardTitle>
            </CardHeader>

            <CardContent className="p-6 space-y-4">
              {/* 1. Single Choice */}
              {q.type === "single_choice" && currentItem.shuffledOptions && (
                <div className="space-y-2.5">
                  {currentItem.shuffledOptions.map((opt, idx) => {
                    const selected = singleAnswers[q.id] === opt.origIndex;
                    const letter = String.fromCharCode(65 + idx);
                    return (
                      <button
                        key={opt.origIndex}
                        type="button"
                        onClick={() =>
                          setSingleAnswers((prev) => ({
                            ...prev,
                            [q.id]: opt.origIndex,
                          }))
                        }
                        className={`w-full text-left flex items-start gap-3 rounded-xl border p-4 transition-all cursor-pointer ${
                          selected
                            ? "border-violet-500 bg-violet-50/70 text-violet-950 shadow-sm"
                            : "border-slate-200 bg-white hover:border-violet-200 hover:bg-slate-50/60"
                        }`}
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                            selected
                              ? "bg-violet-600 text-white"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {letter}
                        </span>
                        <span className="text-sm leading-relaxed">
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* 2. Multiple Select */}
              {q.type === "multiple_select" && currentItem.shuffledOptions && (
                <div className="space-y-2.5">
                  <p className="text-xs text-slate-500">
                    Chọn tất cả đáp án đúng:
                  </p>
                  {currentItem.shuffledOptions.map((opt) => {
                    const current = multiAnswers[q.id] ?? [];
                    const checked = current.includes(opt.origIndex);
                    const toggle = () => {
                      setMultiAnswers((prev) => {
                        const list = prev[q.id] ?? [];
                        return {
                          ...prev,
                          [q.id]: list.includes(opt.origIndex)
                            ? list.filter((i) => i !== opt.origIndex)
                            : [...list, opt.origIndex],
                        };
                      });
                    };
                    return (
                      <button
                        key={opt.origIndex}
                        type="button"
                        onClick={toggle}
                        className={`w-full text-left flex items-start gap-3 rounded-xl border p-4 transition-all cursor-pointer ${
                          checked
                            ? "border-violet-500 bg-violet-50/70 text-violet-950"
                            : "border-slate-200 bg-white hover:border-violet-200"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border text-xs ${
                            checked
                              ? "border-violet-600 bg-violet-600 text-white"
                              : "border-slate-300 bg-white"
                          }`}
                        >
                          {checked ? "✓" : ""}
                        </span>
                        <span className="text-sm leading-relaxed">
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* 3. True / False */}
              {q.type === "true_false" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { val: true, label: "Đúng" },
                    { val: false, label: "Sai" },
                  ].map((item) => {
                    const selected = boolAnswers[q.id] === item.val;
                    return (
                      <button
                        key={String(item.val)}
                        type="button"
                        onClick={() =>
                          setBoolAnswers((prev) => ({
                            ...prev,
                            [q.id]: item.val,
                          }))
                        }
                        className={`rounded-xl border p-4 text-center font-semibold text-sm transition-all cursor-pointer ${
                          selected
                            ? "border-violet-500 bg-violet-50 text-violet-900"
                            : "border-slate-200 bg-white hover:border-violet-200"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* 4. Matching */}
              {q.type === "matching" &&
                q.matchingPairs &&
                currentItem.shuffledRightItems && (
                  <div className="space-y-3">
                    <p className="text-xs text-slate-500">
                      Chọn nội dung tương ứng ở cột bên phải cho mỗi mục bên trái:
                    </p>
                    {q.matchingPairs.map((pair) => {
                      const val = matchAnswers[q.id]?.[pair.id] ?? "";
                      return (
                        <div
                          key={pair.id}
                          className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center rounded-xl border border-slate-200 bg-slate-50/50 p-3"
                        >
                          <div className="sm:col-span-5 text-sm font-medium text-slate-900">
                            {pair.left}
                          </div>
                          <div className="sm:col-span-7">
                            <select
                              value={val}
                              onChange={(e) =>
                                setMatchAnswers((prev) => ({
                                  ...prev,
                                  [q.id]: {
                                    ...(prev[q.id] ?? {}),
                                    [pair.id]: e.target.value,
                                  },
                                }))
                              }
                              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500"
                            >
                              <option value="">-- Chọn đáp án ghép --</option>
                              {currentItem.shuffledRightItems!.map((r) => (
                                <option key={r} value={r}>
                                  {r}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

              {/* 5. Ordering */}
              {q.type === "ordering" && (
                <div className="space-y-2.5">
                  <p className="text-xs text-slate-500">
                    Sử dụng nút lên/xuống để sắp xếp đúng thứ tự từ trên xuống dưới:
                  </p>
                  {(orderAnswers[q.id] ?? []).map((item, idx, arr) => (
                    <div
                      key={item}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-xs font-bold text-violet-700">
                          {idx + 1}
                        </span>
                        <span className="text-sm text-slate-800">{item}</span>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          variant="outline"
                          size="icon"
                          disabled={idx === 0}
                          onClick={() => moveOrderItem(q.id, idx, -1)}
                          aria-label="Lên"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          disabled={idx === arr.length - 1}
                          onClick={() => moveOrderItem(q.id, idx, 1)}
                          aria-label="Xuống"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Prev / Next */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <Button
                  variant="outline"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Câu trước</span>
                </Button>
                {currentIndex < prepared.length - 1 ? (
                  <Button
                    onClick={() =>
                      setCurrentIndex((i) =>
                        Math.min(prepared.length - 1, i + 1)
                      )
                    }
                  >
                    <span>Câu tiếp theo</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button onClick={() => setConfirmOpen(true)}>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Hoàn thành &amp; Nộp bài</span>
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Question Navigation Grid */}
        <div className="lg:col-span-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-violet-600" />
                <span>Bảng điều hướng câu hỏi</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-5 gap-2 max-h-[360px] overflow-y-auto pr-1">
                {prepared.map((item, idx) => {
                  const answered = isQuestionAnswered(item.original);
                  const active = idx === currentIndex;
                  return (
                    <button
                      key={item.original.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-9 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? "bg-violet-600 text-white ring-2 ring-violet-300"
                          : answered
                          ? "bg-blue-50 text-blue-700 border border-blue-200"
                          : "bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-3 text-xs text-slate-500 pt-2 border-t border-slate-100">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded bg-violet-600" /> Đang chọn
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded bg-blue-100 border border-blue-300" />{" "}
                  Đã trả lời
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded bg-slate-100 border border-slate-300" />{" "}
                  Chưa làm
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Submit Confirmation Dialog */}
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogTitle>Xác nhận nộp bài?</DialogTitle>
        <DialogDescription>
          Bạn đã trả lời{" "}
          <strong className="text-slate-900">
            {answeredCount}/{prepared.length}
          </strong>{" "}
          câu hỏi.{" "}
          {answeredCount < prepared.length
            ? `Còn ${prepared.length - answeredCount} câu chưa trả lời.`
            : "Tất cả câu hỏi đã được trả lời."}
        </DialogDescription>
        <div className="mt-6 flex justify-end gap-2.5">
          <Button variant="outline" onClick={() => setConfirmOpen(false)}>
            Làm tiếp
          </Button>
          <Button
            onClick={() => {
              setConfirmOpen(false);
              gradeAndFinish();
            }}
          >
            Nộp bài ngay
          </Button>
        </div>
      </Dialog>
    </div>
  );
}
