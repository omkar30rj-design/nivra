"use client";
import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { TherapyPage } from "@/components/therapy/TherapyPage";
import { MoodPage } from "@/components/mood/MoodPage";
import { InsightsPage } from "@/components/insights/InsightsPage";
import { MessagesPage } from "@/components/messages/MessagesPage";
import { SettingsPage } from "@/components/settings/SettingsPage";

// Modals
import { BreathingModal } from "@/components/therapy/BreathingModal";
import { EyeRelaxationModal } from "@/components/therapy/EyeRelaxationModal";
import { GroundingModal } from "@/components/therapy/GroundingModal";
import { MoodLogger } from "@/components/mood/MoodLogger";
import { FutureMessageModal } from "@/components/messages/FutureMessageModal";
import { AIInsightModal } from "@/components/dashboard/AIInsightModal";

import { COLORS as C } from "@/lib/constants";
import type { TabId } from "@/lib/constants";
import type { ModalType, AppNotification } from "@/types";
import { useMood } from "@/hooks/useMood";
import { useModal } from "@/hooks/useModal";

interface AppShellProps {
  onExit: () => void;
}

export default function AppShell({ onExit }: AppShellProps) {
  const [activeTab, setActiveTab] = useState<TabId>("Dashboard");
  const [burnoutRisk] = useState(67);
  const [notifications, setNotifications] = useState<AppNotification[]>([
    { id: 1, text: "Time for a 20-20-20 eye break!", time: "2 min ago", read: false },
    { id: 2, text: "Burnout risk increased to 67%",  time: "1 hr ago",  read: false },
  ]);

  const { moodLog, addMood } = useMood();
  const { modal, open, close } = useModal();

  const clearNotifications = () =>
    setNotifications((n) => n.map((x) => ({ ...x, read: true })));

  const pageProps = { burnoutRisk, moodLog, openModal: open };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: C.bg,
        color: C.textPrimary,
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        burnoutRisk={burnoutRisk}
        onExit={onExit}
      />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar
          activeTab={activeTab}
          notifications={notifications}
          onLogMood={() => open("mood")}
          onClearNotifications={clearNotifications}
        />

        <div style={{ flex: 1, padding: 24, overflowY: "auto" }}>
          {activeTab === "Dashboard" && <DashboardPage {...pageProps} />}
          {activeTab === "Therapy"   && <TherapyPage   openModal={open} />}
          {activeTab === "Mood"      && <MoodPage      moodLog={moodLog} openModal={open} />}
          {activeTab === "Insights"  && <InsightsPage  openModal={open} />}
          {activeTab === "Messages"  && <MessagesPage  openModal={open} />}
          {activeTab === "Settings"  && <SettingsPage  />}
        </div>
      </div>

      {/* ─── Modals ─── */}
      {modal === "breathing" && <BreathingModal    onClose={close} />}
      {modal === "eye"       && <EyeRelaxationModal onClose={close} />}
      {modal === "grounding" && <GroundingModal    onClose={close} />}
      {modal === "mood"      && <MoodLogger onSave={addMood} onClose={close} />}
      {modal === "future"    && <FutureMessageModal onClose={close} />}
      {modal === "ai"        && <AIInsightModal    onClose={close} burnoutRisk={burnoutRisk} />}
    </div>
  );
}
