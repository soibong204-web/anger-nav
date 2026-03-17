import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  AppState,
  EmotionState,
  FilterId,
  MechanismId,
  ReflectionEntry,
  ScreenId,
  UserProfile,
} from "@/types";
import { getMechanism } from "@/data";

const BLANK_DRAFT = {
  event: "",
  thought: "",
  feeling: "",
  need: "",
  action: "",
  result: "",
  diff: "",
};

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // ── Navigation ────────────────────────────────────────────
      screen: "home" as ScreenId,
      history: [],
      navigate(screen: ScreenId) {
        set((s) => ({ screen, history: [...s.history, s.screen] }));
      },
      back() {
        const { history } = get();
        if (history.length === 0) { set({ screen: "home" }); return; }
        const prev = history[history.length - 1];
        set({ screen: prev, history: history.slice(0, -1) });
      },

      // ── Session selections (not persisted) ───────────────────
      selState: null,
      selFilter: null,
      mechId: null,
      setSelState(s: EmotionState) { set({ selState: s }); },
      setSelFilter(f: FilterId) {
        const { selState } = get();
        const mechId = selState ? getMechanism(selState.id, f) : "arousal";
        set({ selFilter: f, mechId });
      },
      setMechId(m: MechanismId) { set({ mechId: m }); },

      // ── Persistent data ───────────────────────────────────────
      journal: [],
      profile: null,
      reflDraft: { ...BLANK_DRAFT },

      updateReflDraft(key, value) {
        set((s) => ({ reflDraft: { ...s.reflDraft, [key]: value } }));
      },

      saveReflection() {
        const { selState, mechId, reflDraft, journal } = get();
        const mech = mechId;
        const entry: ReflectionEntry = {
          id: Date.now(),
          date: new Date().toISOString(),
          stateId: selState?.id,
          stateName: selState?.label,
          stateColor: selState?.color,
          mechId: mech ?? undefined,
          ...reflDraft,
        };
        set({ journal: [entry, ...journal], reflDraft: { ...BLANK_DRAFT } });
      },

      saveProfile(p: UserProfile) { set({ profile: p }); },
      clearJournal() { set({ journal: [] }); },
    }),
    {
      name: "ans-store",
      // Only persist journal and profile; session data resets each visit
      partialize: (s) => ({ journal: s.journal, profile: s.profile }),
    }
  )
);
