// ─── User ─────────────────────────────────────────────────────────────────────
export interface User {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
}

// ─── Mood ─────────────────────────────────────────────────────────────────────
export interface MoodEmoji {
  e: string;
  label: string;
  val: number;
}

export interface MoodEntry {
  id: string;
  emoji: MoodEmoji | null;
  color: string;
  energy: number;
  timestamp: string;
}

// ─── Burnout ──────────────────────────────────────────────────────────────────
export interface BurnoutFactor {
  factor: string;
  value: number;
  color: string;
}

// ─── Therapy ──────────────────────────────────────────────────────────────────
export type TherapyToolId = "breathing" | "eye" | "grounding" | "mood";

export interface TherapyTool {
  id: TherapyToolId;
  icon: string;
  name: string;
  duration: string;
  desc: string;
  color: string;
}

// ─── Digital Insights ─────────────────────────────────────────────────────────
export interface DigitalInsight {
  icon: string;
  time: string;
  insight: string;
  severity: "high" | "medium" | "low";
}

// ─── Future Messages ──────────────────────────────────────────────────────────
export interface FutureMessage {
  id: string;
  content: string;
  mood: string;
  date: string;
}

// ─── Charts ───────────────────────────────────────────────────────────────────
export interface MoodHistoryPoint {
  day: string;
  mood: number;
  energy: number;
  stress: number;
}

export interface ScreenTimePoint {
  time: string;
  mins: number;
}

// ─── Modal ────────────────────────────────────────────────────────────────────
export type ModalType =
  | "breathing"
  | "eye"
  | "grounding"
  | "mood"
  | "future"
  | "ai"
  | null;

// ─── Notification ─────────────────────────────────────────────────────────────
export interface AppNotification {
  id: number;
  text: string;
  time: string;
  read: boolean;
}
