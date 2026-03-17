"use client";
import { useStore } from "@/lib/store";
import { Screen, SecondaryBtn } from "@/components/ui";
import { formatDate } from "@/lib/utils";

export default function JournalScreen() {
  const { journal, clearJournal } = useStore();

  return (
    <Screen>
      <div className="mb-5">
        <h2 className="text-[20px] font-bold text-[var(--t1)]">📓 Nhật ký cảm xúc</h2>
        <p className="text-[13px] text-[var(--t2)] mt-1">{journal.length} bản ghi</p>
      </div>

      {journal.length === 0 && (
        <div className="text-center py-12">
          <div className="text-[40px] mb-4">📭</div>
          <p className="text-[var(--t2)] text-[14px] leading-relaxed">
            Chưa có bản ghi nào.
            <br />
            Sau mỗi lần dùng app, hãy thử ghi lại cảm xúc.
          </p>
        </div>
      )}

      {journal.map((entry) => (
        <div
          key={entry.id}
          className="bg-[var(--s1)] border border-[var(--br)] rounded-[14px] p-3.5 mb-2.5"
        >
          {/* Header row */}
          <div className="flex items-center justify-between mb-2.5">
            {entry.stateColor && entry.stateName ? (
              <span
                className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                style={{
                  background: entry.stateColor + "22",
                  color: entry.stateColor,
                }}
              >
                {entry.stateName}
              </span>
            ) : (
              <span />
            )}
            <span className="text-[11px] text-[var(--t3)]">{formatDate(entry.date)}</span>
          </div>

          {entry.mechName && (
            <p className="text-[12px] text-[var(--t2)] mb-2 italic">Cơ chế: {entry.mechName}</p>
          )}

          {entry.event && (
            <div className="mb-2">
              <span className="text-[10px] font-semibold text-[var(--t3)] uppercase tracking-wider">Sự kiện</span>
              <p className="text-[13px] text-[var(--t1)] mt-0.5 leading-relaxed">{entry.event}</p>
            </div>
          )}
          {entry.need && (
            <div className="mb-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "#eab308" }}>
                Nhu cầu
              </span>
              <p className="text-[13px] text-[var(--t1)] mt-0.5">{entry.need}</p>
            </div>
          )}
          {entry.diff && (
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "#22c55e" }}>
                Lần sau
              </span>
              <p className="text-[13px] text-[var(--t1)] mt-0.5">{entry.diff}</p>
            </div>
          )}
        </div>
      ))}

      {journal.length > 0 && (
        <SecondaryBtn
          onClick={() => {
            if (confirm("Bạn chắc chắn muốn xóa tất cả?")) clearJournal();
          }}
          className="mt-4 !text-[var(--t3)] text-[13px] py-3"
        >
          Xóa tất cả nhật ký
        </SecondaryBtn>
      )}
    </Screen>
  );
}
