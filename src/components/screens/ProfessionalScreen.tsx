"use client";
import { useStore } from "@/lib/store";
import { Screen, SecondaryBtn } from "@/components/ui";

const SIGNS = [
  { icon: "🔄", text: "Cơn giận lặp lại thường xuyên dù đã cố gắng thay đổi" },
  { icon: "😴", text: "Ảnh hưởng đến giấc ngủ, công việc hoặc sức khỏe thể chất" },
  { icon: "💔", text: "Gây tổn thương đáng kể cho các mối quan hệ quan trọng" },
  { icon: "⚡", text: "Có hành vi mà bạn cảm thấy không thể kiểm soát" },
  { icon: "🧨", text: "Cơn giận kéo dài nhiều giờ hoặc nhiều ngày" },
  { icon: "🫥", text: "Sau khi giận, bạn cảm thấy trống rỗng, xấu hổ nặng nề hoặc tê liệt" },
];

export default function ProfessionalScreen() {
  const { navigate } = useStore();

  return (
    <Screen>
      <div className="text-center py-6">
        <div className="text-[44px] mb-3">🤝</div>
        <h2 className="text-[20px] font-bold text-[var(--t1)] mb-2">
          Khi nào nên tìm hỗ trợ chuyên môn?
        </h2>
        <p className="text-[14px] text-[var(--t2)] leading-relaxed">
          App này không thay thế được chuyên gia. Dưới đây là những dấu hiệu bạn có thể cần thêm hỗ trợ.
        </p>
      </div>

      {SIGNS.map((s) => (
        <div
          key={s.icon}
          className="flex items-start gap-3 px-3.5 py-3 bg-[var(--s1)] border border-[var(--br)] rounded-[12px] mb-2.5"
        >
          <span className="text-[20px] flex-shrink-0">{s.icon}</span>
          <p className="text-[14px] text-[var(--t1)] leading-relaxed">{s.text}</p>
        </div>
      ))}

      {/* Positive framing */}
      <div
        className="rounded-[14px] p-4 my-5"
        style={{
          background: "rgba(34,197,94,.08)",
          border: "1px solid rgba(34,197,94,.25)",
        }}
      >
        <p className="text-[14px] text-[var(--t1)] leading-relaxed">
          Tìm kiếm hỗ trợ chuyên môn là dấu hiệu của{" "}
          <strong style={{ color: "#22c55e" }}>sức mạnh và nhận thức bản thân</strong>, không phải điểm yếu.
          Nhà tham vấn hoặc nhà tâm lý học có thể giúp bạn hiểu sâu hơn những gì ứng dụng này không thể làm.
        </p>
      </div>

      {/* Where to find help */}
      <div className="bg-[var(--s1)] border border-[var(--br)] rounded-[14px] p-4 mb-6">
        <p className="text-[14px] font-semibold text-[var(--t1)] mb-3">Tìm hỗ trợ ở đâu?</p>
        <div className="text-[13px] text-[var(--t2)] leading-[1.9] space-y-1">
          <p>• Phòng khám tâm lý tại bệnh viện địa phương</p>
          <p>• Các trung tâm tham vấn tâm lý tư nhân</p>
          <p>• Hỏi bác sĩ gia đình để được giới thiệu</p>
          <p>
            • Tổng đài hỗ trợ sức khỏe tâm thần:{" "}
            <strong style={{ color: "var(--acc)" }}>1800 599 920</strong>{" "}
            <span className="text-[11px]">(miễn phí)</span>
          </p>
        </div>
      </div>

      <SecondaryBtn onClick={() => navigate("home")}>Quay về trang chủ</SecondaryBtn>
    </Screen>
  );
}
