"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { MECHANISMS } from "@/data";
import { Screen, ProgressBar, BackBtn, PrimaryBtn, Divider } from "@/components/ui";
import { BreathGuide, Count6Guide } from "@/components/GuidedExercise";
import { motion, AnimatePresence } from "framer-motion";

export default function ActionScreen() {
  const { back, navigate, mechId } = useStore();
  const [activeGuide, setActiveGuide] = useState<string | null>(null);
  const mech = mechId ? MECHANISMS[mechId] : null;
  if (!mech) return null;

  return (
    <Screen>
      <BackBtn onClick={back} />
      <ProgressBar step={4} total={4} />

      <p className="text-[11px] font-semibold text-[var(--t2)] uppercase tracking-widest mb-2">
        ✅ Bạn nên làm ngay
      </p>
      <h2 className="text-[19px] font-bold text-[var(--t1)] mb-4">Giải pháp ngắn hạn</h2>

      {mech.short.map((item, i) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.07 }}
          className="bg-[var(--s1)] border border-[var(--br)] rounded-[14px] p-3.5 mb-2.5"
        >
          <div className="flex items-start gap-3">
            <span className="text-[28px] flex-shrink-0">{item.icon}</span>
            <div className="flex-1">
              <div className="text-[15px] font-semibold text-[var(--t1)] mb-1">{item.title}</div>
              <div className="text-[13px] text-[var(--t2)] leading-relaxed mb-2">{item.desc}</div>
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className="text-[11px] font-medium px-2.5 py-1 rounded-full"
                  style={{ background: "rgba(217,117,88,.12)", color: "var(--acc)" }}
                >
                  ⏱ {item.dur}
                </span>
                {item.action && (
                  <button
                    onClick={() => setActiveGuide(activeGuide === item.id ? null : item.id)}
                    className="text-[11px] font-medium px-2.5 py-1 rounded-full transition-colors"
                    style={{
                      background: activeGuide === item.id ? "rgba(34,197,94,.25)" : "rgba(34,197,94,.12)",
                      color: "#22c55e",
                      border: "1px solid rgba(34,197,94,.3)",
                    }}
                  >
                    {activeGuide === item.id ? "▼ Đang thực hành" : "▶ Thực hành ngay"}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Guided exercise panel */}
          <AnimatePresence>
            {activeGuide === item.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden mt-3"
              >
                {item.action === "breath" && (
                  <BreathGuide onDone={() => setActiveGuide(null)} />
                )}
                {item.action === "count6" && (
                  <Count6Guide onDone={() => setActiveGuide(null)} />
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}

      <Divider />

      <p className="text-[11px] font-semibold text-[var(--t2)] uppercase tracking-widest mb-3">
        🌱 Xây dựng dài hạn
      </p>

      {mech.long.map((item, i) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 + i * 0.07 }}
          className="bg-[var(--s1)] border border-[var(--br)] rounded-[14px] p-3.5 mb-2.5 opacity-90"
        >
          <div className="flex items-start gap-3">
            <span className="text-[28px] flex-shrink-0">{item.icon}</span>
            <div>
              <div className="text-[15px] font-semibold text-[var(--t1)] mb-1">{item.title}</div>
              <div className="text-[13px] text-[var(--t2)] leading-relaxed mb-2">{item.desc}</div>
              <span
                className="text-[11px] font-medium px-2.5 py-1 rounded-full"
                style={{ background: "rgba(59,130,246,.1)", color: "#3b82f6" }}
              >
                🗓 {item.freq}
              </span>
            </div>
          </div>
        </motion.div>
      ))}

      <Divider />
      <PrimaryBtn onClick={() => navigate("followup")}>
        Kiểm tra lại — tôi đã dịu hơn chưa?
      </PrimaryBtn>
    </Screen>
  );
}
