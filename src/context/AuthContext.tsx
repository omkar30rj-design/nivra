"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface AuthUser {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  login: (email: string, password: string) => Promise<string | null>;
  signup: (name: string, email: string, password: string) => Promise<string | null>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser]   = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Restore session from localStorage on mount
  useEffect(() => {
    try {
      const savedToken = localStorage.getItem("nivra_token");
      const savedUser  = localStorage.getItem("nivra_user");
      if (savedToken && savedUser) {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      }
    } catch {}
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<string | null> => {
    try {
      const res  = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) return data.error ?? "Login failed";

      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("nivra_token", data.token);
      localStorage.setItem("nivra_user",  JSON.stringify(data.user));
      return null; // null = no error
    } catch {
      return "Network error — please try again";
    }
  };

  const signup = async (name: string, email: string, password: string): Promise<string | null> => {
    try {
      const res  = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) return data.error ?? "Signup failed";

      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("nivra_token", data.token);
      localStorage.setItem("nivra_user",  JSON.stringify(data.user));
      return null;
    } catch {
      return "Network error — please try again";
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("nivra_token");
    localStorage.removeItem("nivra_user");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
