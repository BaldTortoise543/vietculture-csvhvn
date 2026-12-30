"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
} from "lucide-react";
import type { Flashcard } from "@/types/course";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAppState } from "@/components/providers/app-provider";

export function FlashcardDeck({ cards }: { cards: Flashcard[] }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const { state, toggleFlashcardMastered } = useAppState();

  if (cards.length === 0) {
    return (
      <p className="text-sm text-slate-500">Chưa có flashcard cho chương này.</p>
    );
  }

  const current = cards[index];
  const isMastered = state.masteredFlashcardIds.includes(current.id);
  const masteredCount = cards.filter((c) =>
    state.masteredFlashcardIds.includes(c.id)
  ).length;

  const goTo = (nextIndex: number) => {
    setFlipped(false);
    setIndex((nextIndex + cards.length) % cards.length);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm text-slate-600">
          Thẻ{" "}
          <span className="font-semibold text-slate-900">
            {index + 1}/{cards.length}
          </span>{" "}
          • Đã thuộc{" "}
          <span className="font-semibold text-emerald-600">
            {masteredCount}/{cards.length}
          </span>
        </div>
        <Badge variant={isMastered ? "emerald" : "slate"}>
          {isMastered ? "Đã thuộc" : "Đang ôn"}
        </Badge>
      </div>

      {/* Flip Card */}
      <div
        onClick={() => setFlipped(!flipped)}
        className="cursor-pointer select-none"
      >
        <motion.div
          key={current.id + (flipped ? "-back" : "-front")}
          initial={{ opacity: 0.6, rotateX: 8 }}
          animate={{ opacity: 1, rotateX: 0 }}
          transition={{ duration: 0.22 }}
          className={`min-h-[220px] rounded-2xl border p-6 sm:p-8 flex flex-col justify-between shadow-sm transition-colors ${
            flipped
              ? "border-blue-200 bg-blue-50/50"
              : "border-violet-200 bg-white"
          }`}
        >
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{flipped ? "ĐÁP ÁN / GIẢI THÍCH" : "CÂU HỎI GỢI NHỚ"}</span>
            <span className="inline-flex items-center gap-1 text-violet-600">
              <RotateCw className="h-3.5 w-3.5" />
              Nhấp để lật thẻ
            </span>
          </div>

          <div className="my-6 text-center">
            <p
              className={`leading-relaxed ${
                flipped
                  ? "text-base text-slate-800"
                  : "text-lg sm:text-xl font-semibold text-slate-900"
              }`}
            >
              {flipped ? current.back : current.front}
            </p>
          </div>

          <div className="text-center text-xs text-slate-400">
            Nguồn giáo trình: {current.ref}
          </div>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => goTo(index - 1)}
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Thẻ trước</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => goTo(index + 1)}
          >
            <span>Thẻ sau</span>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        <Button
          variant={isMastered ? "secondary" : "default"}
          size="sm"
          onClick={() => toggleFlashcardMastered(current.id)}
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>{isMastered ? "Bỏ đánh dấu đã thuộc" : "Đánh dấu đã thuộc"}</span>
        </Button>
      </div>
    </div>
  );
}
