"use client";
import { useStore } from "@/lib/store";
import { Screen, BackBtn } from "@/components/ui";
import { motion } from "framer-motion";

export default function FollowupScreen() {
  const { back, navigate } = useStore();

  return (
    <Screen>
      <BackBtn onClick={back} />

      <div className="text-center py-8">
        <div className="text-5xl mb-4">💭</div>
        <h2 className="text-[20px] font-bold text-[var(--t1)] mb-3">Kiểm tra lại</h2>
        <p className="text-[15px] text-[var(--t2)] leading-relaxed">
          Sau khi thử các kỹ thuật trên...
          <br />
          <strong className="text-[var(--t1)]">Bạn thấy dịu hơn không?</strong>
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("reflection")}
          className="rounded-[16px] p-5 text-center border cursor-pointer"
          style={{
            background: "rgba(34,197,94,.1)",
            borderColor: "rgba(34,197,94,.3)",
          }}
        >
          <div className="text-[36px] mb-2">😌</div>
          <div className="text-[15px] font-semibold" style={{ color: "#22c55e" }}>
            Có, dịu hơn rồi
          </div>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("action")}
          className="rounded-[16px] p-5 text-center border cursor-pointer"
          style={{
            background: "rgba(239,68,68,.08)",
            borderColor: "rgba(239,68,68,.25)",
          }}
        >
          <div className="text-[36px] mb-2">😤</div>
          <div className="text-[15px] font-semibold" style={{ color: "#ef4444" }}>
            Chưa, vẫn căng
          </div>
        </motion.button>
      </div>

      <div className="bg-[var(--s1)] border border-[var(--br)] rounded-[14px] p-3.5">
        <p className="text-[13px] text-[var(--t2)] leading-relaxed text-center">
          💡 Nếu vẫn rất căng, hãy thử thêm kỹ thuật khác hoặc rời khỏi tình huống thêm một lúc. Không cần phải "xong" ngay.
        </p>
      </div>
    </Screen>
  );
}
