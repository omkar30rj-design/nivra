"use client";
import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { COLORS as C } from "@/lib/constants";

const PHASES = ["inhale", "hold", "exhale", "hold2"] as const;
type Phase = typeof PHASES[number];
const PHASE_LABELS: Record<Phase, string> = { inhale: "Inhale", hold: "Hold", exhale: "Exhale", hold2: "Hold" };
const PHASE_DURATION = 4;
const TOTAL_CYCLES = 4;

export function BreathingModal({ onClose }: { onClose: () => void }) {
  const [phase, setPhase] = useState<Phase>("inhale");
  const [count, setCount] = useState(PHASE_DURATION);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (cycle >= TOTAL_CYCLES) return;
    const timer = setInterval(() => {
      setCount((c) => {
        if (c <= 1) {
          setPhase((p) => {
            const idx = PHASES.indexOf(p);
            const next = PHASES[(idx + 1) % PHASES.length];
            if (next === "inhale") setCycle((cy) => cy + 1);
            return next;
          });
          return PHASE_DURATION;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [phase, cycle]);

  const done = cycle >= TOTAL_CYCLES;
  const scale = phase === "inhale" ? 1.4 : phase === "exhale" ? 0.8 : 1.1;

  return (
    <Modal onClose={onClose} accentColor={C.teal}>
      <div style={{ fontSize: 13, color: C.textSecondary, marginBottom: 8, textAlign: "center" }}>
        Box Breathing · Cycle {Math.min(cycle + 1, TOTAL_CYCLES)} of {TOTAL_CYCLES}
      </div>
      <h2 style={{ color: C.textPrimary, fontSize: 22, marginBottom: 32, textAlign: "center" }}>
        🌬️ Breathing Reset
      </h2>

      {done ? (
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 60, marginBottom: 16 }}>✨</div>
          <p style={{ color: C.green, fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Well done!</p>
          <p style={{ color: C.textSecondary, marginBottom: 24 }}>Your nervous system has been reset.</p>
          <button onClick={onClose} style={{ background: C.teal, color: "#fff", border: "none", borderRadius: 12, padding: "12px 32px", cursor: "pointer", fontWeight: 700, fontFamily: "inherit" }}>
            Done ✓
          </button>
        </div>
      ) : (
        <>
          <div style={{ position: "relative", width: 160, height: 160, margin: "0 auto 24px" }}>
            <div
              style={{
                position: "absolute", inset: 0, borderRadius: "50%",
                background: `radial-gradient(circle, ${C.teal}33, ${C.teal}11)`,
                border: `2px solid ${C.teal}`,
                transform: `scale(${scale})`,
                transition: "transform 1s ease-in-out",
                boxShadow: `0 0 40px ${C.teal}44`,
              }}
            />
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <div style={{ fontSize: 36, fontWeight: 800, color: C.teal }}>{count}</div>
              <div style={{ fontSize: 14, color: C.textSecondary }}>{PHASE_LABELS[phase]}</div>
            </div>
          </div>
          <p style={{ color: C.textTertiary, fontSize: 13, textAlign: "center" }}>
            Breathe in 4 · Hold · Breathe out 4 · Hold
          </p>
          <button onClick={onClose} style={{ marginTop: 20, display: "block", margin: "20px auto 0", background: "transparent", color: C.textSecondary, border: `1px solid ${C.border}`, borderRadius: 10, padding: "8px 20px", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>
            Exit
          </button>
        </>
      )}
    </Modal>
  );
}
