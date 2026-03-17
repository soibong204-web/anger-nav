"use client";
import { useStore } from "@/lib/store";
import { MECHANISMS } from "@/data";
import { Screen, ProgressBar, BackBtn, PrimaryBtn, Chip, Divider } from "@/components/ui";

export default function ResultScreen() {
  const { back, navigate, mechId, selState } = useStore();
  const mech = mechId ? MECHANISMS[mechId] : null;
  if (!mech || !selState) return null;

  return (
    <Screen>
      <BackBtn onClick={back} />
      <ProgressBar step={3} total={4} />

      <p className="text-[11px] font-semibold text-[var(--t2)] uppercase tracking-widest mb-4">
        🔎 Phân tích nhanh
      </p>

      {/* Main mechanism card */}
      <div
        className="rounded-[16px] p-4 mb-4 border"
        style={{ background: mech.bg, borderColor: mech.color + "40" }}
      >
        <div className="flex items-center gap-2.5 mb-3">
          <span className="text-[28px]">{mech.icon}</span>
          <div>
            <div className="text-[16px] font-bold" style={{ color: mech.color }}>
              {mech.name}
            </div>
            <div className="text-[12px] text-[var(--t2)]">{mech.sub}</div>
          </div>
        </div>
        <p className="text-[14px] text-[var(--t1)] leading-relaxed mb-3">{mech.desc}</p>
        <div
          className="rounded-[10px] px-3 py-2.5 text-[13px] italic leading-relaxed"
          style={{ background: "rgba(0,0,0,.25)", color: mech.color }}
        >
          {mech.reminder}
        </div>
      </div>

      {/* Needs */}
      <div className="bg-[var(--s1)] border border-[var(--br)] rounded-[14px] p-3.5 mb-3">
        <p className="text-[11px] font-semibold text-[var(--t2)] uppercase tracking-widest mb-2">
          💛 Nhu cầu có thể đang bị đụng chạm
        </p>
        <div>
          {mech.needs.map((n) => (
            <Chip key={n} color="#eab308">{n}</Chip>
          ))}
        </div>
      </div>

      {/* Cognitions */}
      <div className="bg-[var(--s1)] border border-[var(--br)] rounded-[14px] p-3.5 mb-4">
        <p className="text-[11px] font-semibold text-[var(--t2)] uppercase tracking-widest mb-2">
          🌀 Kiểu suy nghĩ thường đi kèm
        </p>
        {mech.cognitions.map((c) => (
          <p key={c} className="text-[13px] text-[var(--t1)] py-1.5 border-b border-[var(--br)] last:border-0 leading-snug">
            • {c}
          </p>
        ))}
      </div>

      {/* Priority */}
      <div
        className="rounded-[12px] px-3.5 py-3 mb-5"
        style={{ background: "rgba(217,117,88,.1)", border: "1px solid rgba(217,117,88,.25)" }}
      >
        <p className="text-[13px] font-semibold" style={{ color: "var(--acc)" }}>
          🎯 {mech.priority}
        </p>
      </div>

      <PrimaryBtn onClick={() => navigate("action")}>Xem giải pháp ngay →</PrimaryBtn>
    </Screen>
  );
}
