"use client";
import { useState, useCallback } from "react";
import { uid } from "@/lib/utils";
import type { MoodEntry, MoodEmoji } from "@/types";

export function useMood() {
  const [moodLog, setMoodLog] = useState<MoodEntry[]>([]);

  const addMood = useCallback(
    (data: { emoji: MoodEmoji | null; color: string; energy: number }) => {
      const entry: MoodEntry = {
        id: uid(),
        emoji: data.emoji,
        color: data.color,
        energy: data.energy,
        timestamp: new Date().toISOString(),
      };
      setMoodLog((prev) => [entry, ...prev]);
    },
    []
  );

  return { moodLog, addMood };
}
