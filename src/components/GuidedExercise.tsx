"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Phase = { label: string; dur: number; scale: number; color: string };

const PHASES_446: Phase[] = [
  { label: "Hít vào", dur: 4, scale: 1.4, color: "#3b82f6" },
  { label: "Giữ", dur: 4, scale: 1.4, color: "#a855f7" },
  { label: "Thở ra", dur: 6, scale: 0.85, color: "#22c55e" },
];

export function BreathGuide({ onDone }: { onDone?: () => void }) {
  const [running, setRunning] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [tick, setTick] = useState(0);
  const [round, setRound] = useState(0);
  const TOTAL = 5;
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const phase = PHASES_446[phaseIdx];

  function start() {
    setRunning(true);
    setRound(0);
    setPhaseIdx(0);
    setTick(PHASES_446[0].dur);
  }

  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setTick((t) => {
        if (t > 1) return t - 1;
        // advance phase
        setPhaseIdx((pi) => {
          const next = (pi + 1) % 3;
          if (next === 0) {
            setRound((r) => {
              if (r + 1 >= TOTAL) {
                setRunning(false);
                onDone?.();
              }
              return r + 1;
            });
          }
          setTimeout(() => setTick(PHASES_446[next].dur), 0);
          return next;
        });
        return 0;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current!);
  }, [running, phaseIdx]);

  if (!running && round === 0) {
    return (
      <div className="bg-[var(--s2)] border border-[var(--br)] rounded-[16px] p-6 text-center">
        <h3 className="font-semibold text-[16px] text-[var(--t1)] mb-5">Hướng dẫn thở 4-4-6</h3>
        <div className="text-[13px] text-[var(--t2)] mb-6 leading-relaxed">
          Hít vào 4 giây → Giữ 4 giây → Thở ra chậm 6 giây.<br />Lặp 5 vòng để hạ nhịp tim và bình tĩnh lại.
        </div>
        <button
          onClick={start}
          className="bg-[#3b82f6] text-white font-semibold px-8 py-3 rounded-xl text-[15px] hover:bg-[#2563eb] transition-colors"
        >
          Bắt đầu
        </button>
      </div>
    );
  }

  if (!running && round >= TOTAL) {
    return (
      <div className="bg-[var(--s2)] border border-[var(--br)] rounded-[16px] p-6 text-center">
        <div className="text-4xl mb-3">✅</div>
        <p className="font-semibold text-[16px] text-[var(--t1)] mb-2">Tốt lắm!</p>
        <p className="text-[13px] text-[var(--t2)]">Bạn đã hoàn thành 5 vòng thở. Hãy tiếp tục với các bước tiếp theo.</p>
      </div>
    );
  }

  return (
    <div className="bg-[var(--s2)] border border-[var(--br)] rounded-[16px] p-6 text-center">
      <h3 className="font-semibold text-[16px] text-[var(--t1)] mb-5">Thở cùng tôi</h3>
      <div className="flex items-center justify-center mb-5">
        <motion.div
          animate={{ scale: phase.scale }}
          transition={{ duration: phase.dur - 0.1, ease: "easeInOut" }}
          className="w-28 h-28 rounded-full flex items-center justify-content-center justify-center"
          style={{ background: phase.color + "30", border: `3px solid ${phase.color}` }}
        >
          <span className="text-[15px] font-semibold" style={{ color: phase.color }}>{tick}s</span>
        </motion.div>
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={phaseIdx}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="text-[22px] font-bold text-[var(--t1)] mb-2"
        >
          {phase.label}
        </motion.p>
      </AnimatePresence>
      <p className="text-[13px] text-[var(--t2)]">Vòng {Math.min(round + 1, TOTAL)} / {TOTAL}</p>
    </div>
  );
}

// ─── Count-6 guide ────────────────────────────────────────────────
export function Count6Guide({ onDone }: { onDone?: () => void }) {
  const [count, setCount] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  function start() {
    let c = 1;
    setCount(c);
    const iv = setInterval(() => {
      c++;
      setCount(c);
      if (c >= 6) {
        clearInterval(iv);
        setDone(true);
        onDone?.();
      }
    }, 1000);
  }

  return (
    <div className="bg-[var(--s2)] border border-[var(--br)] rounded-[16px] p-6 text-center">
      <h3 className="font-semibold text-[16px] text-[var(--t1)] mb-4">Quy tắc dừng 6 giây</h3>
      <div
        className="text-[72px] font-bold h-24 flex items-center justify-center"
        style={{ color: "var(--acc)" }}
      >
        {done ? "✓" : count ?? "—"}
      </div>
      {done ? (
        <p className="text-[14px] text-[var(--t2)]">Tốt lắm! Bây giờ bạn có thể chọn phản ứng bình tĩnh hơn.</p>
      ) : count ? (
        <p className="text-[14px] text-[var(--t2)]">Hít thở chậm, đếm cùng tôi...</p>
      ) : (
        <button
          onClick={start}
          className="bg-[var(--acc)] text-white font-semibold px-8 py-3 rounded-xl text-[15px] hover:bg-[var(--acc2)] transition-colors"
        >
          Bắt đầu đếm
        </button>
      )}
    </div>
  );
}
