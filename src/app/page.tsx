"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Flame,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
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
import { Progress } from "@/components/ui/progress";
import { useAppState } from "@/components/providers/app-provider";
import { CHAPTERS, getAllLessons, getLessonById } from "@/data/chapters";

export default function DashboardPage() {
  const { state, user } = useAppState();
  const allLessons = useMemo(() => getAllLessons(), []);
  const totalLessons = allLessons.length;
  const completedCount = state.completedLessonIds.length;
  const overallProgress = Math.round((completedCount / totalLessons) * 100);

  const continueLesson = useMemo(() => {
    const visited = state.lastVisitedLessonId
      ? getLessonById(state.lastVisitedLessonId)
      : undefined;
    if (visited) return visited;
    return (
      allLessons.find((l) => !state.completedLessonIds.includes(l.id)) ??
      allLessons[0]
    );
  }, [state.lastVisitedLessonId, state.completedLessonIds, allLessons]);

  const averageScore = useMemo(() => {
    if (state.quizResults.length === 0) return 0;
    const sum = state.quizResults.reduce((acc, r) => acc + r.score, 0);
    return Math.round(sum / state.quizResults.length);
  }, [state.quizResults]);

  const [todayIso, setTodayIso] = useState<string | null>(null);

  useEffect(() => {
    setTodayIso(new Date().toISOString().slice(0, 10));
  }, []);

  const chartData = useMemo(() => {
    if (!todayIso) return [];
    const days: { date: string; label: string; questions: number; minutes: number }[] = [];
    const now = new Date(`${todayIso}T00:00:00`);
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const iso = d.toISOString().slice(0, 10);
      const found = state.dailyActivity.find((a) => a.date === iso);
      days.push({
        date: iso,
        label: `${d.getDate()}/${d.getMonth() + 1}`,
        questions: found?.questionsAnswered ?? 0,
        minutes: found?.minutesStudied ?? 0,
      });
    }
    return days;
  }, [state.dailyActivity, todayIso]);

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Welcome Banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-3xl border border-violet-200/70 bg-white p-6 sm:p-8 shadow-[0_2px_16px_rgba(109,40,217,0.06)]"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Học phần: Cơ sở Văn hóa Việt Nam (2 TC • 2026)</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                {user?.fullName
                  ? `Chào mừng trở lại, ${user.fullName}`
                  : "Chào mừng đến với VietCulture"}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Hệ thống học tập và ôn thi chuẩn hóa theo giáo trình ĐH Sư phạm
                Đà Nẵng. Theo dõi tiến độ từng chương, học qua sơ đồ tư duy,
                flashcard và ngân hàng câu hỏi đa dạng.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link href={`/chapters/${continueLesson.chapterId}?lesson=${continueLesson.id}`}>
                <Button size="lg" className="w-full sm:w-auto">
                  <span>Tiếp tục học</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/quiz">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  <ClipboardCheck className="h-4 w-4" />
                  <span>Làm bài thi thử</span>
                </Button>
              </Link>
            </div>
          </div>

          {/* Overall Progress */}
          <div className="mt-6 pt-6 border-t border-slate-100">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="font-medium text-slate-700">
                Tiến độ hoàn thành khóa học ({completedCount}/{totalLessons} bài học)
              </span>
              <span className="font-bold text-violet-700">{overallProgress}%</span>
            </div>
            <Progress value={overallProgress} />
          </div>
        </motion.div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-5 flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Bài học đã xong</p>
                <p className="text-xl font-bold text-slate-900">
                  {completedCount}/{totalLessons}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Điểm trung bình</p>
                <p className="text-xl font-bold text-slate-900">
                  {state.quizResults.length > 0 ? `${averageScore}%` : "—"}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Flashcard đã thuộc</p>
                <p className="text-xl font-bold text-slate-900">
                  {state.masteredFlashcardIds.length}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Flame className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Câu cần ôn lại</p>
                <p className="text-xl font-bold text-slate-900">
                  {state.incorrectQuestionIds.length}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chapter Completion Statistics */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Thống kê theo chương
            </h2>
            <Link
              href="/courses"
              className="text-sm font-medium text-violet-600 hover:text-violet-700"
            >
              Xem tất cả chương →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {CHAPTERS.map((ch) => {
              const chCompleted = ch.lessons.filter((l) =>
                state.completedLessonIds.includes(l.id)
              ).length;
              const pct = Math.round((chCompleted / ch.lessons.length) * 100);
              return (
                <Card
                  key={ch.id}
                  className="hover:border-violet-200 hover:shadow-md transition-all"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <Badge variant={ch.accentColor === "blue" ? "blue" : "default"}>
                        Chương {ch.number}
                      </Badge>
                      <span className="text-xs text-slate-500">{ch.refPages}</span>
                    </div>
                    <CardTitle className="mt-2 text-base">{ch.title}</CardTitle>
                    <CardDescription className="line-clamp-2">
                      {ch.subtitle}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="text-slate-600">
                          {chCompleted}/{ch.lessons.length} bài học
                        </span>
                        <span className="font-semibold text-slate-900">{pct}%</span>
                      </div>
                      <Progress value={pct} />
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/chapters/${ch.id}`} className="flex-1">
                        <Button variant="outline" size="sm" className="w-full">
                          Học chương
                        </Button>
                      </Link>
                      <Link href={`/quiz?mode=chapter&chapter=${ch.id}`}>
                        <Button variant="secondary" size="sm">
                          Luyện tập
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Bottom Grid: Daily Activity + Recent Quiz Results */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <TrendingUp className="h-4 w-4 text-violet-600" />
                    <span>Hoạt động học tập 7 ngày gần nhất</span>
                  </CardTitle>
                  <CardDescription>
                    Số câu hỏi đã luyện tập mỗi ngày
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#64748b" }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      fontSize: "12px",
                    }}
                  />
                  <Bar
                    dataKey="questions"
                    name="Số câu đã làm"
                    fill="#7c3aed"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Clock className="h-4 w-4 text-blue-600" />
                    <span>Kết quả bài thi gần đây</span>
                  </CardTitle>
                  <CardDescription>
                    Theo dõi điểm số và xem lại giải thích chi tiết
                  </CardDescription>
                </div>
                <Link
                  href="/analytics"
                  className="text-xs font-medium text-violet-600 hover:underline"
                >
                  Chi tiết
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              {state.quizResults.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <ClipboardCheck className="h-10 w-10 text-slate-300 mb-3" />
                  <p className="text-sm font-medium text-slate-700">
                    Chưa có bài kiểm tra nào
                  </p>
                  <p className="text-xs text-slate-500 mt-1 max-w-xs">
                    Hãy bắt đầu với một bài luyện tập theo chương hoặc đề thi ngẫu nhiên.
                  </p>
                  <Link href="/quiz" className="mt-4">
                    <Button size="sm">Bắt đầu ngay</Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {state.quizResults.slice(0, 4).map((res) => (
                    <Link
                      key={res.id}
                      href={`/results/${res.id}`}
                      className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 hover:bg-violet-50/50 hover:border-violet-200 transition-colors"
                    >
                      <div className="min-w-0 pr-3">
                        <p className="text-sm font-medium text-slate-900 truncate">
                          {res.title}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Đúng {res.correctCount}/{res.totalQuestions} câu •{" "}
                          {Math.floor(res.timeSpentSeconds / 60)}p{" "}
                          {res.timeSpentSeconds % 60}s
                        </p>
                      </div>
                      <Badge
                        variant={
                          res.score >= 80
                            ? "emerald"
                            : res.score >= 50
                            ? "blue"
                            : "rose"
                        }
                      >
                        {res.score}%
                      </Badge>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
