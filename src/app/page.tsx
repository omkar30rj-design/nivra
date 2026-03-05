"use client";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Landing from "@/components/layout/Landing";
import AuthPage from "@/components/auth/AuthPage";
import AppShell from "@/components/layout/AppShell";

type Page = "landing" | "auth" | "app";

export default function Home() {
  const { user, logout, loading } = useAuth();
  const [page, setPage] = useState<Page>("landing");

  // Spinner while restoring session from localStorage
  if (loading) {
    return (
      <div style={{ minHeight: "100vh", background: "#0B0F1A", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <div style={{ textAlign: "center" }}>
          <div style={{ width: 40, height: 40, border: "3px solid #1E2D45", borderTop: "3px solid #7C6EFA", borderRadius: "50%", margin: "0 auto 16px", animation: "spin 1s linear infinite" }} />
          <p style={{ color: "#64748B", fontSize: 14, fontFamily: "sans-serif" }}>Loading Nivra...</p>
        </div>
      </div>
    );
  }

  // Already logged in — skip landing & auth
  if (user && page === "landing") {
    return <AppShell onExit={() => { logout(); setPage("landing"); }} />;
  }

  if (page === "landing") return <Landing onEnter={() => setPage("auth")} />;
  if (page === "auth")    return <AuthPage onSuccess={() => setPage("app")} />;

  return <AppShell onExit={() => { logout(); setPage("landing"); }} />;
}
