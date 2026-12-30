"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  HelpCircle,
  RotateCcw,
  XCircle,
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
import { useAppState } from "@/components/providers/app-provider";
import { getQuestionById } from "@/data/questions";

export default function ResultDetailPage() {
  const params = useParams<{ resultId: string }>();
  const { state } = useAppState();
  const [filter, setFilter] = useState<"all" | "incorrect">("all");

  const result = useMemo(
    () => state.quizResults.find((r) => r.id === params.resultId),
    [state.quizResults, params.resultId]
  );

  if (!result) {
    return (
      <AppShell>
        <div className="py-16 text-center space-y-4">
          <h1 className="text-xl font-bold text-slate-900">
            Không tìm thấy kết quả bài làm
          </h1>
          <Link href="/quiz">
            <Button variant="outline">Quay lại trang luyện tập</Button>
          </Link>
        </div>
      </AppShell>
    );
  }

  const displayedAnswers =
    filter === "incorrect"
      ? result.answers.filter((a) => !a.isCorrect)
      : result.answers;

  const mins = Math.floor(result.timeSpentSeconds / 60);
  const secs = result.timeSpentSeconds % 60;

  const retakeHref = `/quiz?mode=${result.mode}${
    result.chapterId ? `&chapter=${result.chapterId}` : ""
  }${result.lessonId ? `&lesson=${result.lessonId}` : ""}`;

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/analytics"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-violet-700"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Xem lịch sử &amp; phân tích</span>
          </Link>
          <Link href={retakeHref}>
            <Button>
              <RotateCcw className="h-4 w-4" />
              <span>Làm lại bài này</span>
            </Button>
          </Link>
        </div>

        {/* Summary Card */}
        <Card className="bg-white">
          <CardHeader>
            <Badge
              variant={
                result.score >= 80
                  ? "emerald"
                  : result.score >= 50
                  ? "blue"
                  : "rose"
              }
              className="w-fit mb-2"
            >
              {result.score >= 80
                ? "Xuất sắc"
                : result.score >= 50
                ? "Đạt yêu cầu"
                : "Cần ôn tập thêm"}
            </Badge>
            <CardTitle className="text-2xl">{result.title}</CardTitle>
            <CardDescription>
              Hoàn thành lúc{" "}
              {new Date(result.createdAt).toLocaleString("vi-VN")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div className="rounded-2xl bg-violet-50 border border-violet-100 p-4 text-center">
                <p className="text-xs font-medium text-violet-700">Tổng điểm</p>
                <p className="mt-1 text-2xl font-bold text-violet-900">
                  {result.score}%
                </p>
              </div>
              <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-4 text-center">
                <p className="text-xs font-medium text-emerald-700">Câu đúng</p>
                <p className="mt-1 text-2xl font-bold text-emerald-800">
                  {result.correctCount}
                </p>
              </div>
              <div className="rounded-2xl bg-rose-50 border border-rose-100 p-4 text-center">
                <p className="text-xs font-medium text-rose-700">Câu sai</p>
                <p className="mt-1 text-2xl font-bold text-rose-800">
                  {result.incorrectCount}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-center">
                <p className="text-xs font-medium text-slate-600">Bỏ trống</p>
                <p className="mt-1 text-2xl font-bold text-slate-800">
                  {result.unansweredCount}
                </p>
              </div>
              <div className="rounded-2xl bg-blue-50 border border-blue-100 p-4 text-center col-span-2 sm:col-span-1">
                <p className="text-xs font-medium text-blue-700">Thời gian</p>
                <p className="mt-1 text-xl font-bold text-blue-900 inline-flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {mins}p {secs}s
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-slate-900">
            Chi tiết đáp án và giải thích
          </h2>
          <div className="flex gap-2">
            <Button
              variant={filter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("all")}
            >
              Tất cả ({result.answers.length})
            </Button>
            <Button
              variant={filter === "incorrect" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("incorrect")}
            >
              Chưa đúng ({result.incorrectCount + result.unansweredCount})
            </Button>
          </div>
        </div>

        {/* Question Review List */}
        <div className="space-y-4">
          {displayedAnswers.map((ans, idx) => {
            const q = getQuestionById(ans.questionId);
            if (!q) return null;

            return (
              <Card key={ans.questionId}>
                <CardContent className="p-5 sm:p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {ans.isCorrect ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                      ) : ans.isAnswered ? (
                        <XCircle className="h-5 w-5 text-rose-600" />
                      ) : (
                        <HelpCircle className="h-5 w-5 text-slate-400" />
                      )}
                      <span className="text-sm font-semibold text-slate-900">
                        Câu {idx + 1}
                      </span>
                      <Badge
                        variant={
                          ans.isCorrect
                            ? "emerald"
                            : ans.isAnswered
                            ? "rose"
                            : "slate"
                        }
                      >
                        {ans.isCorrect
                          ? "Chính xác"
                          : ans.isAnswered
                          ? "Chưa đúng"
                          : "Chưa trả lời"}
                      </Badge>
                    </div>
                    <span className="text-xs text-slate-400">{q.sourceRef}</span>
                  </div>

                  <p className="text-sm sm:text-base font-medium text-slate-900">
                    {q.question}
                  </p>

                  {/* Show Correct Answer */}
                  <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/70 p-3.5 text-sm text-emerald-950">
                    <span className="font-semibold">Đáp án đúng: </span>
                    {q.type === "single_choice" &&
                      q.options &&
                      q.correctIndex !== undefined &&
                      q.options[q.correctIndex]}
                    {q.type === "multiple_select" &&
                      q.options &&
                      q.correctIndices &&
                      q.correctIndices.map((i) => q.options![i]).join(" • ")}
                    {q.type === "true_false" &&
                      (q.correctBoolean ? "Đúng" : "Sai")}
                    {q.type === "matching" &&
                      q.matchingPairs &&
                      q.matchingPairs
                        .map((p) => `${p.left} → ${p.right}`)
                        .join(" | ")}
                    {q.type === "ordering" &&
                      q.orderingItems &&
                      q.orderingItems.join(" → ")}
                  </div>

                  {/* Explanation */}
                  <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3.5 text-sm text-slate-700">
                    <span className="font-semibold text-slate-900">
                      Giải thích:{" "}
                    </span>
                    {q.explanation}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
