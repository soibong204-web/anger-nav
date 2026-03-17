// ─── Core emotion state ──────────────────────────────────────────
export type StateId = "red" | "orange" | "yellow" | "green";
export type FilterId =
  | "disrespected"
  | "overthinking"
  | "exhausted"
  | "suppressed"
  | "impulsive"
  | "looping";
export type MechanismId =
  | "arousal"
  | "cognitiveBias"
  | "lowThreshold"
  | "impulsivity"
  | "suppression"
  | "reinforcementLoop";

export interface EmotionState {
  id: StateId;
  label: string;
  sub: string;
  color: string;
  bg: string;
  border: string;
  emoji: string;
  desc: string;
}

export interface FilterOption {
  id: FilterId;
  label: string;
  icon: string;
}

// ─── Psychological mechanism ──────────────────────────────────────
export interface Intervention {
  id: string;
  title: string;
  desc: string;
  icon: string;
  /** short-term only */
  dur?: string;
  /** action to trigger guided UI */
  action?: "breath" | "count6";
  /** long-term only */
  freq?: string;
}

export interface PsychologicalMechanism {
  id: MechanismId;
  name: string;
  sub: string;
  color: string;
  bg: string;
  icon: string;
  desc: string;
  needs: string[];
  cognitions: string[];
  reminder: string;
  priority: string;
  short: Intervention[];
  long: Intervention[];
}

// ─── User profile ────────────────────────────────────────────────
export type EmotionStyle = "extrovert" | "introvert" | "perfectionist" | "unsure";
export type StressLevel = "low" | "medium" | "high" | "very-high";

export interface UserProfile {
  name: string;
  style: EmotionStyle;
  stress: StressLevel;
  goal: string;
}

// ─── Journal / reflection ────────────────────────────────────────
export interface ReflectionEntry {
  id: number;
  date: string; // ISO string
  stateId?: StateId;
  stateName?: string;
  stateColor?: string;
  mechId?: MechanismId;
  mechName?: string;
  // 7 reflection questions
  event: string;
  thought: string;
  feeling: string;
  need: string;
  action: string;
  result: string;
  diff: string;
}

// ─── App navigation screens ──────────────────────────────────────
export type ScreenId =
  | "home"
  | "filter"
  | "result"
  | "action"
  | "followup"
  | "reflection"
  | "journal"
  | "profile"
  | "professional";

// ─── Global app state (Zustand) ──────────────────────────────────
export interface AppState {
  screen: ScreenId;
  history: ScreenId[];
  // session selections
  selState: EmotionState | null;
  selFilter: FilterId | null;
  mechId: MechanismId | null;
  // persistent data
  journal: ReflectionEntry[];
  profile: UserProfile | null;
  // draft for current reflection
  reflDraft: Omit<ReflectionEntry, "id" | "date" | "stateId" | "stateName" | "stateColor" | "mechId" | "mechName">;
  // actions
  navigate: (screen: ScreenId) => void;
  back: () => void;
  setSelState: (s: EmotionState) => void;
  setSelFilter: (f: FilterId) => void;
  setMechId: (m: MechanismId) => void;
  updateReflDraft: (key: keyof AppState["reflDraft"], value: string) => void;
  saveReflection: () => void;
  saveProfile: (p: UserProfile) => void;
  clearJournal: () => void;
}
