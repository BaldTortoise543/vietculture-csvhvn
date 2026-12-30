"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Layers,
  PlayCircle,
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
import { Progress } from "@/components/ui/progress";
import { useAppState } from "@/components/providers/app-provider";
import { CHAPTERS } from "@/data/chapters";

export default function CoursesPage() {
  const { state } = useAppState();

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <Badge className="mb-2">Giáo trình ĐH Sư phạm Đà Nẵng (2026)</Badge>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Cấu trúc khóa học: Cơ sở Văn hóa Việt Nam
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 max-w-3xl">
            Khóa học được tổ chức thành 3 chương bám sát toàn bộ 101 trang giáo
            trình, tích hợp bài giảng chi tiết, sơ đồ tư duy, flashcard và bài
            tập thực hành.
          </p>
        </div>

        <div className="space-y-6">
          {CHAPTERS.map((chapter, idx) => {
            const completedCount = chapter.lessons.filter((l) =>
              state.completedLessonIds.includes(l.id)
            ).length;
            const progress = Math.round(
              (completedCount / chapter.lessons.length) * 100
            );
            const totalMinutes = chapter.lessons.reduce(
              (acc, l) => acc + l.estimatedMinutes,
              0
            );

            return (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.08 }}
              >
                <Card className="overflow-hidden">
                  <CardHeader className="border-b border-slate-100 bg-gradient-to-r from-violet-50/50 via-white to-blue-50/40">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge
                            variant={
                              chapter.accentColor === "blue" ? "blue" : "default"
                            }
                          >
                            Chương {chapter.number}
                          </Badge>
                          <span className="text-xs text-slate-500">
                            {chapter.refPages}
                          </span>
                          <span className="text-xs text-slate-400">•</span>
                          <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                            <Clock className="h-3.5 w-3.5" />
                            ~{totalMinutes} phút đọc
                          </span>
                          <span className="text-xs text-slate-400">•</span>
                          <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                            <Layers className="h-3.5 w-3.5" />
                            {chapter.flashcards.length} flashcards
                          </span>
                        </div>
                        <CardTitle className="text-xl">{chapter.title}</CardTitle>
                        <CardDescription className="text-sm text-slate-600 max-w-2xl">
                          {chapter.description}
                        </CardDescription>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <Link href={`/chapters/${chapter.id}`}>
                          <Button>
                            <BookOpen className="h-4 w-4" />
                            <span>Vào học chương {chapter.number}</span>
                          </Button>
                        </Link>
                        <Link
                          href={`/quiz?mode=chapter&chapter=${chapter.id}`}
                        >
                          <Button variant="secondary">
                            <PlayCircle className="h-4 w-4" />
                            <span>Trắc nghiệm chương</span>
                          </Button>
                        </Link>
                      </div>
                    </div>

                    <div className="mt-4">
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="font-medium text-slate-600">
                          Hoàn thành {completedCount}/{chapter.lessons.length} bài học
                        </span>
                        <span className="font-semibold text-violet-700">
                          {progress}%
                        </span>
                      </div>
                      <Progress value={progress} />
                    </div>
                  </CardHeader>

                  <CardContent className="p-4 sm:p-6">
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                      {chapter.lessons.map((lesson) => {
                        const done = state.completedLessonIds.includes(
                          lesson.id
                        );
                        return (
                          <Link
                            key={lesson.id}
                            href={`/chapters/${chapter.id}?lesson=${lesson.id}`}
                            className="group flex items-start justify-between gap-3 rounded-xl border border-slate-200/80 bg-white p-4 hover:border-violet-300 hover:bg-violet-50/30 transition-all"
                          >
                            <div className="flex items-start gap-3">
                              <div
                                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${
                                  done
                                    ? "bg-emerald-100 text-emerald-700"
                                    : "bg-slate-100 text-slate-600 group-hover:bg-violet-100 group-hover:text-violet-700"
                                }`}
                              >
                                {done ? (
                                  <CheckCircle2 className="h-4 w-4" />
                                ) : (
                                  lesson.order
                                )}
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-slate-900 group-hover:text-violet-700">
                                  {lesson.title}
                                </p>
                                <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                                  {lesson.subtitle}
                                </p>
                                <span className="mt-1.5 inline-block text-[11px] text-slate-400">
                                  {lesson.refPages} • {lesson.estimatedMinutes}{" "}
                                  phút
                                </span>
                              </div>
                            </div>
                            <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-violet-600 shrink-0 mt-1" />
                          </Link>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
