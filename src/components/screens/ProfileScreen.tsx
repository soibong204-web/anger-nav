"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import type { UserProfile, EmotionStyle, StressLevel } from "@/types";
import { Screen, BackBtn, PrimaryBtn } from "@/components/ui";

const STYLES: { id: EmotionStyle; label: string; icon: string }[] = [
  { id: "extrovert", label: "Hướng ngoại — hay bộc phát", icon: "⚡" },
  { id: "introvert", label: "Hướng nội — hay kìm nén", icon: "🔇" },
  { id: "perfectionist", label: "Cầu toàn — nhạy với sai sót", icon: "🎯" },
  { id: "unsure", label: "Chưa rõ", icon: "🤷" },
];

const STRESSES: { id: StressLevel; label: string; color: string }[] = [
  { id: "low", label: "Thấp", color: "#22c55e" },
  { id: "medium", label: "Trung bình", color: "#eab308" },
  { id: "high", label: "Cao", color: "#f97316" },
  { id: "very-high", label: "Rất cao", color: "#ef4444" },
];

export default function ProfileScreen() {
  const { back, profile, saveProfile } = useStore();
  const [name, setName] = useState(profile?.name ?? "");
  const [style, setStyle] = useState<EmotionStyle>(profile?.style ?? "unsure");
  const [stress, setStress] = useState<StressLevel>(profile?.stress ?? "medium");
  const [goal, setGoal] = useState(profile?.goal ?? "");

  function handleSave() {
    saveProfile({ name, style, stress, goal });
    back();
  }

  return (
    <Screen>
      <BackBtn onClick={back} />
      <div className="mb-5">
        <h2 className="text-[20px] font-bold text-[var(--t1)]">👤 Hồ sơ của tôi</h2>
        <p className="text-[13px] text-[var(--t2)] mt-1">Thông tin này giúp app cá nhân hóa gợi ý cho bạn.</p>
      </div>

      {/* Name */}
      <div className="mb-5">
        <label className="text-[14px] font-semibold text-[var(--t1)] block mb-2">
          Bạn muốn được gọi là?
        </label>
        <input
          type="text"
          placeholder="Tên của bạn..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      {/* Emotion style */}
      <div className="mb-5">
        <p className="text-[14px] font-semibold text-[var(--t1)] mb-3">
          Phong cách biểu đạt cảm xúc của bạn?
        </p>
        {STYLES.map((s) => (
          <div
            key={s.id}
            onClick={() => setStyle(s.id)}
            className="flex items-center gap-3 p-3 rounded-[14px] border mb-2 cursor-pointer transition-all"
            style={{
              background: style === s.id ? "var(--s2)" : "var(--s1)",
              borderColor: style === s.id ? "var(--acc)" : "var(--br)",
            }}
          >
            <div
              className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
              style={{
                borderColor: style === s.id ? "var(--acc)" : "var(--br)",
                background: style === s.id ? "var(--acc)" : "transparent",
              }}
            >
              {style === s.id && <div className="w-2 h-2 rounded-full bg-white" />}
            </div>
            <span className="text-[18px]">{s.icon}</span>
            <span className="text-[14px] text-[var(--t1)]">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Stress level */}
      <div className="mb-5">
        <p className="text-[14px] font-semibold text-[var(--t1)] mb-3">
          Mức stress của bạn gần đây?
        </p>
        <div className="grid grid-cols-4 gap-2">
          {STRESSES.map((s) => (
            <button
              key={s.id}
              onClick={() => setStress(s.id)}
              className="rounded-[12px] py-3 text-center text-[13px] font-semibold transition-all"
              style={{
                background: stress === s.id ? s.color + "30" : s.color + "15",
                border: `1px solid ${stress === s.id ? s.color : s.color + "40"}`,
                color: s.color,
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Goal */}
      <div className="mb-6">
        <label className="text-[14px] font-semibold text-[var(--t1)] block mb-2">
          Mục tiêu cá nhân của bạn?
        </label>
        <textarea
          placeholder="Vd: Bớt bùng phát, giao tiếp tốt hơn, hiểu bản thân..."
          rows={2}
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
        />
      </div>

      <PrimaryBtn onClick={handleSave}>💾 Lưu hồ sơ</PrimaryBtn>
    </Screen>
  );
}
