"use client";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { COLORS as C } from "@/lib/constants";

interface AuthPageProps {
  onSuccess: () => void;
}

export default function AuthPage({ onSuccess }: AuthPageProps) {
  const { login, signup } = useAuth();

  const [mode, setMode]       = useState<"login" | "signup">("login");
  const [name, setName]       = useState("");
  const [email, setEmail]     = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError("");
    if (!email || !password) { setError("Please fill in all fields"); return; }
    if (mode === "signup" && !name) { setError("Please enter your name"); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters"); return; }

    setLoading(true);
    const err = mode === "login"
      ? await login(email, password)
      : await signup(name, email, password);
    setLoading(false);

    if (err) { setError(err); return; }
    onSuccess();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: C.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <style>{`
        @keyframes fadeIn { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        input:focus { border-color: ${C.accent} !important; outline: none; }
      `}</style>

      <div
        style={{
          width: "100%",
          maxWidth: 420,
          animation: "fadeIn 0.5s ease",
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div
            style={{
              width: 48, height: 48, borderRadius: 14,
              background: `linear-gradient(135deg, ${C.accent}, ${C.teal})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 22, margin: "0 auto 14px",
            }}
          >
            ✦
          </div>
          <h1 style={{ color: C.textPrimary, fontSize: 26, fontWeight: 800, marginBottom: 4 }}>
            Nivra
          </h1>
          <p style={{ color: C.textSecondary, fontSize: 14 }}>
            {mode === "login" ? "Welcome back 👋" : "Start your wellbeing journey ✦"}
          </p>
        </div>

        {/* Card */}
        <div
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 20,
            padding: 32,
          }}
        >
          {/* Tab switcher */}
          <div
            style={{
              display: "flex", background: C.surface,
              borderRadius: 12, padding: 4, marginBottom: 28,
            }}
          >
            {(["login", "signup"] as const).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setError(""); }}
                style={{
                  flex: 1, padding: "9px", border: "none", borderRadius: 10,
                  background: mode === m ? C.accent : "transparent",
                  color: mode === m ? "#fff" : C.textSecondary,
                  fontWeight: 700, fontSize: 14, cursor: "pointer",
                  transition: "all 0.2s", fontFamily: "inherit",
                  textTransform: "capitalize",
                }}
              >
                {m === "login" ? "Log In" : "Sign Up"}
              </button>
            ))}
          </div>

          {/* Fields */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {mode === "signup" && (
              <div>
                <label style={{ color: C.textSecondary, fontSize: 13, display: "block", marginBottom: 6 }}>
                  Your name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Arjun Sharma"
                  style={{
                    width: "100%", background: C.surface,
                    border: `1.5px solid ${C.border}`, borderRadius: 12,
                    padding: "11px 14px", color: C.textPrimary, fontSize: 14,
                    fontFamily: "inherit", boxSizing: "border-box",
                    transition: "border-color 0.2s",
                  }}
                />
              </div>
            )}

            <div>
              <label style={{ color: C.textSecondary, fontSize: 13, display: "block", marginBottom: 6 }}>
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@university.edu"
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                style={{
                  width: "100%", background: C.surface,
                  border: `1.5px solid ${C.border}`, borderRadius: 12,
                  padding: "11px 14px", color: C.textPrimary, fontSize: 14,
                  fontFamily: "inherit", boxSizing: "border-box",
                  transition: "border-color 0.2s",
                }}
              />
            </div>

            <div>
              <label style={{ color: C.textSecondary, fontSize: 13, display: "block", marginBottom: 6 }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={mode === "signup" ? "Min. 6 characters" : "Your password"}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                style={{
                  width: "100%", background: C.surface,
                  border: `1.5px solid ${C.border}`, borderRadius: 12,
                  padding: "11px 14px", color: C.textPrimary, fontSize: 14,
                  fontFamily: "inherit", boxSizing: "border-box",
                  transition: "border-color 0.2s",
                }}
              />
            </div>
          </div>

          {/* Error */}
          {error && (
            <div
              style={{
                marginTop: 14, background: C.rose + "18",
                border: `1px solid ${C.rose}44`, borderRadius: 10,
                padding: "10px 14px", color: C.rose, fontSize: 13,
              }}
            >
              ⚠ {error}
            </div>
          )}

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              marginTop: 22, width: "100%",
              background: loading
                ? C.muted
                : `linear-gradient(135deg, ${C.accent}, ${C.accentSoft})`,
              color: "#fff", border: "none", borderRadius: 12,
              padding: "14px", fontSize: 15, fontWeight: 700,
              cursor: loading ? "not-allowed" : "pointer",
              fontFamily: "inherit", transition: "opacity 0.2s",
              boxShadow: loading ? "none" : `0 4px 20px ${C.accent}44`,
            }}
          >
            {loading
              ? "Please wait..."
              : mode === "login" ? "Log In →" : "Create Account →"}
          </button>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0" }}>
            <div style={{ flex: 1, height: 1, background: C.border }} />
            <span style={{ color: C.textTertiary, fontSize: 12 }}>or</span>
            <div style={{ flex: 1, height: 1, background: C.border }} />
          </div>

          {/* Demo login */}
          <button
            onClick={() => {
              setEmail("demo@nivra.app");
              setPassword("demo123");
              setMode("login");
            }}
            style={{
              width: "100%", background: C.surface,
              color: C.textSecondary, border: `1px solid ${C.border}`,
              borderRadius: 12, padding: "12px", fontSize: 13,
              cursor: "pointer", fontFamily: "inherit",
            }}
          >
            Use demo account
          </button>
        </div>

        {/* Footer note */}
        <p style={{ textAlign: "center", color: C.textTertiary, fontSize: 12, marginTop: 20 }}>
          🔒 Your data is encrypted and never shared
        </p>
      </div>
    </div>
  );
}
