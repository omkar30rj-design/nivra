"use client";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { COLORS as C, THERAPY_TOOLS } from "@/lib/constants";
import type { ModalType } from "@/types";

interface TherapyPageProps {
  openModal: (m: ModalType) => void;
}

export function TherapyPage({ openModal }: TherapyPageProps) {
  return (
    <div>
      {/* AI Recommendation */}
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            background: `linear-gradient(135deg, ${C.accent}22, ${C.teal}11)`,
            border: `1px solid ${C.accent}33`,
            borderRadius: 16, padding: 20,
          }}
        >
          <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
            <div style={{ fontSize: 28 }}>🤖</div>
            <div>
              <h3 style={{ color: C.textPrimary, fontSize: 15, fontWeight: 700, marginBottom: 4 }}>
                AI Therapy Recommendation
              </h3>
              <p style={{ color: C.textSecondary, fontSize: 14, lineHeight: 1.6 }}>
                Based on your elevated burnout risk and late-night screen patterns,{" "}
                <strong style={{ color: C.accent }}>Box Breathing</strong> is recommended right now.
                Your cortisol indicators suggest an active stress response.
              </p>
              <button
                onClick={() => openModal("breathing")}
                style={{ marginTop: 12, background: C.accent, color: "#fff", border: "none", borderRadius: 10, padding: "8px 20px", cursor: "pointer", fontSize: 13, fontWeight: 700, fontFamily: "inherit" }}
              >
                Start Now →
              </button>
            </div>
          </div>
        </div>
      </div>

      <h3 style={{ color: C.textPrimary, fontSize: 16, fontWeight: 700, marginBottom: 14 }}>
        All Therapy Tools
      </h3>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
        {THERAPY_TOOLS.map((tool) => (
          <Card key={tool.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div
                style={{
                  width: 48, height: 48, borderRadius: 14,
                  background: tool.color + "22", border: `1px solid ${tool.color}44`,
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
                }}
              >
                {tool.icon}
              </div>
              <Badge color={tool.color}>{tool.duration}</Badge>
            </div>
            <h3 style={{ color: C.textPrimary, fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{tool.name}</h3>
            <p style={{ color: C.textSecondary, fontSize: 13, marginBottom: 16 }}>{tool.desc}</p>
            <button
              onClick={() => openModal(tool.id)}
              style={{ width: "100%", background: tool.color + "22", color: tool.color, border: `1px solid ${tool.color}44`, borderRadius: 10, padding: "10px", cursor: "pointer", fontWeight: 700, fontSize: 14, fontFamily: "inherit" }}
            >
              Begin Session
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}
