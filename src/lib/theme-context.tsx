"use client";

import { createContext, useContext } from "react";
import type { ThemeSettings, ThemeSettingsPatch } from "@/lib/theme";

export type StorageStatus = "restoring" | "saved" | "unavailable";

export interface ThemeContextValue {
  settings: ThemeSettings;
  storageStatus: StorageStatus;
  updateSettings: (patch: ThemeSettingsPatch) => void;
  resetSettings: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useTheme must be used inside ThemeProvider");
  return value;
}
