"use client";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { COLORS as C } from "@/lib/constants";
import { useTimer } from "@/hooks/useTimer";

const STEPS = [
  { label: "Look FAR away",  hint: "Focus on something 20 feet away",    icon: "🔭", color: "#A78BFA" },
  { label: "Blink slowly",   hint: "Blink 10 times, gently and fully",   icon: "👁️",  color: "#06B6D4" },
  { label: "Look NEAR",      hint: "Focus on your fingertip up close",   icon: "🔍", color: "#7C6EFA" },
  { label: "Close & Rest",   hint: "Close your eyes and breathe deeply", icon: "😌", color: "#10B981" },
];
const STEP_DURATION = 20;

export function EyeRelaxationModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);

  const { seconds } = useTimer(STEP_DURATION, () => {
    if (step < STEPS.length - 1) setStep((s) => s + 1);
    else onClose();
  });

  const s = STEPS[step];

  return (
    <Modal onClose={onClose} accentColor={s.color} maxWidth={380}>
      <div style={{ fontSize: 13, color: C.textSecondary, marginBottom: 8, textAlign: "center" }}>
        Eye Reset · Step {step + 1} of {STEPS.length}
      </div>
      <div style={{ fontSize: 64, marginBottom: 16, textAlign: "center" }}>{s.icon}</div>
      <h2 style={{ color: s.color, fontSize: 22, marginBottom: 8, textAlign: "center" }}>{s.label}</h2>
      <p style={{ color: C.textSecondary, marginBottom: 28, textAlign: "center" }}>{s.hint}</p>
      <div style={{ fontSize: 48, fontWeight: 800, color: s.color, marginBottom: 20, textAlign: "center" }}>
        {seconds}s
      </div>
      <div style={{ background: C.border, borderRadius: 8, height: 6, overflow: "hidden" }}>
        <div
          style={{
            background: s.color, height: "100%",
            width: `${(seconds / STEP_DURATION) * 100}%`,
            transition: "width 1s linear", borderRadius: 8,
          }}
        />
      </div>
      <button
        onClick={onClose}
        style={{ marginTop: 20, display: "block", margin: "20px auto 0", background: "transparent", color: C.textSecondary, border: `1px solid ${C.border}`, borderRadius: 10, padding: "8px 20px", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}
      >
        Skip
      </button>
    </Modal>
  );
}
