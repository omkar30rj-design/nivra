"use client";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { COLORS as C, MOOD_EMOJIS, MOOD_COLORS } from "@/lib/constants";
import type { MoodEmoji } from "@/types";

interface MoodLoggerProps {
  onSave: (data: { emoji: MoodEmoji | null; color: string; energy: number }) => void;
  onClose: () => void;
}

export function MoodLogger({ onSave, onClose }: MoodLoggerProps) {
  const [selectedEmoji, setSelectedEmoji] = useState<MoodEmoji | null>(null);
  const [energy, setEnergy] = useState(50);
  const [color, setColor]   = useState(MOOD_COLORS[0]);

  const handleSave = () => {
    onSave({ emoji: selectedEmoji, color, energy });
    onClose();
  };

  return (
    <Modal onClose={onClose} accentColor={C.accent}>
      <h2 style={{ color: C.textPrimary, fontSize: 20, marginBottom: 6 }}>How are you feeling?</h2>
      <p style={{ color: C.textSecondary, fontSize: 14, marginBottom: 24 }}>No typing needed — just pick what resonates</p>

      {/* Emoji grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 24 }}>
        {MOOD_EMOJIS.map((em) => (
          <button
            key={em.e}
            onClick={() => setSelectedEmoji(em)}
            style={{ background: selectedEmoji?.e === em.e ? C.accent + "33" : C.surface, border: `2px solid ${selectedEmoji?.e === em.e ? C.accent : C.border}`, borderRadius: 12, padding: "12px 8px", cursor: "pointer", textAlign: "center", transition: "all 0.2s", fontFamily: "inherit" }}
          >
            <div style={{ fontSize: 28 }}>{em.e}</div>
            <div style={{ fontSize: 11, color: C.textSecondary, marginTop: 4 }}>{em.label}</div>
          </button>
        ))}
      </div>

      {/* Color picker */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ color: C.textSecondary, fontSize: 13, marginBottom: 10 }}>Your energy color today:</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {MOOD_COLORS.map((mc) => (
            <div
              key={mc}
              onClick={() => setColor(mc)}
              style={{ width: 32, height: 32, borderRadius: "50%", background: mc, cursor: "pointer", border: `3px solid ${color === mc ? "#fff" : "transparent"}`, transition: "border 0.2s" }}
            />
          ))}
        </div>
      </div>

      {/* Energy slider */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ color: C.textSecondary, fontSize: 13 }}>Energy Level</span>
          <span style={{ color: C.accent, fontSize: 13, fontWeight: 700 }}>{energy}%</span>
        </div>
        <input
          type="range" min="0" max="100" value={energy}
          onChange={(e) => setEnergy(Number(e.target.value))}
          style={{ width: "100%", accentColor: C.accent }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: C.textTertiary, marginTop: 4 }}>
          <span>Drained</span><span>Energized</span>
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={onClose} style={{ flex: 1, background: "transparent", color: C.textSecondary, border: `1px solid ${C.border}`, borderRadius: 12, padding: "12px", cursor: "pointer", fontFamily: "inherit" }}>
          Cancel
        </button>
        <button onClick={handleSave} style={{ flex: 2, background: C.accent, color: "#fff", border: "none", borderRadius: 12, padding: "12px", cursor: "pointer", fontWeight: 700, fontFamily: "inherit" }}>
          Log Mood ✓
        </button>
      </div>
    </Modal>
  );
}
