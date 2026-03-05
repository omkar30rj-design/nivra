import { type ClassValue, clsx } from "clsx";

/** Merge Tailwind + conditional class names */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/** Format date to readable string */
export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

/** Generate a simple unique ID */
export function uid(): string {
  return Math.random().toString(36).slice(2, 9);
}

/** Clamp a number between min and max */
export function clamp(val: number, min: number, max: number): number {
  return Math.min(Math.max(val, min), max);
}

/** Return color for a risk level */
export function riskColor(value: number): string {
  if (value > 70) return "#F43F5E";
  if (value > 45) return "#F59E0B";
  return "#10B981";
}

/** Return label for a risk level */
export function riskLabel(value: number): string {
  if (value > 70) return "High Risk";
  if (value > 45) return "Moderate";
  return "Low Risk";
}
