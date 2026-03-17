# 🧭 Anger Navigation System
**Hệ thống chuyển hóa cảm xúc giận dữ**

A mobile-first Next.js 14 web app helping users identify, understand, and navigate anger.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| State | Zustand (with `persist` middleware → localStorage) |
| Animation | Framer Motion |
| Font | Be Vietnam Pro (Google Fonts) |

---

## Folder Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout + metadata
│   ├── page.tsx            # Entry point (lazy-loads App)
│   └── globals.css         # Global CSS + Tailwind directives
├── types/
│   └── index.ts            # All TypeScript interfaces
├── data/
│   └── index.ts            # Seed data + mapping engine
├── lib/
│   ├── store.ts            # Zustand global store
│   └── utils.ts            # cn(), formatDate()
└── components/
    ├── App.tsx             # Screen router
    ├── BottomNav.tsx       # Fixed bottom navigation
    ├── GuidedExercise.tsx  # BreathGuide + Count6Guide
    ├── ui.tsx              # Shared UI primitives
    └── screens/
        ├── HomeScreen.tsx
        ├── FilterScreen.tsx
        ├── ResultScreen.tsx
        ├── ActionScreen.tsx
        ├── FollowupScreen.tsx
        ├── ReflectionScreen.tsx
        ├── JournalScreen.tsx
        ├── ProfileScreen.tsx
        └── ProfessionalScreen.tsx
```

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

## Build & Deploy

```bash
# Build for production
npm run build

# Start production server
npm start
```

### Deploy to Vercel (recommended — free)
```bash
npm i -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Upload the .next folder or connect GitHub repo
```

---

## Data Model

### Core flow
```
User selects EmotionState (4 options)
  → User selects FilterOption (6 options)
    → Mapping engine: (stateId × filterId) → MechanismId
      → PsychologicalMechanism with short/long interventions
        → Optional: guided exercise (breath, count6)
          → Follow-up check
            → Reflection (saved to journal)
```

### Psychological mechanisms mapped
| ID | Vietnamese Name | Priority |
|---|---|---|
| `arousal` | Kích hoạt sinh lý cao | Hạ nhiệt cơ thể |
| `cognitiveBias` | Diễn giải nhận thức sai lệch | Tách sự kiện/suy diễn |
| `lowThreshold` | Ngưỡng chịu đựng thấp | Giảm tải & phục hồi |
| `impulsivity` | Mất kiểm soát hành vi | Tạo khoảng dừng |
| `suppression` | Kìm nén → Tích tụ → Bùng nổ | Xả an toàn sớm |
| `reinforcementLoop` | Vòng lặp củng cố hành vi giận | Nhận diện pattern |

---

## Extending the App

### Add a new mechanism
1. Add `MechanismId` to `src/types/index.ts`
2. Add entry to `MECHANISMS` in `src/data/index.ts`
3. Update `MAPPING` table for relevant state/filter combos

### Add a new screen
1. Create `src/components/screens/YourScreen.tsx`
2. Add `ScreenId` to `src/types/index.ts`
3. Import and add to `SCREENS` in `src/components/App.tsx`

### Add Claude AI chat (v2)
```tsx
// In any screen, call the Anthropic API:
const res = await fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: {
    "x-api-key": process.env.ANTHROPIC_API_KEY!,
    "anthropic-version": "2023-06-01",
    "content-type": "application/json",
  },
  body: JSON.stringify({
    model: "claude-sonnet-4-20250514",
    max_tokens: 500,
    messages: [{ role: "user", content: yourPrompt }],
  }),
});
```

---

## v2 Upgrade Ideas

- [ ] AI chat: Claude-powered personalized coaching per mechanism
- [ ] Push notifications: daily mindfulness reminders
- [ ] Analytics: weekly anger pattern charts (Recharts)
- [ ] Streak tracker: consecutive days of reflection
- [ ] Export journal as PDF
- [ ] Multi-language support (English)
- [ ] React Native / Expo version for iOS & Android
- [ ] Therapist-sharing mode: export session summary

---

## Safety Notes

- App does **not** diagnose clinical conditions
- Professional help screen shown prominently in nav
- No aggressive catharsis techniques (screaming, etc.)
- All "time-out" scripts include polite phrasing
- Crisis hotline: **1800 599 920** (free, Vietnam)
