"use client";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { COLORS as C } from "@/lib/constants";

const STEPS = [
  { n: 5, sense: "See",   color: "#06B6D4", prompt: "Name 5 things you can SEE right now" },
  { n: 4, sense: "Touch", color: "#A78BFA", prompt: "Name 4 things you can TOUCH nearby" },
  { n: 3, sense: "Hear",  color: "#7C6EFA", prompt: "Name 3 things you can HEAR right now" },
  { n: 2, sense: "Smell", color: "#10B981", prompt: "Name 2 things you can SMELL" },
  { n: 1, sense: "Taste", color: "#F59E0B", prompt: "Name 1 thing you can TASTE right now" },
];

export function GroundingModal({ onClose }: { onClose: () => void }) {
  const [step, setStep]    = useState(0);
  const [input, setInput]  = useState("");
  const [answers, setAnswers] = useState<string[]>([]);

  const done = step >= STEPS.length;
  const s    = STEPS[Math.min(step, STEPS.length - 1)];

  const addAnswer = () => {
    if (!input.trim()) return;
    const next = [...answers, input.trim()];
    setAnswers(next);
    setInput("");
    if (next.length >= s.n) {
      setTimeout(() => { setStep((st) => st + 1); setAnswers([]); }, 300);
    }
  };

  return (
    <Modal onClose={onClose} accentColor={s.color} maxWidth={420}>
      {done ? (
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 60, marginBottom: 16 }}>🌿</div>
          <h2 style={{ color: C.green, fontSize: 20, marginBottom: 12 }}>You're grounded.</h2>
          <p style={{ color: C.textSecondary, marginBottom: 24 }}>
            Your mind is anchored to the present moment. You're safe and in control.
          </p>
          <button onClick={onClose} style={{ background: C.green, color: "#fff", border: "none", borderRadius: 12, padding: "12px 32px", cursor: "pointer", fontWeight: 700, fontFamily: "inherit" }}>
            Done ✓
          </button>
        </div>
      ) : (
        <>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <span style={{ background: s.color + "22", color: s.color, border: `1px solid ${s.color}44`, padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>
              {s.n} · {s.sense}
            </span>
            <span style={{ color: C.textTertiary, fontSize: 13 }}>Step {step + 1} of 5</span>
          </div>

          <h2 style={{ color: s.color, fontSize: 17, marginBottom: 20 }}>{s.prompt}</h2>

          {answers.map((a, i) => (
            <div key={i} style={{ background: s.color + "15", border: `1px solid ${s.color}33`, borderRadius: 10, padding: "8px 14px", marginBottom: 8, color: C.textPrimary, fontSize: 14 }}>
              ✓ {a}
            </div>
          ))}

          {answers.length < s.n && (
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addAnswer()}
                placeholder={`Thing ${answers.length + 1}...`}
                style={{ flex: 1, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 14px", color: C.textPrimary, fontSize: 14, outline: "none", fontFamily: "inherit" }}
              />
              <button onClick={addAnswer} style={{ background: s.color, color: "#fff", border: "none", borderRadius: 10, padding: "10px 16px", cursor: "pointer", fontWeight: 700, fontFamily: "inherit" }}>+</button>
            </div>
          )}

          <button onClick={onClose} style={{ marginTop: 14, background: "transparent", color: C.textTertiary, border: "none", cursor: "pointer", width: "100%", fontSize: 13, fontFamily: "inherit" }}>
            Exit
          </button>
        </>
      )}
    </Modal>
  );
}
