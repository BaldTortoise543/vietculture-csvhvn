"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Award,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  TrendingUp,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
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
import { CHAPTERS } from "@/data/chapters";
import { getQuestionById } from "@/data/questions";

export default function AnalyticsPage() {
  const { state } = useAppState();

  const stats = useMemo(() => {
    let totalAnswered = 0;
    let totalCorrect = 0;

    const chapterStats: Record<
      string,
      { answered: number; correct: number; title: string }
    > = {
      ch1: { answered: 0, correct: 0, title: "Chương 1" },
      ch2: { answered: 0, correct: 0, title: "Chương 2" },
      ch3: { answered: 0, correct: 0, title: "Chương 3" },
    };

    for (const res of state.quizResults) {
      for (const ans of res.answers) {
        if (!ans.isAnswered) continue;
        totalAnswered++;
        if (ans.isCorrect) totalCorrect++;
        const q = getQuestionById(ans.questionId);
        const chKey = q?.lessonId?.slice(0, 3);
        if (chKey && chapterStats[chKey]) {
          chapterStats[chKey].answered++;
          if (ans.isCorrect) chapterStats[chKey].correct++;
        }
      }
    }

    const accuracy =
      totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

    const byChapter = Object.entries(chapterStats).map(([id, data]) => ({
      id,
      name: data.title,
      accuracy:
        data.answered > 0
          ? Math.round((data.correct / data.answered) * 100)
          : 0,
      answered: data.answered,
    }));

    const weakAreas = byChapter
      .filter((c) => c.answered > 0 && c.accuracy < 75)
      .sort((a, b) => a.accuracy - b.accuracy);

    const progressSeries = [...state.quizResults]
      .reverse()
      .slice(-10)
      .map((r, i) => ({
        attempt: `Lần ${i + 1}`,
        score: r.score,
      }));

    return {
      totalAnswered,
      totalCorrect,
      accuracy,
      byChapter,
      weakAreas,
      progressSeries,
    };
  }, [state.quizResults]);

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <Badge className="mb-2">Phân tích dữ liệu học tập</Badge>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Hiệu suất &amp; Tiến trình học tập
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600">
            Theo dõi độ chính xác theo từng chương, nhận diện mảng kiến thức yếu và xem lại lịch sử làm bài.
          </p>
        </div>

        {/* Overview KPIs */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="p-5 flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Tỉ lệ chính xác tổng thể</p>
                <p className="text-2xl font-bold text-slate-900">
                  {stats.accuracy}%
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Tổng câu đã trả lời</p>
                <p className="text-2xl font-bold text-slate-900">
                  {stats.totalAnswered}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <ClipboardCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Số bài đã hoàn thành</p>
                <p className="text-2xl font-bold text-slate-900">
                  {state.quizResults.length}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-violet-600" />
                <span>Độ chính xác theo Chương (%)</span>
              </CardTitle>
              <CardDescription>
                So sánh hiệu suất làm bài giữa 3 chương
              </CardDescription>
            </CardHeader>
            <CardContent className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.byChapter}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#64748b" }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: "#64748b" }} />
                  <Tooltip />
                  <Bar
                    dataKey="accuracy"
                    name="Chính xác (%)"
                    fill="#6d28d9"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-blue-600" />
                <span>Tiến bộ điểm số qua các lần thi</span>
              </CardTitle>
              <CardDescription>10 bài kiểm tra gần nhất</CardDescription>
            </CardHeader>
            <CardContent className="h-64">
              {stats.progressSeries.length === 0 ? (
                <div className="flex h-full items-center justify-center text-sm text-slate-400">
                  Chưa có dữ liệu bài thi
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={stats.progressSeries}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="attempt" tick={{ fontSize: 12, fill: "#64748b" }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: "#64748b" }} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="score"
                      name="Điểm (%)"
                      stroke="#2563eb"
                      fill="#dbeafe"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Weak Knowledge Areas */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              <span>Vùng kiến thức cần củng cố</span>
            </CardTitle>
            <CardDescription>
              Đề xuất ôn tập dựa trên các chương có tỉ lệ chính xác dưới 75% hoặc câu làm sai
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {stats.weakAreas.length === 0 &&
            state.incorrectQuestionIds.length === 0 ? (
              <p className="text-sm text-slate-600">
                Hiện chưa ghi nhận vùng kiến thức yếu. Hãy tiếp tục duy trì phong độ!
              </p>
            ) : (
              <div className="space-y-3">
                {stats.weakAreas.map((w) => {
                  const ch = CHAPTERS.find((c) => c.id === w.id);
                  return (
                    <div
                      key={w.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/50 p-4"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {w.name}: {ch?.title}
                        </p>
                        <p className="text-xs text-slate-600 mt-0.5">
                          Độ chính xác hiện tại: {w.accuracy}% ({w.answered} câu đã làm)
                        </p>
                      </div>
                      <Link href={`/quiz?mode=chapter&chapter=${w.id}`}>
                        <Button size="sm" variant="secondary">
                          Ôn lại chương này
                        </Button>
                      </Link>
                    </div>
                  );
                })}

                {state.incorrectQuestionIds.length > 0 && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50/50 p-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Ngân hàng câu trả lời sai ({state.incorrectQuestionIds.length} câu)
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Làm lại các câu từng sai để xóa khỏi danh sách cần ôn.
                      </p>
                    </div>
                    <Link href="/quiz?mode=incorrect">
                      <Button size="sm">Luyện lại câu sai</Button>
                    </Link>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Learning History */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Lịch sử làm bài</CardTitle>
          </CardHeader>
          <CardContent>
            {state.quizResults.length === 0 ? (
              <p className="text-sm text-slate-500">Chưa có lịch sử làm bài.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {state.quizResults.map((r) => (
                  <div
                    key={r.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {r.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {new Date(r.createdAt).toLocaleString("vi-VN")} • Đúng{" "}
                        {r.correctCount}/{r.totalQuestions} câu
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge
                        variant={
                          r.score >= 80
                            ? "emerald"
                            : r.score >= 50
                            ? "blue"
                            : "rose"
                        }
                      >
                        {r.score}%
                      </Badge>
                      <Link href={`/results/${r.id}`}>
                        <Button variant="outline" size="sm">
                          Xem lại
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
