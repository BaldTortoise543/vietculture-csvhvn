"use client";

import React from "react";

export function CulturalIllustration({ chapterId }: { chapterId: string }) {
  if (chapterId === "ch1") {
    return (
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
        <h4 className="text-sm font-semibold text-slate-900 mb-1">
          Sơ đồ minh họa: Cấu trúc 4 Tiểu hệ Văn hóa (Bảng 2, tr. 8–9)
        </h4>
        <p className="text-xs text-slate-500 mb-4">
          Mỗi tiểu hệ gồm 2 vi hệ tạo nên chỉnh thể thống nhất của hệ thống văn hóa.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              title: "1. Văn hóa nhận thức",
              a: "Nhận thức về vũ trụ",
              b: "Nhận thức về con người",
              color: "border-violet-200 bg-violet-50/60 text-violet-900",
            },
            {
              title: "2. Văn hóa tổ chức cộng đồng",
              a: "Tổ chức đời sống tập thể",
              b: "Tổ chức đời sống cá nhân",
              color: "border-blue-200 bg-blue-50/60 text-blue-900",
            },
            {
              title: "3. Ứng xử môi trường tự nhiên",
              a: "Tận dụng tự nhiên",
              b: "Đối phó tự nhiên",
              color: "border-emerald-200 bg-emerald-50/60 text-emerald-900",
            },
            {
              title: "4. Ứng xử môi trường xã hội",
              a: "Tận dụng xã hội",
              b: "Đối phó xã hội",
              color: "border-indigo-200 bg-indigo-50/60 text-indigo-900",
            },
          ].map((box) => (
            <div key={box.title} className={`rounded-xl border p-3.5 ${box.color}`}>
              <p className="text-xs font-bold mb-2">{box.title}</p>
              <ul className="space-y-1 text-xs opacity-90">
                <li>• {box.a}</li>
                <li>• {box.b}</li>
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (chapterId === "ch2") {
    return (
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
        <h4 className="text-sm font-semibold text-slate-900 mb-1">
          Minh họa: Triết lý Âm Dương – Ngũ Hành &amp; Cơ cấu Bữa ăn Việt
        </h4>
        <p className="text-xs text-slate-500 mb-4">
          Dấu ấn nông nghiệp lúa nước và tư duy lưỡng phân lưỡng hợp trong đời sống vật chất &amp; tinh thần.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-blue-200/80 bg-blue-50/40 p-4">
            <p className="text-xs font-bold text-blue-900 mb-2">
              Cơ cấu bữa ăn (Tính tổng hợp &amp; cân bằng)
            </p>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="rounded-lg bg-white px-2.5 py-1 border border-blue-200 font-medium">
                1. Lúa gạo (Cơm)
              </span>
              <span className="rounded-lg bg-white px-2.5 py-1 border border-emerald-200 font-medium">
                2. Rau quả (Rau muống, dưa cà)
              </span>
              <span className="rounded-lg bg-white px-2.5 py-1 border border-cyan-200 font-medium">
                3. Thủy sản (Cá, nước mắm)
              </span>
              <span className="rounded-lg bg-white px-2.5 py-1 border border-amber-200 font-medium">
                4. Thịt &amp; Gia vị (5 mức âm dương)
              </span>
            </div>
          </div>
          <div className="rounded-xl border border-violet-200/80 bg-violet-50/40 p-4">
            <p className="text-xs font-bold text-violet-900 mb-2">
              Mô hình Tổ chức Xã hội Truyền thống
            </p>
            <div className="flex items-center gap-2 text-xs flex-wrap">
              <span className="rounded-lg bg-white px-3 py-1.5 border border-violet-200 font-semibold">
                Nhà (Gia đình / Gia tộc)
              </span>
              <span className="text-violet-400">→</span>
              <span className="rounded-lg bg-white px-3 py-1.5 border border-violet-200 font-semibold">
                Làng (Hương ước / Tự quản)
              </span>
              <span className="text-violet-400">→</span>
              <span className="rounded-lg bg-white px-3 py-1.5 border border-violet-200 font-semibold">
                Nước (Quân chủ thân dân)
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
      <h4 className="text-sm font-semibold text-slate-900 mb-1">
        Bản đồ tóm tắt: 6 Vùng Văn hóa Việt Nam (Mục 3.2, tr. 65–78)
      </h4>
      <p className="text-xs text-slate-500 mb-4">
        Sáu sắc thái văn hóa vùng tạo nên tính thống nhất trong đa dạng của Việt Nam.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
        {[
          { name: "1. Tây Bắc", detail: "Người Thái • Mương–Phai–Lái–Lịn • Khăn Piêu, Xòe, Hoa Ban" },
          { name: "2. Việt Bắc", detail: "Tày–Nùng • 5 cánh cung Tam Đảo • Hội Lồng Tồng, Chợ" },
          { name: "3. Châu thổ Bắc Bộ", detail: "Đông lạnh <18°C • Làng khép kín • Văn hóa bác học, Chèo" },
          { name: "4. Trung Bộ", detail: "Tiếp biến Việt–Chăm • Thờ Thiên Y A Na, cá Ông • Xứ Huế" },
          { name: "5. Tây Nguyên", detail: "Đất đỏ bazan • Buôn, Nhà rông • Cồng chiêng, Sử thi" },
          { name: "6. Nam Bộ", detail: "Không đê, Xuồng ba lá • Tiền viên hậu điền • Bà ba, Dừa" },
        ].map((region) => (
          <div
            key={region.name}
            className="rounded-xl border border-indigo-200/70 bg-indigo-50/40 p-3"
          >
            <p className="font-bold text-indigo-950">{region.name}</p>
            <p className="text-slate-600 mt-1">{region.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
