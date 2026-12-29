export const THEME_NAMES = ["light", "dark", "contrast"] as const;
export const ACCENT_NAMES = ["tomato", "cobalt", "emerald", "violet"] as const;
export const ACCENT_SWATCHES: Record<AccentName, string> = {
  tomato: "#ef5b45",
  cobalt: "#3569e8",
  emerald: "#16866b",
  violet: "#8256d8",
};

export const DENSITIES = ["compact", "comfortable"] as const;
export const RADII = ["sharp", "rounded", "pill"] as const;

export type ThemeName = (typeof THEME_NAMES)[number];
export type AccentName = (typeof ACCENT_NAMES)[number];
export type Density = (typeof DENSITIES)[number];
export type Radius = (typeof RADII)[number];

export interface ThemeSettings {
  theme: ThemeName;
  accent: AccentName;
  density: Density;
  radius: Radius;
  motion: boolean;
}

export type ThemeSettingsPatch = Partial<ThemeSettings>;

export const DEFAULT_THEME_SETTINGS: ThemeSettings = {
  theme: "light",
  accent: "tomato",
  density: "comfortable",
  radius: "rounded",
  motion: true,
};

export const STORAGE_KEY = "with-goober:theme-settings";

const themes: Record<ThemeName, Record<string, string>> = {
  light: {
    "--page": "#f3f0e9",
    "--surface": "#fffdf8",
    "--surface-muted": "#e9e4da",
    "--text": "#25241f",
    "--muted": "#69655c",
    "--border": "#d5cfc2",
    "--code-bg": "#202227",
    "--code-text": "#f6f2e9",
    "--shadow": "0 18px 45px rgba(55, 48, 35, 0.12)",
  },
  dark: {
    "--page": "#15171a",
    "--surface": "#202327",
    "--surface-muted": "#2b3035",
    "--text": "#f4f1e9",
    "--muted": "#aaa79f",
    "--border": "#3b4148",
    "--code-bg": "#0d0f11",
    "--code-text": "#f4f1e9",
    "--shadow": "0 18px 45px rgba(0, 0, 0, 0.28)",
  },
  contrast: {
    "--page": "#000000",
    "--surface": "#090909",
    "--surface-muted": "#202020",
    "--text": "#ffffff",
    "--muted": "#e6e6e6",
    "--border": "#ffffff",
    "--code-bg": "#000000",
    "--code-text": "#ffffff",
    "--shadow": "none",
  },
};

const accents: Record<AccentName, Record<string, string>> = {
  tomato: { "--accent": "#ef5b45", "--accent-soft": "rgba(239, 91, 69, 0.16)" },
  cobalt: { "--accent": "#3569e8", "--accent-soft": "rgba(53, 105, 232, 0.16)" },
  emerald: { "--accent": "#16866b", "--accent-soft": "rgba(22, 134, 107, 0.16)" },
  violet: { "--accent": "#8256d8", "--accent-soft": "rgba(130, 86, 216, 0.16)" },
};

const accentTextColors: Record<ThemeName, Record<AccentName, string>> = {
  light: {
    tomato: "#b13b2e",
    cobalt: "#2854c7",
    emerald: "#0c6954",
    violet: "#6840b8",
  },
  dark: {
    tomato: "#ff8f7d",
    cobalt: "#93b0ff",
    emerald: "#62d4b4",
    violet: "#c0a5ff",
  },
  contrast: {
    tomato: "#ff8f7d",
    cobalt: "#93b0ff",
    emerald: "#62d4b4",
    violet: "#c0a5ff",
  },
};

const onAccentColors: Record<ThemeName, Record<AccentName, string>> = {
  light: {
    tomato: "#000000",
    cobalt: "#ffffff",
    emerald: "#ffffff",
    violet: "#ffffff",
  },
  dark: {
    tomato: "#000000",
    cobalt: "#ffffff",
    emerald: "#ffffff",
    violet: "#ffffff",
  },
  contrast: {
    tomato: "#000000",
    cobalt: "#ffffff",
    emerald: "#000000",
    violet: "#ffffff",
  },
};

const densities: Record<Density, string> = {
  compact: "0.7rem",
  comfortable: "1rem",
};

const radii: Record<Radius, string> = {
  sharp: "2px",
  rounded: "14px",
  pill: "999px",
};

function isOneOf<T extends string>(values: readonly T[], value: unknown): value is T {
  return typeof value === "string" && values.includes(value as T);
}

export function parseThemeSettings(value: unknown): ThemeSettings | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;

  const candidate = value as Record<string, unknown>;
  if (
    !isOneOf(THEME_NAMES, candidate.theme) ||
    !isOneOf(ACCENT_NAMES, candidate.accent) ||
    !isOneOf(DENSITIES, candidate.density) ||
    !isOneOf(RADII, candidate.radius) ||
    typeof candidate.motion !== "boolean"
  ) {
    return null;
  }

  return {
    theme: candidate.theme,
    accent: candidate.accent,
    density: candidate.density,
    radius: candidate.radius,
    motion: candidate.motion,
  };
}

export function mergeThemeSettings(
  current: ThemeSettings,
  patch: ThemeSettingsPatch,
): ThemeSettings {
  return parseThemeSettings({ ...current, ...patch }) ?? current;
}

export function getThemeTokens(settings: ThemeSettings): Record<string, string> {
  return {
    ...themes[settings.theme],
    ...accents[settings.accent],
    "--accent-text": accentTextColors[settings.theme][settings.accent],
    "--on-accent": onAccentColors[settings.theme][settings.accent],
    "--space-unit": densities[settings.density],
    "--radius": radii[settings.radius],
    "--motion-duration": settings.motion ? "180ms" : "0ms",
  };
}

export function getThemeSnippet(settings: ThemeSettings): string {
  return `const Card = styled('article')\`
  padding: calc(var(--space-unit) * 1.5);
  border-radius: var(--radius);
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border);
\`;

// Active tokens: ${settings.theme} / ${settings.accent}
// ${settings.density} / ${settings.radius} / motion:${settings.motion}`;
}
