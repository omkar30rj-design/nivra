"use client";
import { COLORS as C } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import type { AppNotification } from "@/types";

interface TopBarProps {
  activeTab: string;
  notifications: AppNotification[];
  onLogMood: () => void;
  onClearNotifications: () => void;
}

export function TopBar({
  activeTab,
  notifications,
  onLogMood,
  onClearNotifications,
}: TopBarProps) {
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <div
      style={{
        background: C.surface,
        borderBottom: `1px solid ${C.border}`,
        padding: "14px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <div>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: C.textPrimary }}>{activeTab}</h1>
        <p style={{ fontSize: 12, color: C.textTertiary }}>{formatDate(new Date())}</p>
      </div>

      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <button
          onClick={onLogMood}
          style={{
            background: C.accent + "22", color: C.accent,
            border: `1px solid ${C.accent}44`, borderRadius: 10,
            padding: "8px 16px", cursor: "pointer", fontSize: 13,
            fontWeight: 700, fontFamily: "inherit",
          }}
        >
          + Log Mood
        </button>

        <div style={{ position: "relative" }}>
          <button
            onClick={onClearNotifications}
            style={{
              background: C.card, border: `1px solid ${C.border}`,
              borderRadius: 10, width: 38, height: 38, cursor: "pointer",
              fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            🔔
          </button>
          {unread > 0 && (
            <div
              style={{
                position: "absolute", top: -4, right: -4,
                width: 16, height: 16, background: C.rose,
                borderRadius: "50%", fontSize: 10,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#fff", fontWeight: 800,
              }}
            >
              {unread}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
