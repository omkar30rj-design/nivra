"use client";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Card } from "@/components/ui/Card";
import { COLORS as C, MOOD_HISTORY } from "@/lib/constants";
import type { MoodEntry, ModalType } from "@/types";

interface MoodPageProps {
  moodLog: MoodEntry[];
  openModal: (m: ModalType) => void;
}

export function MoodPage({ moodLog, openModal }: MoodPageProps) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h2 style={{ color: C.textPrimary, fontSize: 20, fontWeight: 700 }}>Mood Tracker</h2>
          <p style={{ color: C.textSecondary, fontSize: 14 }}>Your emotional landscape over time</p>
        </div>
        <button
          onClick={() => openModal("mood")}
          style={{ background: C.accent, color: "#fff", border: "none", borderRadius: 12, padding: "10px 20px", cursor: "pointer", fontWeight: 700, fontSize: 14, fontFamily: "inherit" }}
        >
          + Log Mood
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
        {/* Mood chart */}
        <Card>
          <h3 style={{ color: C.textPrimary, fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Mood This Week</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={MOOD_HISTORY}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="day" tick={{ fill: C.textTertiary, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide domain={[0, 100]} />
              <Tooltip contentStyle={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, fontSize: 12 }} labelStyle={{ color: C.textPrimary }} />
              <Line type="monotone" dataKey="mood"   stroke={C.accent} strokeWidth={2.5} dot={{ fill: C.accent, r: 4 }} name="Mood" />
              <Line type="monotone" dataKey="energy" stroke={C.teal}   strokeWidth={2.5} dot={{ fill: C.teal,   r: 4 }} name="Energy" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Mood log */}
        <Card>
          <h3 style={{ color: C.textPrimary, fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Mood Log</h3>
          {moodLog.length === 0 ? (
            <div style={{ textAlign: "center", padding: "30px 0" }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>🎨</div>
              <p style={{ color: C.textSecondary, fontSize: 14 }}>No moods logged yet.</p>
              <button
                onClick={() => openModal("mood")}
                style={{ marginTop: 12, background: C.accent + "22", color: C.accent, border: `1px solid ${C.accent}44`, borderRadius: 10, padding: "8px 18px", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}
              >
                Log First Mood
              </button>
            </div>
          ) : (
            moodLog.map((m) => (
              <div key={m.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: `1px solid ${C.border}` }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: m.color + "44", border: `2px solid ${m.color}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
                  {m.emoji?.e ?? "😊"}
                </div>
                <div>
                  <div style={{ color: C.textPrimary, fontSize: 14, fontWeight: 600 }}>{m.emoji?.label ?? "Good"}</div>
                  <div style={{ color: C.textTertiary, fontSize: 12 }}>Energy: {m.energy}%</div>
                </div>
                <div style={{ marginLeft: "auto", width: 8, height: 8, borderRadius: "50%", background: m.color }} />
              </div>
            ))
          )}
        </Card>

        {/* Patterns */}
        <Card>
          <h3 style={{ color: C.textPrimary, fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Mood Patterns</h3>
          {[
            { label: "Best mood time",  value: "Saturday mornings",  icon: "🌞" },
            { label: "Lowest energy",   value: "Wednesday evenings", icon: "📉" },
            { label: "Stress peak",     value: "Tuesdays, 3–5 PM",   icon: "⚡" },
            { label: "Recovery rate",   value: "48 hrs after stress", icon: "💚" },
          ].map((p) => (
            <div key={p.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${C.border}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 16 }}>{p.icon}</span>
                <span style={{ color: C.textSecondary, fontSize: 13 }}>{p.label}</span>
              </div>
              <span style={{ color: C.textPrimary, fontSize: 13, fontWeight: 600 }}>{p.value}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
