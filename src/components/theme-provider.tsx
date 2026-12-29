"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  DEFAULT_THEME_SETTINGS,
  STORAGE_KEY,
  getThemeTokens,
  mergeThemeSettings,
  parseThemeSettings,
  type ThemeSettings,
  type ThemeSettingsPatch,
} from "@/lib/theme";
import { ThemeContext, type StorageStatus } from "@/lib/theme-context";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<ThemeSettings>(DEFAULT_THEME_SETTINGS);
  const [storageStatus, setStorageStatus] = useState<StorageStatus>("restoring");

  useEffect(() => {
    let active = true;

    queueMicrotask(() => {
      if (!active) return;

      let stored: string | null;
      try {
        stored = window.localStorage.getItem(STORAGE_KEY);
      } catch {
        setStorageStatus("unavailable");
        return;
      }

      try {
        const restored = stored ? parseThemeSettings(JSON.parse(stored)) : null;
        if (restored) setSettings(restored);
      } catch {
        setSettings(DEFAULT_THEME_SETTINGS);
      }

      setStorageStatus("saved");
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (storageStatus === "restoring") return;

    let active = true;

    queueMicrotask(() => {
      if (!active) return;

      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
        if (storageStatus !== "saved") setStorageStatus("saved");
      } catch {
        if (storageStatus !== "unavailable") setStorageStatus("unavailable");
      }
    });

    return () => {
      active = false;
    };
  }, [settings, storageStatus]);

  const updateSettings = useCallback((patch: ThemeSettingsPatch) => {
    setSettings((current) => mergeThemeSettings(current, patch));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_THEME_SETTINGS);
  }, []);

  const value = useMemo(
    () => ({ settings, storageStatus, updateSettings, resetSettings }),
    [settings, storageStatus, updateSettings, resetSettings],
  );

  return (
    <ThemeContext.Provider value={value}>
      <div
        data-theme={settings.theme}
        data-density={settings.density}
        data-motion={settings.motion ? "on" : "off"}
        style={getThemeTokens(settings)}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
