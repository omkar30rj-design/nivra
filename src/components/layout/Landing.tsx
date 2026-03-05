"use client";
import { useState } from "react";
import { COLORS as C } from "@/lib/constants";

interface LandingProps {
  onEnter: () => void;
}

const FEATURES = [
  { icon: "🔥", title: "Burnout Prediction",    desc: "AI detects mental fatigue before it hits — from screen patterns & sleep data" },
  { icon: "🧘", title: "Micro-Therapy Engine",  desc: "60-second resets: breathing, grounding, eye relaxation, mood recalibration" },
  { icon: "🎨", title: "Non-Text Mood Tracking",desc: "Log feelings with emoji, color, or energy slider — no typing required" },
  { icon: "📱", title: "Digital Guilt Detector",desc: "Reveals patterns: 'Stress spikes after 11:30 PM social media use'" },
  { icon: "👁️", title: "Eye & Brain Health",    desc: "20-20-20 reminders, eye strain score, blue light exposure estimation" },
  { icon: "💌", title: "Future-You Messages",   desc: "Record notes when calm. See them when stressed. Your past self helps your future self." },
];

export default function Landing({ onEnter }: LandingProps) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: C.bg,
        color: C.textPrimary,
        fontFamily: "'Georgia', serif",
      }}
    >
      {/* NAV */}
      <nav
        style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "20px 40px", borderBottom: `1px solid ${C.border}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 32, height: 32, borderRadius: 10,
              background: `linear-gradient(135deg, ${C.accent}, ${C.teal})`,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
            }}
          >
            ✦
          </div>
          <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.5, fontFamily: "sans-serif" }}>
            Nivra
          </span>
        </div>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <span style={{ color: C.textSecondary, fontSize: 14, cursor: "pointer", fontFamily: "sans-serif" }}>Features</span>
          <span style={{ color: C.textSecondary, fontSize: 14, cursor: "pointer", fontFamily: "sans-serif" }}>About</span>
          <button
            onClick={onEnter}
            style={{
              background: C.accent, color: "#fff", border: "none",
              borderRadius: 10, padding: "9px 20px", cursor: "pointer",
              fontSize: 14, fontWeight: 600, fontFamily: "sans-serif",
            }}
          >
            Launch App →
          </button>
        </div>
      </nav>

      {/* HERO */}
      <div
        style={{
          maxWidth: 900, margin: "0 auto", padding: "80px 40px 60px",
          textAlign: "center", animation: "fadeIn 0.8s ease",
        }}
      >
        <div
          style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: C.accent + "22", border: `1px solid ${C.accent}44`,
            borderRadius: 20, padding: "6px 16px", marginBottom: 32,
            fontSize: 13, color: C.lavender, fontFamily: "sans-serif",
          }}
        >
          ✦ AI-Powered Mental Wellness for Students
        </div>

        <h1
          style={{
            fontSize: "clamp(36px, 6vw, 68px)", lineHeight: 1.1,
            marginBottom: 24, fontWeight: 700, letterSpacing: -2,
          }}
        >
          Your mind deserves
          <br />
          <span
            style={{
              background: `linear-gradient(135deg, ${C.accent}, ${C.teal})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            intelligent care
          </span>
        </h1>

        <p
          style={{
            fontSize: 18, color: C.textSecondary, lineHeight: 1.7,
            maxWidth: 580, margin: "0 auto 40px",
            fontFamily: "sans-serif", fontWeight: 300,
          }}
        >
          Nivra predicts burnout before it happens, offers micro-therapy in 60 seconds,
          and helps you understand your digital habits — all without judgment.
        </p>

        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={onEnter}
            style={{
              background: `linear-gradient(135deg, ${C.accent}, ${C.accentSoft})`,
              color: "#fff", border: "none", borderRadius: 14,
              padding: "16px 36px", cursor: "pointer", fontSize: 16,
              fontWeight: 700, fontFamily: "sans-serif",
              boxShadow: `0 8px 32px ${C.accent}44`,
            }}
          >
            Open Dashboard →
          </button>
          <button
            style={{
              background: "transparent", color: C.textSecondary,
              border: `1px solid ${C.border}`, borderRadius: 14,
              padding: "16px 28px", cursor: "pointer",
              fontSize: 14, fontFamily: "sans-serif",
            }}
          >
            Watch demo ▶
          </button>
        </div>

        {/* STATS */}
        <div
          style={{
            display: "flex", gap: 40, justifyContent: "center",
            marginTop: 60, flexWrap: "wrap",
          }}
        >
          {[
            ["94%", "Burnout Detection Accuracy"],
            ["60s",  "Fastest Therapy Session"],
            ["7",    "Wellness Modules"],
          ].map(([n, l]) => (
            <div key={n} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: 32, fontWeight: 800,
                  background: `linear-gradient(135deg, ${C.accent}, ${C.teal})`,
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                }}
              >
                {n}
              </div>
              <div style={{ fontSize: 13, color: C.textTertiary, fontFamily: "sans-serif", marginTop: 4 }}>
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 40px 80px" }}>
        <h2
          style={{
            textAlign: "center", fontSize: 28, marginBottom: 40,
            fontFamily: "sans-serif", fontWeight: 600, color: C.textPrimary,
          }}
        >
          Everything your wellbeing needs
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 16,
          }}
        >
          {FEATURES.map((f, i) => (
            <div
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background: hovered === i ? C.surfaceHover : C.card,
                border: `1px solid ${hovered === i ? C.accent + "44" : C.border}`,
                borderRadius: 16, padding: 24, transition: "all 0.25s",
              }}
            >
              <div style={{ fontSize: 28, marginBottom: 12 }}>{f.icon}</div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, fontFamily: "sans-serif", color: C.textPrimary }}>
                {f.title}
              </h3>
              <p style={{ fontSize: 14, color: C.textSecondary, lineHeight: 1.6, fontFamily: "sans-serif" }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div
        style={{
          background: `linear-gradient(135deg, ${C.accent}22, ${C.teal}11)`,
          border: `1px solid ${C.border}`, margin: "0 40px 60px",
          borderRadius: 24, padding: "48px 40px", textAlign: "center",
          maxWidth: 920, marginLeft: "auto", marginRight: "auto",
        }}
      >
        <h2 style={{ fontSize: 28, marginBottom: 12, fontFamily: "sans-serif" }}>
          Ready to understand your mind?
        </h2>
        <p style={{ color: C.textSecondary, marginBottom: 28, fontFamily: "sans-serif" }}>
          Free for students. No credit card. No judgment.
        </p>
        <button
          onClick={onEnter}
          style={{
            background: `linear-gradient(135deg, ${C.accent}, ${C.teal})`,
            color: "#fff", border: "none", borderRadius: 14,
            padding: "16px 40px", cursor: "pointer",
            fontSize: 16, fontWeight: 700, fontFamily: "sans-serif",
          }}
        >
          Start your wellbeing journey →
        </button>
      </div>
    </div>
  );
}
