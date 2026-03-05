"use client";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { COLORS as C } from "@/lib/constants";

export function FutureMessageModal({ onClose }: { onClose: () => void }) {
  const [msg, setMsg]     = useState("");
  const [saved, setSaved] = useState(false);

  return (
    <Modal onClose={onClose} accentColor={C.lavender}>
      {saved ? (
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 60, marginBottom: 16 }}>💌</div>
          <h2 style={{ color: C.lavender, fontSize: 20, marginBottom: 12 }}>Message saved for future you</h2>
          <p style={{ color: C.textSecondary, marginBottom: 24 }}>We'll show this when you need it most.</p>
          <button onClick={onClose} style={{ background: C.lavender, color: "#fff", border: "none", borderRadius: 12, padding: "12px 32px", cursor: "pointer", fontWeight: 700, fontFamily: "inherit" }}>
            Close
          </button>
        </div>
      ) : (
        <>
          <div style={{ fontSize: 24, marginBottom: 8 }}>💌</div>
          <h2 style={{ color: C.textPrimary, fontSize: 20, marginBottom: 6 }}>Message to Future You</h2>
          <p style={{ color: C.textSecondary, fontSize: 14, marginBottom: 20 }}>
            Write this when you're calm. We'll show it when you're not.
          </p>
          <textarea
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder="Hey future me — right now things feel good. I want you to remember..."
            rows={5}
            style={{ width: "100%", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: "14px", color: C.textPrimary, fontSize: 14, resize: "none", outline: "none", boxSizing: "border-box", lineHeight: 1.6, fontFamily: "inherit" }}
          />
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <button onClick={onClose} style={{ flex: 1, background: "transparent", color: C.textSecondary, border: `1px solid ${C.border}`, borderRadius: 12, padding: "12px", cursor: "pointer", fontFamily: "inherit" }}>
              Cancel
            </button>
            <button
              onClick={() => msg.trim() && setSaved(true)}
              style={{ flex: 2, background: C.lavender, color: "#fff", border: "none", borderRadius: 12, padding: "12px", cursor: "pointer", fontWeight: 700, fontFamily: "inherit" }}
            >
              Save Message 💌
            </button>
          </div>
        </>
      )}
    </Modal>
  );
}
