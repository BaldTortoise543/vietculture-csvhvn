"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BookMarked,
  BookOpen,
  ClipboardCheck,
  Compass,
  LayoutDashboard,
  Menu,
  UserCircle2,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppState } from "@/components/providers/app-provider";

const NAV_ITEMS = [
  { href: "/", label: "Tổng quan", icon: LayoutDashboard },
  { href: "/courses", label: "Giáo trình & Chương", icon: BookOpen },
  { href: "/topics", label: "21 Chủ điểm (Tr. 79)", icon: BookMarked },
  { href: "/quiz", label: "Luyện tập & Thi thử", icon: ClipboardCheck },
  { href: "/analytics", label: "Phân tích học tập", icon: BarChart3 },
  { href: "/auth", label: "Tài khoản", icon: UserCircle2 },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, state } = useAppState();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-slate-900 flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-200/80 bg-white">
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-100">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white shadow-sm">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <span className="text-base font-bold tracking-tight text-slate-900 block">
              VietCulture
            </span>
            <span className="text-xs text-slate-500">Cơ sở Văn hóa VN</span>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all",
                  active
                    ? "bg-violet-50 text-violet-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <Icon
                  className={cn(
                    "h-4.5 w-4.5",
                    active ? "text-violet-600" : "text-slate-400"
                  )}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 m-3 rounded-2xl bg-slate-50 border border-slate-200/70">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
            <span>Tiến độ bài học</span>
            <span className="font-semibold text-violet-700">
              {state.completedLessonIds.length}/13
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-violet-600 transition-all duration-300"
              style={{
                width: `${Math.round(
                  (state.completedLessonIds.length / 13) * 100
                )}%`,
              }}
            />
          </div>
          <p className="mt-2.5 text-xs text-slate-500 truncate">
            {user ? `Đã đăng nhập: ${user.email}` : "Chế độ học tập cục bộ"}
          </p>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200/80 bg-white/95 backdrop-blur px-4 py-3 lg:hidden">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white">
            <Compass className="h-4.5 w-4.5" />
          </div>
          <div>
            <span className="text-sm font-bold text-slate-900 block">
              VietCulture
            </span>
            <span className="text-[11px] text-slate-500">
              Cơ sở Văn hóa Việt Nam
            </span>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-xl p-2 text-slate-600 hover:bg-slate-100"
          aria-label="Mở menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[57px] z-40 border-b border-slate-200 bg-white p-3 shadow-lg lg:hidden">
          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium",
                    active
                      ? "bg-violet-50 text-violet-700"
                      : "text-slate-600 hover:bg-slate-50"
                  )}
                >
                  <Icon className="h-4.5 w-4.5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 lg:pl-64">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
