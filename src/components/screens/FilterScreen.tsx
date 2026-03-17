"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { FILTERS } from "@/data";
import { Screen, ProgressBar, BackBtn } from "@/components/ui";
import { motion } from "framer-motion";

export default function FilterScreen() {
  const { back, navigate, selState, setSelFilter } = useStore();
  const [selected, setSelected] = useState<string | null>(null);

  if (!selState) return null;

  function choose(id: string) {
    setSelected(id);
    setSelFilter(id as any);
    setTimeout(() => navigate("result"), 320);
  }

  return (
    <Screen>
      <BackBtn onClick={back} />
      <ProgressBar step={2} total={4} />

      {/* State badge */}
      <div className="mb-4">
        <span
          className="inline-flex items-center gap-2 text-[13px] font-semibold px-3 py-1.5 rounded-full border"
          style={{ background: selState.bg, borderColor: selState.border, color: selState.color }}
        >
          {selState.emoji} {selState.label}
        </span>
      </div>

      <h2 className="text-[19px] font-bold text-[var(--t1)] leading-snug mb-1">
        Điều nào mô tả bạn{" "}
        <span style={{ color: "var(--acc)" }}>nhất lúc này</span>?
      </h2>
      <p className="text-[13px] text-[var(--t2)] mb-5">Chọn một lựa chọn phù hợp nhất.</p>

      {FILTERS.map((f, i) => (
        <motion.div
          key={f.id}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.06 }}
          onClick={() => choose(f.id)}
          className="flex items-start gap-3 p-3.5 rounded-[14px] border cursor-pointer mb-2.5 transition-all"
          style={{
            background: selected === f.id ? "var(--s2)" : "var(--s1)",
            borderColor: selected === f.id ? "var(--acc)" : "var(--br)",
          }}
        >
          {/* Radio dot */}
          <div
            className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all"
            style={{
              borderColor: selected === f.id ? "var(--acc)" : "var(--br)",
              background: selected === f.id ? "var(--acc)" : "transparent",
            }}
          >
            {selected === f.id && (
              <div className="w-2 h-2 rounded-full bg-white" />
            )}
          </div>
          <div>
            <div className="text-[22px] mb-1">{f.icon}</div>
            <div className="text-[14px] text-[var(--t1)] leading-snug">{f.label}</div>
          </div>
        </motion.div>
      ))}
    </Screen>
  );
}
