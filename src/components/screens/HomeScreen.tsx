"use client";
import { useStore } from "@/lib/store";
import { STATES } from "@/data";
import { Screen, PrimaryBtn, SecondaryBtn } from "@/components/ui";
import { motion } from "framer-motion";

export default function HomeScreen() {
  const { profile, navigate, setSelState, journal } = useStore();

  return (
    <Screen>
      {/* Header */}
      <div className="text-center py-8">
        <div className="text-5xl mb-3">🧭</div>
        <h1 className="text-[22px] font-bold text-[var(--t1)] mb-1">Anger Navigation</h1>
        <p className="text-[11px] text-[var(--t3)] font-semibold uppercase tracking-widest">
          Hệ thống chuyển hóa cảm xúc giận dữ
        </p>
        {profile?.name && (
          <div className="mt-3 inline-block bg-[var(--s2)] px-4 py-1.5 rounded-full text-[13px] text-[var(--t2)]">
            Xin chào,{" "}
            <span className="text-[var(--acc)] font-semibold">{profile.name}</span> 👋
          </div>
        )}
      </div>

      {/* Question */}
      <div className="bg-[var(--s1)] border border-[var(--br)] rounded-[16px] p-5 mb-5 text-center">
        <p className="text-[16px] text-[var(--t2)] leading-relaxed">
          Bạn đang cảm thấy thế nào{" "}
          <span className="text-[var(--t1)] font-semibold">lúc này</span>?
        </p>
      </div>

      {/* State cards */}
      <div className="grid grid-cols-2 gap-2.5 mb-5">
        {STATES.map((st, i) => (
          <motion.button
            key={st.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            onClick={() => {
              setSelState(st);
              navigate("filter");
            }}
            className="rounded-[16px] p-4 text-center cursor-pointer transition-all hover:scale-[1.02] active:scale-95 border"
            style={{ background: st.bg, borderColor: st.border }}
          >
            <div className="text-[26px] mb-2">{st.emoji}</div>
            <div className="text-[13px] font-semibold mb-1" style={{ color: st.color }}>
              {st.label}
            </div>
            <div className="text-[11px] text-[var(--t2)]">{st.sub}</div>
          </motion.button>
        ))}
      </div>

      {/* Safety message */}
      <div className="bg-[var(--s1)] border border-[var(--br)] rounded-[14px] p-3.5 mb-4">
        <p className="text-[13px] text-[var(--t2)] leading-relaxed text-center">
          💡 Cảm xúc có lý do, nhưng không phải mọi hành động khi tức giận đều có lợi.
        </p>
      </div>

      {/* Journal shortcut */}
      {journal.length > 0 && (
        <button
          onClick={() => navigate("journal")}
          className="w-full flex items-center justify-between bg-[var(--s1)] border border-[var(--br)] rounded-[14px] p-3.5 mb-4 hover:border-[var(--acc)] transition-colors"
        >
          <span className="text-[14px] font-semibold text-[var(--t1)]">📓 Nhật ký của bạn</span>
          <span className="text-[12px] text-[var(--acc)]">{journal.length} bản ghi →</span>
        </button>
      )}

      <SecondaryBtn onClick={() => navigate("profile")} className="mb-2.5">
        {profile ? "Xem / Chỉnh sửa hồ sơ" : "Thiết lập hồ sơ của tôi"}
      </SecondaryBtn>
      <SecondaryBtn
        onClick={() => navigate("professional")}
        className="text-[13px] !text-[var(--t2)] py-3"
      >
        Khi nào nên tìm hỗ trợ chuyên môn?
      </SecondaryBtn>
    </Screen>
  );
}
