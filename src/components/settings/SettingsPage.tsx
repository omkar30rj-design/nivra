"use client";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { COLORS as C } from "@/lib/constants";

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <div
      onClick={onToggle}
      style={{ width: 44, height: 24, borderRadius: 12, background: on ? C.accent : C.border, position: "relative", cursor: "pointer", transition: "background 0.2s" }}
    >
      <div
        style={{ width: 18, height: 18, borderRadius: "50%", background: "#fff", position: "absolute", top: 3, left: on ? 23 : 3, transition: "left 0.2s" }}
      />
    </div>
  );
}

export function SettingsPage() {
  const [notif,     setNotif]     = useState(true);
  const [eyeRemind, setEyeRemind] = useState(true);
  const [aiInsights,setAiInsights]= useState(true);
  const [darkMode,  setDarkMode]  = useState(true);

  return (
    <div style={{ maxWidth: 600 }}>
      <h2 style={{ color: C.textPrimary, fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Settings</h2>

      {/* Profile */}
      <Card style={{ marginBottom: 16 }}>
        <h3 style={{ color: C.textPrimary, fontSize: 15, fontWeight: 700, marginBottom: 20 }}>Profile</h3>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: `linear-gradient(135deg, ${C.accent}, ${C.teal})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>
            👤
          </div>
          <div>
            <div style={{ color: C.textPrimary, fontSize: 16, fontWeight: 700 }}>Student User</div>
            <div style={{ color: C.textSecondary, fontSize: 13 }}>student@university.edu</div>
          </div>
          <button style={{ marginLeft: "auto", background: C.surface, color: C.textSecondary, border: `1px solid ${C.border}`, borderRadius: 10, padding: "8px 14px", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>
            Edit
          </button>
        </div>
      </Card>

      {/* Notifications */}
      <Card style={{ marginBottom: 16 }}>
        <h3 style={{ color: C.textPrimary, fontSize: 15, fontWeight: 700, marginBottom: 20 }}>Notifications & Reminders</h3>
        {[
          { label: "Burnout alerts",     sub: "Notify when risk exceeds 60%",                  on: notif,      toggle: () => setNotif(!notif) },
          { label: "Eye break reminders",sub: "Every 20 minutes during screen use",            on: eyeRemind,  toggle: () => setEyeRemind(!eyeRemind) },
          { label: "AI weekly insights", sub: "Behavioral pattern summary every Monday",       on: aiInsights, toggle: () => setAiInsights(!aiInsights) },
          { label: "Dark mode",          sub: "Use dark theme across the platform",            on: darkMode,   toggle: () => setDarkMode(!darkMode) },
        ].map((item) => (
          <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${C.border}` }}>
            <div>
              <div style={{ color: C.textPrimary, fontSize: 14, fontWeight: 600 }}>{item.label}</div>
              <div style={{ color: C.textTertiary, fontSize: 12, marginTop: 2 }}>{item.sub}</div>
            </div>
            <Toggle on={item.on} onToggle={item.toggle} />
          </div>
        ))}
      </Card>

      {/* Privacy */}
      <Card>
        <h3 style={{ color: C.textPrimary, fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Data & Privacy</h3>
        <p style={{ color: C.textSecondary, fontSize: 13, lineHeight: 1.6, marginBottom: 16 }}>
          All your data is encrypted and stored securely. Nivra never sells your mental health data. AI insights are anonymized and never shared with third parties.
        </p>
        <div style={{ display: "flex", gap: 10 }}>
          <button style={{ background: C.surface, color: C.textSecondary, border: `1px solid ${C.border}`, borderRadius: 10, padding: "8px 16px", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>
            Export Data
          </button>
          <button style={{ background: C.rose + "22", color: C.rose, border: `1px solid ${C.rose}44`, borderRadius: 10, padding: "8px 16px", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>
            Delete Account
          </button>
        </div>
      </Card>
    </div>
  );
}
