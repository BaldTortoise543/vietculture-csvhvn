"use client";

import React, { useMemo, useState } from "react";
import { BookMarked, PlayCircle, Search, Sparkles } from "lucide-react";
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
import {
  EXAM_TOPICS,
  getQuestionsForExamTopic,
  type ExamTopic,
} from "@/data/exam-topics";
import type { Question } from "@/types/course";

const CHAPTER_LABELS: Record<ExamTopic["chapterId"], string> = {
  ch1: "Chương 1",
  ch2: "Chương 2",
  ch3: "Chương 3",
};

export default function ExamTopicsPage() {
  const [chapterFilter, setChapterFilter] = useState<"all" | "ch1" | "ch2" | "ch3">("all");
  const [search, setSearch] = useState("");
  const [activeQuiz, setActiveQuiz] = useState<{
    title: string;
    chapterId?: string;
    questions: Question[];
  } | null>(null);

  const filteredTopics = useMemo(() => {
    return EXAM_TOPICS.filter((t) => {
      if (chapterFilter !== "all" && t.chapterId !== chapterFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          t.title.toLowerCase().includes(q) ||
          t.summary.toLowerCase().includes(q) ||
          String(t.number) === q.trim()
        );
      }
      return true;
    });
  }, [chapterFilter, search]);

  const startTopicQuiz = (topic: ExamTopic) => {
    const qs = getQuestionsForExamTopic(topic.number);
    if (qs.length === 0) return;
    setActiveQuiz({
      title: `Chủ điểm ${topic.number}: ${topic.title}`,
      chapterId: topic.chapterId,
      questions: qs,
    });
  };

  if (activeQuiz) {
    return (
      <AppShell>
        <QuizEngine
          questions={activeQuiz.questions}
          mode="chapter"
          title={activeQuiz.title}
          chapterId={activeQuiz.chapterId}
          durationMinutes={Math.max(8, activeQuiz.questions.length)}
          onExit={() => setActiveQuiz(null)}
        />
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Badge className="mb-2 inline-flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5" />
              Trang 79 giáo trình • ĐH Sư phạm Đà Nẵng (2026)
            </Badge>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              21 Chủ điểm ôn tập Cơ sở Văn hóa Việt Nam
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600 max-w-3xl">
              Tổng hợp đầy đủ 21 chủ điểm trọng tâm cuối sách kèm tóm tắt kiến thức và bộ câu hỏi
              trắc nghiệm sắp xếp theo độ khó tăng dần (Nhận biết → Thông hiểu → Vận dụng → Phân tích).
            </p>
          </div>
        </div>

        {/* Filter & Search */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "Tất cả (21)" },
                { id: "ch1", label: "Chương 1 (1–4)" },
                { id: "ch2", label: "Chương 2 (5–16)" },
                { id: "ch3", label: "Chương 3 (17–21)" },
              ] as const
            ).map((tab) => (
              <Button
                key={tab.id}
                size="sm"
                variant={chapterFilter === tab.id ? "default" : "outline"}
                onClick={() => setChapterFilter(tab.id)}
              >
                {tab.label}
              </Button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm chủ điểm hoặc từ khóa..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/30"
            />
          </div>
        </div>

        {/* Topics Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {filteredTopics.map((topic) => {
            const count = getQuestionsForExamTopic(topic.number).length;
            return (
              <Card key={topic.number} className="flex flex-col justify-between hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2">
                      <Badge variant="default">Chủ điểm {topic.number}</Badge>
                      <Badge variant="slate">{CHAPTER_LABELS[topic.chapterId]}</Badge>
                    </div>
                    <span className="text-xs text-slate-500">{topic.refPages}</span>
                  </div>
                  <CardTitle className="text-base leading-snug">{topic.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CardDescription className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                    {topic.summary}
                  </CardDescription>
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <BookMarked className="h-3.5 w-3.5 text-violet-600" />
                      {count} câu hỏi ôn tập (tăng dần)
                    </span>
                    <Button
                      size="sm"
                      onClick={() => startTopicQuiz(topic)}
                      disabled={count === 0}
                      className="gap-1.5"
                    >
                      <PlayCircle className="h-4 w-4" />
                      Luyện chủ điểm
                    </Button>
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
