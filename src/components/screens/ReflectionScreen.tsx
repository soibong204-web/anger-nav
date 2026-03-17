"use client";
import { useStore } from "@/lib/store";
import { Screen, BackBtn, PrimaryBtn, SecondaryBtn } from "@/components/ui";

const QUESTIONS: { key: keyof ReturnType<typeof useStore>["reflDraft"]; q: string; ph: string }[] = [
  { key: "event", q: "Điều gì đã thực sự xảy ra?", ph: "Mô tả sự kiện khách quan, không đánh giá..." },
  { key: "thought", q: "Tôi đã nghĩ gì lúc đó?", ph: "Suy nghĩ tự động của tôi là gì?..." },
  { key: "feeling", q: "Tôi đã cảm thấy gì?", ph: "Gọi tên cảm xúc cụ thể: giận, tủi, xấu hổ..." },
  { key: "need", q: "Tôi đang cần gì mà chưa được đáp ứng?", ph: "Được tôn trọng? Được nghe? Được nghỉ ngơi?..." },
  { key: "action", q: "Tôi đã làm gì?", ph: "Hành động của tôi là gì?..." },
  { key: "result", q: "Kết quả ra sao?", ph: "Điều gì xảy ra sau đó?..." },
  { key: "diff", q: "Nếu quay lại, tôi muốn phản ứng khác thế nào?", ph: "Tôi có thể đã làm gì khác?..." },
];

export default function ReflectionScreen() {
  const { back, navigate, reflDraft, updateReflDraft, saveReflection } = useStore();

  function handleSave() {
    saveReflection();
    navigate("journal");
  }

  return (
    <Screen>
      <BackBtn onClick={back} />

      <div className="mb-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest mb-2" style={{ color: "#22c55e" }}>
          📖 Nhìn lại
        </p>
        <h2 className="text-[19px] font-bold text-[var(--t1)] leading-snug">Phản tư tình huống</h2>
        <p className="text-[13px] text-[var(--t2)] mt-1.5 leading-relaxed">
          Ghi lại sẽ giúp bạn hiểu bản thân và ngăn ngừa lặp lại.
        </p>
      </div>

      {QUESTIONS.map((q) => (
        <div key={q.key} className="mb-4">
          <label className="text-[14px] font-semibold text-[var(--t1)] block mb-2">{q.q}</label>
          <textarea
            placeholder={q.ph}
            rows={2}
            value={reflDraft[q.key]}
            onChange={(e) => updateReflDraft(q.key, e.target.value)}
            className="min-h-[58px]"
          />
        </div>
      ))}

      <PrimaryBtn onClick={handleSave} className="mt-2 mb-2.5">
        💾 Lưu vào nhật ký
      </PrimaryBtn>
      <SecondaryBtn onClick={() => navigate("home")}>Bỏ qua lần này</SecondaryBtn>
    </Screen>
  );
}
