"use client";
import { TABS, COLORS as C } from "@/lib/constants";
import type { TabId } from "@/lib/constants";
import { useAuth } from "@/context/AuthContext";

interface SidebarProps {
  activeTab: TabId;
  setActiveTab: (t: TabId) => void;
  burnoutRisk: number;
  onExit: () => void;
}

export function Sidebar({ activeTab, setActiveTab, burnoutRisk, onExit }: SidebarProps) {
  const { user } = useAuth();
  const initials = user?.name ? user.name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2) : "U";
  return (
    <div
      style={{
        width: 220,
        background: C.surface,
        borderRight: `1px solid ${C.border}`,
        display: "flex",
        flexDirection: "column",
        padding: "20px 0",
        flexShrink: 0,
        position: "sticky",
        top: 0,
        height: "100vh",
      }}
    >
      {/* Logo */}
      <div style={{ padding: "0 20px 20px", borderBottom: `1px solid ${C.border}` }}>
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
          <span style={{ fontSize: 18, fontWeight: 800, letterSpacing: -0.5, color: C.textPrimary }}>
            Nivra
          </span>
        </div>
        {/* Risk alert pill */}
        <div
          style={{
            marginTop: 12, background: C.rose + "22",
            border: `1px solid ${C.rose}33`, borderRadius: 10,
            padding: "8px 12px", display: "flex", alignItems: "center", gap: 8,
          }}
        >
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.rose }} />
          <span style={{ fontSize: 12, color: C.rose }}>Burnout risk: {burnoutRisk}%</span>
        </div>
      </div>

      {/* Nav links */}
      <nav style={{ flex: 1, padding: "12px 0" }}>
        {TABS.map(({ id, icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "11px 20px",
              background: activeTab === id ? C.accent + "22" : "transparent",
              borderLeft: activeTab === id ? `3px solid ${C.accent}` : "3px solid transparent",
              border: "none",
              borderRight: "none",
              cursor: "pointer",
              color: activeTab === id ? C.accent : C.textSecondary,
              fontSize: 14,
              fontWeight: activeTab === id ? 700 : 400,
              transition: "all 0.15s",
              textAlign: "left",
              fontFamily: "inherit",
            }}
          >
            <span style={{ fontSize: 16 }}>{icon}</span>
            {id}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div style={{ padding: "12px 20px", borderTop: `1px solid ${C.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 36, height: 36, borderRadius: 10, flexShrink: 0,
              background: `linear-gradient(135deg, ${C.accent}, ${C.teal})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 13, fontWeight: 800, color: "#fff",
            }}
          >
            {initials}
          </div>
          <div style={{ overflow: "hidden" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.textPrimary, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {user?.name ?? "Student"}
            </div>
            <div style={{ fontSize: 11, color: C.textTertiary, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {user?.email ?? ""}
            </div>
          </div>
        </div>
        <button
          onClick={onExit}
          style={{
            marginTop: 10, width: "100%", background: "transparent",
            color: C.textTertiary, border: `1px solid ${C.border}`,
            borderRadius: 8, padding: "7px", cursor: "pointer", fontSize: 12, fontFamily: "inherit",
          }}
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}
