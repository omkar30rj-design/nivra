"use client";
import { AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { COLORS as C, DIGITAL_GUILT_INSIGHTS, MOOD_HISTORY } from "@/lib/constants";
import type { ModalType } from "@/types";

interface InsightsPageProps {
  openModal: (m: ModalType) => void;
}

export function InsightsPage({ openModal }: InsightsPageProps) {
  const chartData = MOOD_HISTORY.map((d, i) => ({ ...d, appTime: [45, 78, 92, 55, 30, 20, 40][i] }));

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h2 style={{ color: C.textPrimary, fontSize: 20, fontWeight: 700 }}>Digital Guilt Detector</h2>
          <p style={{ color: C.textSecondary, fontSize: 14 }}>Behavioral pattern analysis</p>
        </div>
        <button
          onClick={() => openModal("ai")}
          style={{ background: C.accent + "22", color: C.accent, border: `1px solid ${C.accent}44`, borderRadius: 12, padding: "10px 20px", cursor: "pointer", fontSize: 14, fontWeight: 600, fontFamily: "inherit" }}
        >
          🤖 AI Analysis
        </button>
      </div>

      {/* Insight cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 24 }}>
        {DIGITAL_GUILT_INSIGHTS.map((ins, i) => (
          <div
            key={i}
            style={{ background: C.card, border: `1px solid ${ins.severity === "high" ? C.rose + "44" : C.amber + "44"}`, borderRadius: 14, padding: "16px 20px", display: "flex", gap: 16, alignItems: "flex-start" }}
          >
            <div style={{ fontSize: 24 }}>{ins.icon}</div>
            <div style={{ flex: 1 }}>
              <p style={{ color: C.textPrimary, fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{ins.insight}</p>
              <p style={{ color: C.textTertiary, fontSize: 12 }}>{ins.time}</p>
            </div>
            <Badge color={ins.severity === "high" ? C.rose : C.amber}>{ins.severity}</Badge>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
        <Card>
          <h3 style={{ color: C.textPrimary, fontSize: 15, fontWeight: 700, marginBottom: 16 }}>App Usage vs Stress</h3>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="appGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={C.rose} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={C.rose} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="day" tick={{ fill: C.textTertiary, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, fontSize: 12 }} labelStyle={{ color: C.textPrimary }} />
              <Area type="monotone" dataKey="stress"  stroke={C.rose}  fill="url(#appGrad)" strokeWidth={2} dot={false} name="Stress" />
              <Area type="monotone" dataKey="appTime" stroke={C.amber} fill="none"          strokeWidth={2} dot={false} name="App Time" strokeDasharray="4 4" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 style={{ color: C.textPrimary, fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Top Guilt Triggers</h3>
          {[
            { app: "Instagram",      impact: "+42% stress",        color: C.rose },
            { app: "Late-night phone",impact: "+38% anxiety",       color: C.rose },
            { app: "YouTube Shorts",  impact: "+25% procrastination",color: C.amber },
            { app: "WhatsApp groups", impact: "+18% distraction",   color: C.amber },
          ].map((t) => (
            <div key={t.app} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${C.border}` }}>
              <span style={{ color: C.textSecondary, fontSize: 14 }}>{t.app}</span>
              <Badge color={t.color}>{t.impact}</Badge>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
