"use client";
import { AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { RiskMeter } from "@/components/ui/RiskMeter";
import { COLORS as C, BURNOUT_FACTORS, MOOD_HISTORY, SCREEN_TIME_DATA } from "@/lib/constants";
import type { ModalType } from "@/types";
import type { MoodEntry } from "@/types";

interface DashboardPageProps {
  burnoutRisk: number;
  moodLog: MoodEntry[];
  openModal: (m: ModalType) => void;
}

const QUICK_ACTIONS = [
  { label: "Log today's mood",    icon: "🎨", color: "#7C6EFA", modal: "mood"      as const },
  { label: "60s breathing reset", icon: "🌬️", color: "#06B6D4", modal: "breathing" as const },
  { label: "Get AI insights",     icon: "🤖", color: "#A78BFA", modal: "ai"        as const },
  { label: "Write to future me",  icon: "💌", color: "#F59E0B", modal: "future"    as const },
];

export function DashboardPage({ burnoutRisk, openModal }: DashboardPageProps) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>

      {/* Burnout Risk */}
      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
          <div>
            <h3 style={{ color: C.textPrimary, fontSize: 15, fontWeight: 700 }}>Burnout Risk</h3>
            <p style={{ color: C.textSecondary, fontSize: 13 }}>Based on this week's signals</p>
          </div>
          <Badge color={C.rose}>⚠ Elevated</Badge>
        </div>
        <RiskMeter value={burnoutRisk} />
        <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
          {BURNOUT_FACTORS.map((f) => (
            <div key={f.factor}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: C.textSecondary, marginBottom: 4 }}>
                <span>{f.factor}</span>
                <span style={{ color: f.color }}>{f.value}%</span>
              </div>
              <div style={{ background: C.border, borderRadius: 4, height: 5 }}>
                <div style={{ background: f.color, height: "100%", width: `${f.value}%`, borderRadius: 4, transition: "width 1s ease" }} />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Mood & Stress Trend */}
      <Card>
        <h3 style={{ color: C.textPrimary, fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Mood & Stress Trends</h3>
        <p style={{ color: C.textSecondary, fontSize: 13, marginBottom: 16 }}>This week's emotional landscape</p>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={MOOD_HISTORY}>
            <defs>
              <linearGradient id="moodGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={C.accent} stopOpacity={0.3} />
                <stop offset="95%" stopColor={C.accent} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="stressGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={C.rose} stopOpacity={0.3} />
                <stop offset="95%" stopColor={C.rose} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
            <XAxis dataKey="day" tick={{ fill: C.textTertiary, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip contentStyle={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, fontSize: 12 }} labelStyle={{ color: C.textPrimary }} />
            <Area type="monotone" dataKey="mood"   stroke={C.accent} fill="url(#moodGrad)"   strokeWidth={2} dot={false} name="Mood" />
            <Area type="monotone" dataKey="stress" stroke={C.rose}   fill="url(#stressGrad)" strokeWidth={2} dot={false} name="Stress" />
          </AreaChart>
        </ResponsiveContainer>
        <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: C.textSecondary }}>
            <div style={{ width: 10, height: 3, borderRadius: 2, background: C.accent }} /> Mood
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: C.textSecondary }}>
            <div style={{ width: 10, height: 3, borderRadius: 2, background: C.rose }} /> Stress
          </div>
        </div>
      </Card>

      {/* Screen Time */}
      <Card>
        <h3 style={{ color: C.textPrimary, fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Screen Time Today</h3>
        <p style={{ color: C.textSecondary, fontSize: 13, marginBottom: 4 }}>6h 42m total · 4h 10m productive</p>
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          <Badge color={C.amber}>+12% vs avg</Badge>
          <Badge color={C.rose}>Late-night peak</Badge>
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <AreaChart data={SCREEN_TIME_DATA}>
            <defs>
              <linearGradient id="screenGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={C.teal} stopOpacity={0.4} />
                <stop offset="95%" stopColor={C.teal} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
            <XAxis dataKey="time" tick={{ fill: C.textTertiary, fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip contentStyle={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, fontSize: 12 }} labelStyle={{ color: C.textPrimary }} formatter={(v) => [`${v} min`, "Screen"]} />
            <Area type="monotone" dataKey="mins" stroke={C.teal} fill="url(#screenGrad)" strokeWidth={2} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      {/* Eye Health */}
      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
          <div>
            <h3 style={{ color: C.textPrimary, fontSize: 15, fontWeight: 700 }}>Eye & Brain Health</h3>
            <p style={{ color: C.textSecondary, fontSize: 13 }}>Real-time monitoring</p>
          </div>
          <Badge color={C.amber}>Moderate</Badge>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[
            { label: "Eye Strain Score",  value: 72, color: C.amber,   icon: "👁️" },
            { label: "Blue Light Exp.",   value: 58, color: C.rose,    icon: "💙" },
            { label: "Break Compliance",  value: 45, color: C.green,   icon: "✅" },
            { label: "Focus Quality",     value: 81, color: C.accent,  icon: "🎯" },
          ].map((item) => (
            <div key={item.label} style={{ background: C.surface, borderRadius: 12, padding: 14, textAlign: "center" }}>
              <div style={{ fontSize: 20, marginBottom: 6 }}>{item.icon}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: item.color }}>{item.value}%</div>
              <div style={{ fontSize: 11, color: C.textSecondary, marginTop: 2 }}>{item.label}</div>
            </div>
          ))}
        </div>
        <button
          onClick={() => openModal("eye")}
          style={{ marginTop: 14, width: "100%", background: C.lavender + "22", color: C.lavender, border: `1px solid ${C.lavender}44`, borderRadius: 10, padding: "10px", cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily: "inherit" }}
        >
          Start Eye Reset Exercise
        </button>
      </Card>

      {/* Quick Actions */}
      <Card>
        <h3 style={{ color: C.textPrimary, fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Quick Actions</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {QUICK_ACTIONS.map((a) => (
            <button
              key={a.label}
              onClick={() => openModal(a.modal)}
              style={{ display: "flex", alignItems: "center", gap: 12, background: a.color + "15", border: `1px solid ${a.color}33`, borderRadius: 12, padding: "12px 16px", cursor: "pointer", textAlign: "left", transition: "all 0.2s", fontFamily: "inherit" }}
            >
              <span style={{ fontSize: 20 }}>{a.icon}</span>
              <span style={{ color: C.textPrimary, fontSize: 14, fontWeight: 600 }}>{a.label}</span>
              <span style={{ marginLeft: "auto", color: a.color }}>→</span>
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
