// ─── Design Tokens ────────────────────────────────────────────────────────────
export const COLORS = {
  bg: "#0B0F1A",
  surface: "#111827",
  surfaceHover: "#1a2235",
  card: "#141C2E",
  border: "#1E2D45",
  accent: "#7C6EFA",
  accentSoft: "#4F46E5",
  teal: "#06B6D4",
  rose: "#F43F5E",
  amber: "#F59E0B",
  green: "#10B981",
  lavender: "#A78BFA",
  muted: "#4B5563",
  textPrimary: "#F1F5F9",
  textSecondary: "#94A3B8",
  textTertiary: "#64748B",
} as const;

// ─── Nav ──────────────────────────────────────────────────────────────────────
export const TABS = [
  { id: "Dashboard", icon: "📊" },
  { id: "Therapy",   icon: "🧘" },
  { id: "Mood",      icon: "🎨" },
  { id: "Insights",  icon: "🔍" },
  { id: "Messages",  icon: "💌" },
  { id: "Settings",  icon: "⚙️"  },
] as const;

export type TabId = typeof TABS[number]["id"];

// ─── Mock Data ─────────────────────────────────────────────────────────────────
export const MOOD_HISTORY = [
  { day: "Mon", mood: 72, energy: 65, stress: 28 },
  { day: "Tue", mood: 58, energy: 50, stress: 45 },
  { day: "Wed", mood: 45, energy: 38, stress: 62 },
  { day: "Thu", mood: 63, energy: 70, stress: 35 },
  { day: "Fri", mood: 80, energy: 82, stress: 20 },
  { day: "Sat", mood: 88, energy: 90, stress: 12 },
  { day: "Sun", mood: 76, energy: 74, stress: 24 },
];

export const SCREEN_TIME_DATA = [
  { time: "6am",  mins: 12 },
  { time: "9am",  mins: 45 },
  { time: "12pm", mins: 78 },
  { time: "3pm",  mins: 62 },
  { time: "6pm",  mins: 90 },
  { time: "9pm",  mins: 110 },
  { time: "12am", mins: 55 },
];

export const BURNOUT_FACTORS = [
  { factor: "Late-night Activity", value: 78, color: COLORS.rose },
  { factor: "App Switching",       value: 62, color: COLORS.amber },
  { factor: "Screen Time",         value: 71, color: COLORS.accent },
  { factor: "Sleep Irregularity",  value: 55, color: COLORS.teal },
  { factor: "Productivity Drop",   value: 48, color: COLORS.green },
];

export const DIGITAL_GUILT_INSIGHTS = [
  { icon: "🌙", time: "11:34 PM", insight: "Stress spikes after late-night social media", severity: "high" as const },
  { icon: "📱", time: "2:15 PM",  insight: "Instagram opened 23× in 40 minutes",          severity: "medium" as const },
  { icon: "📉", time: "4:00 PM",  insight: "Focus drops 60% after TikTok sessions",        severity: "high" as const },
  { icon: "🔄", time: "9:45 AM",  insight: "Repeated app switching detected (8 apps/min)", severity: "medium" as const },
];

export const THERAPY_TOOLS = [
  { id: "breathing" as const, icon: "🌬️", name: "Box Breathing",        duration: "60 sec", desc: "Regulate your nervous system",          color: COLORS.teal },
  { id: "eye"       as const, icon: "👁️",  name: "Eye Reset",             duration: "90 sec", desc: "Relax eye strain with 20-20-20",         color: COLORS.lavender },
  { id: "grounding" as const, icon: "🌿", name: "5-4-3-2-1 Grounding",  duration: "2 min",  desc: "Anchor yourself to the present",         color: COLORS.green },
  { id: "mood"      as const, icon: "✨",  name: "Mood Reset",            duration: "3 min",  desc: "Quick emotional recalibration",          color: COLORS.amber },
];

export const FUTURE_MESSAGES = [
  { id: "1", date: "2 weeks ago", content: "Hey future me — you've got this. Remember that presentation you aced? You're stronger than you think. Take a breath. You always find a way through.", mood: "Calm" },
  { id: "2", date: "1 month ago", content: "If you're reading this during a rough patch: it passed before, it'll pass again. Drink water. Go outside for 5 minutes. One thing at a time.", mood: "Hopeful" },
];

export const MOOD_EMOJIS = [
  { e: "😊", label: "Happy",       val: 90 },
  { e: "😌", label: "Calm",        val: 75 },
  { e: "😐", label: "Neutral",     val: 50 },
  { e: "😔", label: "Sad",         val: 30 },
  { e: "😤", label: "Stressed",    val: 20 },
  { e: "😴", label: "Tired",       val: 15 },
  { e: "🤯", label: "Overwhelmed", val: 10 },
  { e: "🥳", label: "Excited",     val: 95 },
];

export const MOOD_COLORS = [
  "#7C6EFA", "#06B6D4", "#10B981", "#F59E0B",
  "#F43F5E", "#A78BFA", "#EC4899", "#84CC16",
];
