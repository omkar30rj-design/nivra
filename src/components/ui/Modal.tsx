"use client";
import React, { useEffect } from "react";
import { COLORS as C } from "@/lib/constants";

interface ModalProps {
  children: React.ReactNode;
  onClose: () => void;
  accentColor?: string;
  maxWidth?: number;
}

export function Modal({
  children,
  onClose,
  accentColor = C.accent,
  maxWidth = 440,
}: ModalProps) {
  // Close on Escape key
  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [onClose]);

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{
        position: "fixed",
        inset: 0,
        background: "#000000CC",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 100,
        padding: 16,
      }}
    >
      <div
        style={{
          background: C.card,
          borderRadius: 24,
          padding: 36,
          maxWidth,
          width: "100%",
          border: `1px solid ${accentColor}44`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
