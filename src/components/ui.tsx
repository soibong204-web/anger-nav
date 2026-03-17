"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// ─── Screen wrapper with fade-up animation ────────────────────────
export function Screen({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={cn("flex-1 px-5 pt-5 pb-24", className)}
    >
      {children}
    </motion.div>
  );
}

// ─── Progress bar ─────────────────────────────────────────────────
export function ProgressBar({ step, total }: { step: number; total: number }) {
  const pct = Math.round((step / total) * 100);
  return (
    <div className="h-[3px] bg-[var(--br)] rounded-full mb-5 overflow-hidden">
      <motion.div
        className="h-full bg-[var(--acc)] rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.4 }}
      />
    </div>
  );
}

// ─── Back button ─────────────────────────────────────────────────
export function BackBtn({ onClick, label = "Quay lại" }: { onClick: () => void; label?: string }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 text-[var(--t2)] text-sm mb-4 hover:text-[var(--t1)] transition-colors"
    >
      ← {label}
    </button>
  );
}

// ─── Primary button ───────────────────────────────────────────────
export function PrimaryBtn({
  children,
  onClick,
  className,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={cn(
        "w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-[14px] bg-[var(--acc)] text-white font-semibold text-[15px] hover:bg-[var(--acc2)] transition-colors",
        className
      )}
    >
      {children}
    </motion.button>
  );
}

// ─── Secondary button ─────────────────────────────────────────────
export function SecondaryBtn({
  children,
  onClick,
  className,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={cn(
        "w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-[14px] bg-[var(--s2)] text-[var(--t1)] font-semibold text-[15px] border border-[var(--br)] hover:border-[var(--acc)] hover:text-[var(--acc)] transition-colors",
        className
      )}
    >
      {children}
    </motion.button>
  );
}

// ─── Section heading ──────────────────────────────────────────────
export function SectionHeading({ badge, title, sub }: { badge?: string; title: string; sub?: string }) {
  return (
    <div className="mb-5">
      {badge && (
        <p className="text-[11px] font-semibold text-[var(--t2)] uppercase tracking-widest mb-2">{badge}</p>
      )}
      <h2 className="text-[20px] font-bold text-[var(--t1)] leading-snug">{title}</h2>
      {sub && <p className="text-[13px] text-[var(--t2)] mt-1.5 leading-relaxed">{sub}</p>}
    </div>
  );
}

// ─── Divider ──────────────────────────────────────────────────────
export function Divider() {
  return <div className="h-px bg-[var(--br)] my-4" />;
}

// ─── Chip / badge ─────────────────────────────────────────────────
export function Chip({
  children,
  color = "#eab308",
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <span
      className="inline-flex items-center px-3 py-1 rounded-full text-[12px] font-medium mr-1.5 mb-1.5"
      style={{
        background: color + "1a",
        border: `1px solid ${color}40`,
        color,
      }}
    >
      {children}
    </span>
  );
}
