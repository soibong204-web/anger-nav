"use client";
import { useStore } from "@/lib/store";
import type { ScreenId } from "@/types";

const TABS: { id: ScreenId; icon: string; label: string }[] = [
  { id: "home", icon: "🏠", label: "Trang chủ" },
  { id: "journal", icon: "📓", label: "Nhật ký" },
  { id: "profile", icon: "👤", label: "Hồ sơ" },
  { id: "professional", icon: "🤝", label: "Hỗ trợ" },
];

export const NAV_SCREENS: ScreenId[] = ["home", "journal", "profile", "professional"];

export default function BottomNav() {
  const { screen, navigate } = useStore();

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-[var(--s1)] border-t border-[var(--br)] flex pb-safe z-50">
      {TABS.map((t) => (
        <button
          key={t.id}
          onClick={() => navigate(t.id)}
          className="flex-1 flex flex-col items-center gap-0.5 py-2.5 text-[10px] font-medium transition-colors"
          style={{ color: screen === t.id ? "var(--acc)" : "var(--t3)" }}
        >
          <span className="text-[18px] leading-none">{t.icon}</span>
          <span>{t.label}</span>
        </button>
      ))}
    </nav>
  );
}
