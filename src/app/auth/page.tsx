"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Database,
  LogIn,
  LogOut,
  RotateCcw,
  ShieldCheck,
  UserPlus,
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
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

export default function AuthPage() {
  const { user, setUser, resetAllProgress, state } = useAppState();
  const configured = isSupabaseConfigured();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setMessage({
        type: "error",
        text: "Chưa cấu hình biến môi trường NEXT_PUBLIC_SUPABASE_URL và NEXT_PUBLIC_SUPABASE_ANON_KEY. Ứng dụng đang chạy ở chế độ lưu cục bộ.",
      });
      return;
    }

    setLoading(true);
    try {
      if (mode === "register") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
          },
        });
        if (error) throw error;
        if (data.user) {
          setUser({
            id: data.user.id,
            email: data.user.email,
            fullName: fullName || data.user.email,
          });
        }
        setMessage({
          type: "success",
          text: "Đăng ký thành công! Kiểm tra email để xác nhận tài khoản nếu được yêu cầu.",
        });
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        if (data.user) {
          setUser({
            id: data.user.id,
            email: data.user.email,
            fullName:
              (data.user.user_metadata?.full_name as string | undefined) ??
              data.user.email,
          });
        }
        setMessage({
          type: "success",
          text: "Đăng nhập thành công! Dữ liệu học tập đã sẵn sàng đồng bộ.",
        });
      }
    } catch (err) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Đã có lỗi xảy ra.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setMessage({ type: "success", text: "Đã đăng xuất." });
  };

  return (
    <AppShell>
      <div className="space-y-6 max-w-3xl">
        <div>
          <Badge className="mb-2">Supabase Authentication &amp; Cloud Sync</Badge>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Tài khoản &amp; Đồng bộ dữ liệu
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600">
            Quản lý tài khoản học tập, đồng bộ tiến độ với Supabase PostgreSQL hoặc quản lý dữ liệu lưu cục bộ.
          </p>
        </div>

        {/* Connection Status */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Database className="h-4 w-4 text-violet-600" />
              <span>Trạng thái kết nối Supabase</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-slate-600">
              {configured
                ? "Đã phát hiện cấu hình Supabase. Sẵn sàng xác thực và lưu trữ PostgreSQL."
                : "Chưa cấu hình .env.local — Đang hoạt động ở chế độ lưu cục bộ (LocalStorage)."}
            </div>
            <Badge variant={configured ? "emerald" : "amber"}>
              {configured ? "Đã kết nối" : "Chế độ cục bộ"}
            </Badge>
          </CardContent>
        </Card>

        {/* Auth Form or Logged In Card */}
        {user ? (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <span>Đang đăng nhập</span>
              </CardTitle>
              <CardDescription>
                {user.fullName} ({user.email})
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" onClick={handleSignOut}>
                <LogOut className="h-4 w-4" />
                <span>Đăng xuất</span>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <div className="flex gap-2 mb-2">
                <Button
                  type="button"
                  size="sm"
                  variant={mode === "login" ? "default" : "outline"}
                  onClick={() => setMode("login")}
                >
                  <LogIn className="h-4 w-4" />
                  <span>Đăng nhập</span>
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={mode === "register" ? "default" : "outline"}
                  onClick={() => setMode("register")}
                >
                  <UserPlus className="h-4 w-4" />
                  <span>Đăng ký</span>
                </Button>
              </div>
              <CardTitle>
                {mode === "login"
                  ? "Đăng nhập tài khoản VietCulture"
                  : "Tạo tài khoản học tập mới"}
              </CardTitle>
              <CardDescription>
                Sử dụng Supabase Auth (Email &amp; Mật khẩu)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === "register" && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Họ và tên
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Nguyễn Văn A"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Email sinh viên
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sinhvien@ued.udn.vn"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Mật khẩu
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Tối thiểu 6 ký tự"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>

                {message && (
                  <div
                    className={`rounded-xl p-3 text-sm ${
                      message.type === "success"
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                        : "bg-rose-50 text-rose-800 border border-rose-200"
                    }`}
                  >
                    {message.text}
                  </div>
                )}

                <Button type="submit" disabled={loading}>
                  <ShieldCheck className="h-4 w-4" />
                  <span>
                    {loading
                      ? "Đang xử lý..."
                      : mode === "login"
                      ? "Đăng nhập"
                      : "Đăng ký"}
                  </span>
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Local Data Management */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Dữ liệu học tập hiện tại</CardTitle>
            <CardDescription>
              Đã hoàn thành {state.completedLessonIds.length} bài học,{" "}
              {state.masteredFlashcardIds.length} flashcard,{" "}
              {state.quizResults.length} bài kiểm tra.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" onClick={resetAllProgress}>
              <RotateCcw className="h-4 w-4" />
              <span>Đặt lại tiến độ học tập cục bộ</span>
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
