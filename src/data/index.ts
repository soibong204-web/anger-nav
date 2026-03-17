import type {
  EmotionState,
  FilterOption,
  PsychologicalMechanism,
  MechanismId,
  StateId,
  FilterId,
} from "@/types";

// ─── 4 emotion states ────────────────────────────────────────────
export const STATES: EmotionState[] = [
  {
    id: "red",
    label: "Rất tức giận",
    sub: "Muốn phản ứng ngay",
    color: "#ef4444",
    bg: "rgba(239,68,68,.12)",
    border: "rgba(239,68,68,.35)",
    emoji: "🟥",
    desc: "Cơ thể đang trong trạng thái kích hoạt cao — tim nhanh, cơ căng.",
  },
  {
    id: "orange",
    label: "Khó chịu / Kích hoạt",
    sub: "Đang nghĩ nhiều, tích tụ",
    color: "#f97316",
    bg: "rgba(249,115,22,.12)",
    border: "rgba(249,115,22,.35)",
    emoji: "🟧",
    desc: "Cảm giác khó chịu đang tích tụ, suy nghĩ đang vòng vòng.",
  },
  {
    id: "yellow",
    label: "Đã bình tĩnh hơn",
    sub: "Có thể nhìn lại được rồi",
    color: "#eab308",
    bg: "rgba(234,179,8,.12)",
    border: "rgba(234,179,8,.35)",
    emoji: "🟨",
    desc: "Cơn giận đã lắng. Bạn sẵn sàng hiểu chuyện gì đã xảy ra.",
  },
  {
    id: "green",
    label: "Đang bình thường",
    sub: "Muốn phòng ngừa dài hạn",
    color: "#22c55e",
    bg: "rgba(34,197,94,.12)",
    border: "rgba(34,197,94,.35)",
    emoji: "🟩",
    desc: "Tâm trạng ổn. Bạn muốn hiểu bản thân và ngăn ngừa vấn đề.",
  },
];

// ─── 6 smart filters ─────────────────────────────────────────────
export const FILTERS: FilterOption[] = [
  { id: "disrespected", label: "Tôi cảm thấy bị xúc phạm hoặc không được tôn trọng", icon: "💢" },
  { id: "overthinking", label: "Tôi đang suy diễn và tự làm mình tức hơn", icon: "🌀" },
  { id: "exhausted", label: "Tôi đang quá mệt, stress hoặc kiệt sức", icon: "😮‍💨" },
  { id: "suppressed", label: "Tôi đang im lặng kìm nén cảm xúc", icon: "🔇" },
  { id: "impulsive", label: "Tôi hay bùng phát rất nhanh, khó dừng", icon: "⚡" },
  { id: "looping", label: "Giận xong thấy đỡ nhưng rồi lại lặp lại kiểu cũ", icon: "🔄" },
];

// ─── 6 psychological mechanisms ──────────────────────────────────
export const MECHANISMS: Record<MechanismId, PsychologicalMechanism> = {
  arousal: {
    id: "arousal",
    name: "Kích hoạt sinh lý cao",
    sub: "Cơ thể đang trong chế độ báo động",
    color: "#ef4444",
    bg: "rgba(239,68,68,.08)",
    icon: "🔴",
    desc:
      "Hệ thần kinh đang ở trạng thái 'chiến-hay-chạy' — tim đập nhanh, cơ căng, khó suy nghĩ rõ ràng. Đây là phản xạ sinh tồn tự nhiên, không phải điểm yếu.",
    needs: ["Được tôn trọng", "Kiểm soát tình huống", "An toàn"],
    cognitions: [
      "Cá nhân hóa: 'Họ cố ý nhắm vào mình'",
      "Phóng đại: 'Chuyện này tệ kinh khủng'",
    ],
    reminder: '"Cơ thể tôi đang báo động — tôi cần bình tĩnh lại trước khi phản ứng."',
    priority: "Ưu tiên: Hạ kích hoạt cơ thể",
    short: [
      { id: "breath446", title: "Thở 4-4-6", desc: "Hít vào 4s → giữ 4s → thở ra 6s. Lặp 3–5 lần.", dur: "2 phút", icon: "🌬️", action: "breath" },
      { id: "cold", title: "Nước lạnh / vật lạnh", desc: "Vỗ nước lạnh lên mặt hoặc cầm đá trong tay 30 giây.", dur: "30 giây", icon: "🧊" },
      { id: "leave", title: "Rời khỏi tình huống", desc: '"Cho tôi xin 5 phút, tôi sẽ quay lại." — Rời đi ngay.', dur: "5–10 phút", icon: "🚶" },
      { id: "rule6s", title: "Quy tắc dừng 6 giây", desc: "Đếm thầm 1→6 trước khi nói hoặc làm bất cứ điều gì.", dur: "6 giây", icon: "⏱️" },
    ],
    long: [
      { id: "exercise", title: "Tập thể thao cường độ cao", desc: "Boxing, HIIT, chạy bộ — hạ ngưỡng kích hoạt nền.", freq: "3–4 lần/tuần", icon: "🏃" },
      { id: "sleep", title: "Cải thiện chất lượng ngủ", desc: "Ngủ đủ giấc là nền tảng của điều tiết cảm xúc.", freq: "Mỗi đêm", icon: "😴" },
    ],
  },

  cognitiveBias: {
    id: "cognitiveBias",
    name: "Diễn giải nhận thức sai lệch",
    sub: "Tâm trí đang thêm ý nghĩa tiêu cực",
    color: "#a855f7",
    bg: "rgba(168,85,247,.08)",
    icon: "🟣",
    desc:
      "Tâm trí đang tự điền thêm ý nghĩa tiêu cực vào sự kiện — đọc ý người khác, phóng đại, cá nhân hóa. Sự kiện thực tế và diễn giải là hai thứ khác nhau.",
    needs: ["Được hiểu đúng", "Công bằng", "Được công nhận"],
    cognitions: [
      "Đọc ý nghĩ: 'Tôi biết họ đang nghĩ gì về tôi'",
      "Trắng-đen: Chỉ có hoàn toàn đúng hoặc sai",
    ],
    reminder: '"Điều tôi nghĩ chưa chắc là điều đã thực sự xảy ra."',
    priority: "Ưu tiên: Tách sự kiện khỏi suy diễn",
    short: [
      { id: "draft", title: 'Viết "email nháp"', desc: "Viết ra tất cả muốn nói — nhưng KHÔNG gửi. Xả suy nghĩ an toàn.", dur: "5 phút", icon: "✍️" },
      { id: "factcheck", title: "Tách: Sự kiện vs Suy nghĩ", desc: '"Điều gì THỰC SỰ xảy ra?" vs "Tôi đã THÊM GÌ vào đó?"', dur: "3 phút", icon: "🔍" },
      { id: "reframe", title: "Viết lại suy nghĩ", desc: '"Họ cố ý làm khó mình" → "Có thể họ chưa nhận ra điều đó."', dur: "5 phút", icon: "📝" },
    ],
    long: [
      { id: "angerlog", title: "Nhật ký cơn giận", desc: "Ghi lại tình huống, suy nghĩ tự động và cảm xúc sau mỗi cơn giận.", freq: "Sau mỗi sự kiện", icon: "📓" },
      { id: "mindfulness", title: "Mindfulness quan sát suy nghĩ", desc: "Tập nhìn suy nghĩ như 'đám mây trôi qua' — không phải bạn.", freq: "Mỗi sáng 5–10 phút", icon: "🧘" },
    ],
  },

  lowThreshold: {
    id: "lowThreshold",
    name: "Ngưỡng chịu đựng thấp",
    sub: "Stress tích lũy làm dễ bùng phát",
    color: "#f97316",
    bg: "rgba(249,115,22,.08)",
    icon: "🔴",
    desc:
      "Khi kiệt sức hoặc stress chồng chất, ngưỡng chịu đựng giảm — những kích thích nhỏ cũng đủ gây cơn giận lớn. Đây là tín hiệu cơ thể cần được phục hồi.",
    needs: ["Nghỉ ngơi", "Hồi phục năng lượng", "Giảm áp lực"],
    cognitions: [
      "Phóng đại: 'Mọi thứ đều quá tệ'",
      "Bác bỏ tích cực: 'Cố gắng cũng vô ích'",
    ],
    reminder: '"Tôi đang kiệt sức — nhu cầu nghỉ ngơi là hoàn toàn hợp lệ."',
    priority: "Ưu tiên: Giảm tải và phục hồi",
    short: [
      { id: "walk", title: "Đi bộ 10 phút", desc: "Ra ngoài ngay. Thay đổi môi trường giúp ngắt trạng thái kích hoạt.", dur: "10 phút", icon: "🚶" },
      { id: "sensory", title: "Reset giác quan", desc: "Ngửi cà phê, tinh dầu bạc hà — kéo sự chú ý về hiện tại.", dur: "1 phút", icon: "🌿" },
      { id: "restok", title: "Cho phép bản thân nghỉ", desc: '"Tôi đang kiệt sức. Điều quan trọng nhất lúc này là nghỉ ngơi."', dur: "Ngay bây giờ", icon: "⏸️" },
    ],
    long: [
      { id: "lifestyle", title: "Lối sống lành mạnh tổng thể", desc: "Ngủ đủ, ăn đủ, vận động đều — nâng ngưỡng chịu đựng.", freq: "Hàng ngày", icon: "🌱" },
      { id: "stressmgmt", title: "Quản lý stress có hệ thống", desc: "Nhận diện nguồn stress chính và lên kế hoạch từng bước.", freq: "Hàng tuần", icon: "🗓️" },
    ],
  },

  impulsivity: {
    id: "impulsivity",
    name: "Mất kiểm soát hành vi (bốc đồng)",
    sub: "Khoảng cách kích thích → hành động quá ngắn",
    color: "#f59e0b",
    bg: "rgba(245,158,11,.08)",
    icon: "🟠",
    desc:
      "Phản ứng xảy ra quá nhanh — nói hoặc làm trước khi kịp suy nghĩ. Kỹ năng quan trọng nhất là tạo ra khoảng dừng giữa kích thích và hành động.",
    needs: ["Được tôn trọng", "Được nghe", "Kiểm soát"],
    cognitions: [
      "Bốc đồng: 'Phải nói ngay không tức chịu không được'",
      'Cá nhân hóa sâu',
    ],
    reminder: '"Tôi có thể dừng lại 6 giây. Đó không phải yếu đuối — đó là sức mạnh."',
    priority: "Ưu tiên: Tạo khoảng dừng có chủ ý",
    short: [
      { id: "delay6", title: "Delay 6 giây", desc: "Trước khi nói hoặc làm bất cứ gì, đếm thầm từ 1 đến 6.", dur: "6 giây", icon: "⏱️", action: "count6" },
      { id: "pauseconv", title: "Tạm dừng cuộc hội thoại", desc: '"Cho tôi một lúc để suy nghĩ. Tôi sẽ quay lại với bạn."', dur: "5–10 phút", icon: "🛑" },
      { id: "boxbreath", title: "Thở box breathing", desc: "Hít 4s → giữ 4s → thở ra 4s → giữ 4s. Lặp 4 vòng.", dur: "2 phút", icon: "🌬️", action: "breath" },
    ],
    long: [
      { id: "assertive", title: "Giao tiếp quyết đoán (Assertive)", desc: "Học nói lên nhu cầu và ranh giới rõ ràng mà không gây hấn.", freq: "Luyện tập dần", icon: "🗣️" },
      { id: "impulsetr", title: "Luyện kỹ năng tạo khoảng dừng", desc: "Tập 'delay nhỏ' trong tình huống hàng ngày.", freq: "Hàng ngày", icon: "🎯" },
    ],
  },

  suppression: {
    id: "suppression",
    name: "Kìm nén → Tích tụ → Bùng nổ",
    sub: "Cảm xúc bị giữ bên trong cho đến khi tràn",
    color: "#3b82f6",
    bg: "rgba(59,130,246,.08)",
    icon: "🔵",
    desc:
      "Bạn có xu hướng im lặng và chịu đựng — cho đến khi áp lực tích lũy quá nhiều và bùng ra. Kìm nén là cơ chế bảo vệ nhưng dài hạn gây hại. Cần học cách xả an toàn sớm.",
    needs: ["Được lắng nghe", "Được biểu đạt an toàn", "Kết nối cảm xúc"],
    cognitions: [
      "Tự trừng phạt: 'Mình không nên giận'",
      "Đọc ý: 'Nói ra họ sẽ nghĩ xấu mình'",
    ],
    reminder: '"Cảm xúc của tôi hợp lệ. Tôi được phép biểu đạt chúng theo cách an toàn."',
    priority: "Ưu tiên: Học xả an toàn và biểu đạt lành mạnh",
    short: [
      { id: "safedump", title: "Viết xả an toàn", desc: "Viết ra tất cả không kiểm duyệt — chỉ cho mắt bạn, không ai đọc.", dur: "5–10 phút", icon: "📄" },
      { id: "nameemo", title: "Gọi tên cảm xúc", desc: '"Lúc này tôi đang cảm thấy..." — gọi tên làm giảm cường độ.', dur: "1 phút", icon: "🏷️" },
      { id: "permfeel", title: "Cho phép bản thân cảm thấy", desc: '"Tôi được phép giận. Cảm xúc này không có gì xấu."', dur: "1 phút", icon: "💚" },
    ],
    long: [
      { id: "nvc", title: "Giao tiếp bất bạo động (NVC)", desc: "Học diễn đạt cảm xúc và nhu cầu mà không công kích người khác.", freq: "Học dần, luyện hàng ngày", icon: "💬" },
      { id: "emojournal", title: "Nhật ký cảm xúc – nhu cầu – suy nghĩ", desc: "Ghi lại hàng ngày để nhận diện pattern.", freq: "Hàng ngày", icon: "📓" },
    ],
  },

  reinforcementLoop: {
    id: "reinforcementLoop",
    name: "Vòng lặp củng cố hành vi giận",
    sub: "Não học rằng: giận = giải tỏa được",
    color: "#22c55e",
    bg: "rgba(34,197,94,.08)",
    icon: "🟢",
    desc:
      "Cơn giận tạm thời giúp xả stress — nên não bộ ghi nhận 'giận là hữu ích' và lặp lại mô thức. Tình huống vẫn như cũ, nhưng pattern phản ứng ngày càng ăn sâu.",
    needs: ["Được giải tỏa", "Kiểm soát", "Được kết nối"],
    cognitions: [
      "Hợp lý hóa: 'Giận thì mới có người nghe'",
      "Vòng lặp cảm xúc hành vi",
    ],
    reminder: '"Giận có thể quen thuộc — nhưng không phải cách duy nhất để tôi cảm thấy tốt hơn."',
    priority: "Ưu tiên: Nhận diện pattern và thay thế mô thức",
    short: [
      { id: "namepattern", title: "Nhận ra và gọi tên pattern", desc: '"À, mình lại đang rơi vào vòng lặp cũ rồi." — Nhận ra là bước đầu thoát ra.', dur: "1 phút", icon: "🔍" },
      { id: "notetrigger", title: "Ghi nhanh trigger và phản ứng", desc: "Chuyện gì? → Cảm thấy gì? → Đã làm gì? → Kết quả ra sao?", dur: "3 phút", icon: "📝" },
    ],
    long: [
      { id: "patternlog", title: "Nhật ký cơn giận — nhận diện pattern", desc: "Sau nhiều lần ghi lại, bạn sẽ thấy rõ nguyên nhân và phản ứng lặp lại.", freq: "Sau mỗi sự kiện", icon: "📊" },
      { id: "mindobs", title: "Mindfulness điều tiết cảm xúc", desc: '"Tôi có cảm xúc" — không phải "Tôi là cảm xúc đó".', freq: "Hàng ngày", icon: "🧘" },
      { id: "counseling", title: "Tham vấn tâm lý chuyên nghiệp", desc: "Khi pattern khó thay đổi dù đã cố gắng, chuyên gia sẽ giúp nhìn thấy điều mình không thấy.", freq: "Khi cần", icon: "🤝" },
    ],
  },
};

// ─── Mapping engine: (stateId × filterId) → mechanismId ──────────
export const MAPPING: Record<StateId, Record<FilterId, MechanismId>> = {
  red: {
    disrespected: "arousal",
    overthinking: "cognitiveBias",
    exhausted: "lowThreshold",
    suppressed: "suppression",
    impulsive: "impulsivity",
    looping: "impulsivity",
  },
  orange: {
    disrespected: "cognitiveBias",
    overthinking: "cognitiveBias",
    exhausted: "lowThreshold",
    suppressed: "suppression",
    impulsive: "impulsivity",
    looping: "reinforcementLoop",
  },
  yellow: {
    disrespected: "cognitiveBias",
    overthinking: "cognitiveBias",
    exhausted: "lowThreshold",
    suppressed: "suppression",
    impulsive: "reinforcementLoop",
    looping: "reinforcementLoop",
  },
  green: {
    disrespected: "cognitiveBias",
    overthinking: "cognitiveBias",
    exhausted: "lowThreshold",
    suppressed: "suppression",
    impulsive: "reinforcementLoop",
    looping: "reinforcementLoop",
  },
};

/** Derive mechanism from state + filter selections */
export function getMechanism(stateId: StateId, filterId: FilterId): MechanismId {
  return MAPPING[stateId]?.[filterId] ?? "arousal";
}
