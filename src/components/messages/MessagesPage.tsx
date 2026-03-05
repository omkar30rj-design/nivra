"use client";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { COLORS as C, FUTURE_MESSAGES } from "@/lib/constants";
import type { ModalType } from "@/types";

interface MessagesPageProps {
  openModal: (m: ModalType) => void;
}

export function MessagesPage({ openModal }: MessagesPageProps) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h2 style={{ color: C.textPrimary, fontSize: 20, fontWeight: 700 }}>Future-You Messages 💌</h2>
          <p style={{ color: C.textSecondary, fontSize: 14 }}>Notes from your calmer self</p>
        </div>
        <button
          onClick={() => openModal("future")}
          style={{ background: C.lavender, color: "#fff", border: "none", borderRadius: 12, padding: "10px 20px", cursor: "pointer", fontWeight: 700, fontSize: 14, fontFamily: "inherit" }}
        >
          + Write Message
        </button>
      </div>

      {/* Featured message */}
      <div
        style={{
          background: `linear-gradient(135deg, ${C.lavender}22, ${C.accent}11)`,
          border: `1px solid ${C.lavender}33`,
          borderRadius: 16, padding: 24, marginBottom: 24,
        }}
      >
        <div style={{ fontSize: 24, marginBottom: 8 }}>💌</div>
        <h3 style={{ color: C.lavender, fontSize: 16, fontWeight: 700, marginBottom: 8 }}>
          A message from past you · 2 weeks ago
        </h3>
        <p style={{ color: C.textSecondary, lineHeight: 1.7, fontStyle: "italic" }}>
          &ldquo;{FUTURE_MESSAGES[0].content}&rdquo;
        </p>
        <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
          <Badge color={C.lavender}>Calm mood</Badge>
          <Badge color={C.green}>High energy day</Badge>
        </div>
      </div>

      <h3 style={{ color: C.textPrimary, fontSize: 16, fontWeight: 700, marginBottom: 14 }}>All Messages</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {FUTURE_MESSAGES.map((m) => (
          <Card key={m.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span style={{ color: C.textTertiary, fontSize: 13 }}>{m.date}</span>
              <Badge color={C.green}>{m.mood}</Badge>
            </div>
            <p style={{ color: C.textSecondary, fontSize: 14, lineHeight: 1.6, fontStyle: "italic" }}>
              &ldquo;{m.content}&rdquo;
            </p>
          </Card>
        ))}
      </div>

      {FUTURE_MESSAGES.length === 0 && (
        <div style={{ textAlign: "center", padding: "40px 0" }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>💌</div>
          <p style={{ color: C.textSecondary, marginBottom: 16 }}>No messages yet. Write one during a calm moment.</p>
          <button onClick={() => openModal("future")} style={{ background: C.lavender, color: "#fff", border: "none", borderRadius: 12, padding: "12px 24px", cursor: "pointer", fontWeight: 700, fontFamily: "inherit" }}>
            Write your first message
          </button>
        </div>
      )}
    </div>
  );
}
