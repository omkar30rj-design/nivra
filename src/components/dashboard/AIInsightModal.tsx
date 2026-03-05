"use client";
import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { COLORS as C } from "@/lib/constants";

interface AIInsightModalProps {
  onClose: () => void;
  burnoutRisk: number;
}

export function AIInsightModal({ onClose, burnoutRisk }: AIInsightModalProps) {
  const [loading, setLoading] = useState(true);
  const [insight, setInsight] = useState("");

  useEffect(() => {
    // Simulate AI analysis (replace with real API call in production)
    const timer = setTimeout(() => {
      setInsight(generateInsight(burnoutRisk));
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, [burnoutRisk]);

  return (
    <Modal onClose={onClose} accentColor={C.accent}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <div style={{ width: 40, height: 40, borderRadius: 12, background: C.accent + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🤖</div>
        <div>
          <h2 style={{ color: C.textPrimary, fontSize: 18, margin: 0 }}>AI Health Analysis</h2>
          <p style={{ color: C.textSecondary, fontSize: 12, margin: 0 }}>Powered by behavioral pattern recognition</p>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "40px 0" }}>
          <div
            style={{
              width: 40, height: 40, border: `3px solid ${C.accent}33`,
              borderTop: `3px solid ${C.accent}`, borderRadius: "50%",
              margin: "0 auto 16px", animation: "spin 1s linear infinite",
            }}
          />
          <p style={{ color: C.textSecondary }}>Analyzing your patterns...</p>
        </div>
      ) : (
        <>
          <div
            style={{
              background: C.surface, borderRadius: 14, padding: 18,
              lineHeight: 1.7, color: C.textSecondary, fontSize: 14,
              whiteSpace: "pre-line", marginBottom: 20,
            }}
          >
            {insight}
          </div>
          <button
            onClick={onClose}
            style={{ background: C.accent, color: "#fff", border: "none", borderRadius: 12, padding: "12px 32px", cursor: "pointer", fontWeight: 700, width: "100%", fontFamily: "inherit" }}
          >
            Got it, thanks!
          </button>
        </>
      )}
    </Modal>
  );
}

function generateInsight(risk: number): string {
  if (risk > 70) {
    return `Based on your behavioral patterns this week, your burnout risk is elevated at ${risk}%. Key drivers include late-night screen activity peaking after 11 PM (4 out of 7 nights), frequent app switching averaging 8 apps per minute, and a 23% drop in focused work sessions.\n\n💡 Recommended: Start a digital sunset at 10 PM. Your data shows this single change could reduce your stress score by ~30%. Try Box Breathing before sleep for 3 nights and watch how your mood trends shift.`;
  }
  if (risk > 45) {
    return `Your stress signals are moderate this week at ${risk}% burnout risk. Your mood recovers well on weekends — a strong sign that rest genuinely helps you recover.\n\n💡 Recommended: Protect your weekend recovery time. Try one screen-free morning per week to see how it affects your Monday energy.`;
  }
  return `Great news — your burnout risk is low at ${risk}%! Your sleep patterns and mood trends look healthy this week. Your current routine is working.\n\n💡 Tip: You're in a great window to build a new habit. Consider adding a 5-minute journaling practice — research shows it strengthens your emotional resilience for harder weeks ahead.`;
}
