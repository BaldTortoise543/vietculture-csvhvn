"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  GitBranch,
  Layers,
  Lightbulb,
  Target,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MindMap } from "@/components/learning/mind-map";
import { FlashcardDeck } from "@/components/learning/flashcard-deck";
import { CulturalIllustration } from "@/components/learning/cultural-illustration";
import { useAppState } from "@/components/providers/app-provider";
import { getChapterById } from "@/data/chapters";

function ChapterLearningContent() {
  const params = useParams<{ chapterId: string }>();
  const searchParams = useSearchParams();
  const chapter = getChapterById(params.chapterId);

  const { state, toggleLessonComplete, setLastVisitedLesson } = useAppState();
  const initialLessonId = searchParams.get("lesson");

  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    initialLessonId ?? chapter?.lessons[0]?.id ?? ""
  );

  useEffect(() => {
    if (initialLessonId) {
      setSelectedLessonId(initialLessonId);
    } else if (chapter?.lessons[0]?.id) {
      setSelectedLessonId(chapter.lessons[0].id);
    }
  }, [initialLessonId, chapter]);

  useEffect(() => {
    if (selectedLessonId) {
      setLastVisitedLesson(selectedLessonId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLessonId]);

  const activeLesson = useMemo(() => {
    if (!chapter) return undefined;
    return (
      chapter.lessons.find((l) => l.id === selectedLessonId) ?? chapter.lessons[0]
    );
  }, [chapter, selectedLessonId]);

  if (!chapter || !activeLesson) {
    return (
      <AppShell>
        <div className="py-16 text-center">
          <h1 className="text-xl font-bold text-slate-900">
            Không tìm thấy chương học
          </h1>
          <Link href="/courses" className="mt-4 inline-block">
            <Button variant="outline">Quay lại danh sách chương</Button>
          </Link>
        </div>
      </AppShell>
    );
  }

  const isLessonDone = state.completedLessonIds.includes(activeLesson.id);

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Top Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-violet-700"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Quay lại khóa học</span>
          </Link>

          <Link href={`/quiz?mode=chapter&chapter=${chapter.id}`}>
            <Button size="sm">
              <ClipboardCheck className="h-4 w-4" />
              <span>Bài tập trắc nghiệm Chương {chapter.number}</span>
            </Button>
          </Link>
        </div>

        {/* Chapter Intro & Objectives */}
        <Card className="bg-white">
          <CardHeader>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <Badge>Chương {chapter.number}</Badge>
              <span className="text-xs text-slate-500">{chapter.refPages}</span>
            </div>
            <CardTitle className="text-2xl">{chapter.title}</CardTitle>
            <CardDescription className="text-sm sm:text-base text-slate-600 leading-relaxed pt-1">
              {chapter.introduction}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-2xl bg-violet-50/60 border border-violet-100 p-4 sm:p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-violet-900 mb-2.5">
                <Target className="h-4 w-4 text-violet-600" />
                <span>Mục tiêu học tập của chương</span>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-slate-700">
                {chapter.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-violet-500 shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Visual Illustration */}
        <CulturalIllustration chapterId={chapter.id} />

        {/* Learning Tabs */}
        <Tabs defaultValue="lessons">
          <TabsList>
            <TabsTrigger value="lessons">
              <BookOpen className="h-4 w-4" />
              <span>Bài học chi tiết ({chapter.lessons.length})</span>
            </TabsTrigger>
            <TabsTrigger value="concepts">
              <Lightbulb className="h-4 w-4" />
              <span>Khái niệm trọng tâm</span>
            </TabsTrigger>
            <TabsTrigger value="timeline">
              <Calendar className="h-4 w-4" />
              <span>Dòng thời gian</span>
            </TabsTrigger>
            <TabsTrigger value="mindmap">
              <GitBranch className="h-4 w-4" />
              <span>Sơ đồ tư duy</span>
            </TabsTrigger>
            <TabsTrigger value="flashcards">
              <Layers className="h-4 w-4" />
              <span>Flashcards ({chapter.flashcards.length})</span>
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: DETAILED LESSONS */}
          <TabsContent value="lessons">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Lesson Sidebar */}
              <div className="lg:col-span-4 space-y-2.5">
                {chapter.lessons.map((lesson) => {
                  const active = lesson.id === activeLesson.id;
                  const done = state.completedLessonIds.includes(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => setSelectedLessonId(lesson.id)}
                      className={`w-full text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                        active
                          ? "border-violet-400 bg-violet-50/70 shadow-sm"
                          : "border-slate-200/80 bg-white hover:border-violet-200"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-semibold text-violet-700">
                          Bài {chapter.number}.{lesson.order}
                        </span>
                        {done && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                        )}
                      </div>
                      <p className="mt-1 text-sm font-semibold text-slate-900">
                        {lesson.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {lesson.refPages} • {lesson.estimatedMinutes} phút
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Active Lesson Content */}
              <div className="lg:col-span-8">
                <Card>
                  <CardHeader className="border-b border-slate-100">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <Badge variant="blue" className="mb-2">
                          {activeLesson.refPages}
                        </Badge>
                        <CardTitle className="text-xl">
                          Bài {chapter.number}.{activeLesson.order}:{" "}
                          {activeLesson.title}
                        </CardTitle>
                        <CardDescription className="mt-1">
                          {activeLesson.subtitle}
                        </CardDescription>
                      </div>
                      <Button
                        variant={isLessonDone ? "secondary" : "default"}
                        size="sm"
                        onClick={() => toggleLessonComplete(activeLesson.id)}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        <span>
                          {isLessonDone ? "Đã hoàn thành" : "Đánh dấu hoàn thành"}
                        </span>
                      </Button>
                    </div>
                  </CardHeader>

                  <CardContent className="p-6 space-y-6">
                    {/* Lesson Objectives */}
                    <div className="rounded-xl bg-slate-50 p-4 border border-slate-200/70">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                        Mục tiêu bài học
                      </p>
                      <ul className="space-y-1.5 text-sm text-slate-700">
                        {activeLesson.objectives.map((o, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-violet-600 font-bold">•</span>
                            <span>{o}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Sections */}
                    <div className="space-y-6">
                      {activeLesson.sections.map((sec) => (
                        <div key={sec.id} className="space-y-3">
                          <h3 className="text-base font-bold text-slate-900">
                            {sec.title}
                          </h3>
                          <div className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                            {sec.content.map((p, idx) => (
                              <p key={idx}>{p}</p>
                            ))}
                          </div>

                          {sec.highlights && sec.highlights.length > 0 && (
                            <div className="rounded-xl border-l-4 border-violet-500 bg-violet-50/50 p-4 space-y-2">
                              {sec.highlights.map((h, idx) => (
                                <p key={idx} className="text-sm text-slate-800">
                                  {h}
                                </p>
                              ))}
                            </div>
                          )}

                          {sec.table && (
                            <div className="overflow-x-auto rounded-xl border border-slate-200">
                              <table className="w-full text-left text-xs sm:text-sm">
                                <thead className="bg-slate-50 text-slate-700">
                                  <tr>
                                    {sec.table.headers.map((th) => (
                                      <th
                                        key={th}
                                        className="px-3.5 py-2.5 font-semibold border-b border-slate-200"
                                      >
                                        {th}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                  {sec.table.rows.map((row, rIdx) => (
                                    <tr key={rIdx} className="bg-white">
                                      {row.map((cell, cIdx) => (
                                        <td
                                          key={cIdx}
                                          className={`px-3.5 py-2.5 ${
                                            cIdx === 0
                                              ? "font-medium text-slate-900"
                                              : "text-slate-600"
                                          }`}
                                        >
                                          {cell}
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Lesson Key Concepts */}
                    {activeLesson.keyConcepts.length > 0 && (
                      <div className="pt-4 border-t border-slate-100">
                        <p className="text-sm font-semibold text-slate-900 mb-3">
                          Thuật ngữ cần nhớ trong bài
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {activeLesson.keyConcepts.map((kc) => (
                            <div
                              key={kc.term}
                              className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-sm font-semibold text-violet-800">
                                  {kc.term}
                                </span>
                                {kc.ref && (
                                  <span className="text-[11px] text-slate-400">
                                    {kc.ref}
                                  </span>
                                )}
                              </div>
                              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                                {kc.definition}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Practice CTA */}
                    <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-slate-500">
                        Hoàn thành đọc bài? Hãy kiểm tra kiến thức ngay.
                      </span>
                      <Link
                        href={`/quiz?mode=lesson&chapter=${chapter.id}&lesson=${activeLesson.id}`}
                      >
                        <Button size="sm">
                          <ClipboardCheck className="h-4 w-4" />
                          <span>Luyện tập bài này</span>
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* TAB 2: KEY CONCEPTS */}
          <TabsContent value="concepts">
            <Card>
              <CardHeader>
                <CardTitle>Hệ thống khái niệm &amp; định nghĩa trọng tâm</CardTitle>
                <CardDescription>
                  Tổng hợp thuật ngữ cốt lõi trong Chương {chapter.number}
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {chapter.keyConcepts.map((item) => (
                  <div
                    key={item.term}
                    className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h4 className="font-semibold text-violet-800 text-sm">
                        {item.term}
                      </h4>
                      {item.ref && <Badge variant="slate">{item.ref}</Badge>}
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {item.definition}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 3: TIMELINE */}
          <TabsContent value="timeline">
            <Card>
              <CardHeader>
                <CardTitle>Các mốc lịch sử &amp; sự kiện quan trọng</CardTitle>
                <CardDescription>
                  Diễn trình và dấu mốc tiêu biểu được trình bày trong giáo trình
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative pl-6 border-l-2 border-violet-200 space-y-6">
                  {chapter.historicalEvents.map((ev, i) => (
                    <div key={i} className="relative">
                      <span className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-violet-600 shadow-sm" />
                      <Badge variant="blue" className="mb-1">
                        {ev.period}
                      </Badge>
                      <h4 className="text-base font-semibold text-slate-900">
                        {ev.title}
                      </h4>
                      <p className="text-sm text-slate-600 mt-1">
                        {ev.description}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 4: MIND MAP */}
          <TabsContent value="mindmap">
            <Card>
              <CardHeader>
                <CardTitle>Sơ đồ tư duy Chương {chapter.number}</CardTitle>
                <CardDescription>
                  Hệ thống hóa kiến thức theo cấu trúc cây logic
                </CardDescription>
              </CardHeader>
              <CardContent>
                <MindMap root={chapter.mindMap} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 5: FLASHCARDS */}
          <TabsContent value="flashcards">
            <Card>
              <CardHeader>
                <CardTitle>Bộ thẻ ghi nhớ (Flashcards)</CardTitle>
                <CardDescription>
                  Ôn tập nhanh các câu hỏi trọng tâm trước khi làm bài thi
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FlashcardDeck cards={chapter.flashcards} />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
}

export default function ChapterLearningPage() {
  return (
    <Suspense
      fallback={
        <AppShell>
          <div className="py-12 text-center text-sm text-slate-500">
            Đang tải nội dung chương...
          </div>
        </AppShell>
      }
    >
      <ChapterLearningContent />
    </Suspense>
  );
}
