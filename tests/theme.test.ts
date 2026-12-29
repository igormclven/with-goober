import { describe, expect, it } from "vitest";
import {
  ACCENT_NAMES,
  DEFAULT_THEME_SETTINGS,
  THEME_NAMES,
  getThemeSnippet,
  getThemeTokens,
  mergeThemeSettings,
  parseThemeSettings,
} from "@/lib/theme";

describe("theme settings", () => {
  it("parses a complete valid settings object", () => {
    expect(
      parseThemeSettings({
        theme: "dark",
        accent: "cobalt",
        density: "compact",
        radius: "pill",
        motion: false,
      }),
    ).toEqual({
      theme: "dark",
      accent: "cobalt",
      density: "compact",
      radius: "pill",
      motion: false,
    });
  });

  it("rejects malformed and partial settings", () => {
    expect(parseThemeSettings(null)).toBeNull();
    expect(parseThemeSettings([])).toBeNull();
    expect(parseThemeSettings({ ...DEFAULT_THEME_SETTINGS, theme: "neon" })).toBeNull();
    expect(parseThemeSettings({ theme: "dark" })).toBeNull();
    expect(parseThemeSettings({ ...DEFAULT_THEME_SETTINGS, motion: "yes" })).toBeNull();
  });

  it("merges valid patches and ignores invalid ones", () => {
    expect(mergeThemeSettings(DEFAULT_THEME_SETTINGS, { theme: "dark" })).toEqual({
      ...DEFAULT_THEME_SETTINGS,
      theme: "dark",
    });
    expect(
      mergeThemeSettings(DEFAULT_THEME_SETTINGS, {
        accent: "invalid" as "tomato",
      }),
    ).toEqual(DEFAULT_THEME_SETTINGS);
  });

  it("maps settings to complete CSS token sets", () => {
    const tokens = getThemeTokens({
      theme: "contrast",
      accent: "emerald",
      density: "compact",
      radius: "sharp",
      motion: false,
    });

    expect(tokens).toMatchObject({
      "--page": "#000000",
      "--accent": "#16866b",
      "--accent-text": "#62d4b4",
      "--on-accent": "#000000",
      "--space-unit": "0.7rem",
      "--radius": "2px",
      "--motion-duration": "0ms",
    });
    expect(Object.keys(tokens)).toHaveLength(16);
  });

  it("meets WCAG AA contrast for every theme and accent", () => {
    for (const theme of THEME_NAMES) {
      for (const accent of ACCENT_NAMES) {
        const tokens = getThemeTokens({ ...DEFAULT_THEME_SETTINGS, theme, accent });

        for (const background of ["--page", "--surface", "--surface-muted"]) {
          expect(
            contrastRatio(tokens["--accent-text"], tokens[background]),
            `${theme}/${accent} accent text on ${background}`,
          ).toBeGreaterThanOrEqual(4.5);
        }

        expect(
          contrastRatio(tokens["--on-accent"], tokens["--accent"]),
          `${theme}/${accent} button label`,
        ).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it("includes the active token names in the generated snippet", () => {
    const snippet = getThemeSnippet({
      theme: "dark",
      accent: "violet",
      density: "comfortable",
      radius: "rounded",
      motion: false,
    });

    expect(snippet).toContain("styled('article')");
    expect(snippet).toContain("var(--space-unit)");
    expect(snippet).toContain("dark / violet");
    expect(snippet).toContain("motion:false");
  });
});

function contrastRatio(foreground: string, background: string): number {
  const foregroundLuminance = relativeLuminance(foreground);
  const backgroundLuminance = relativeLuminance(background);
  const lighter = Math.max(foregroundLuminance, backgroundLuminance);
  const darker = Math.min(foregroundLuminance, backgroundLuminance);

  return (lighter + 0.05) / (darker + 0.05);
}

function relativeLuminance(hex: string): number {
  const channels = hex
    .slice(1)
    .match(/../g)
    ?.map((channel) => Number.parseInt(channel, 16) / 255);

  if (!channels || channels.length !== 3) {
    throw new Error(`Unsupported color: ${hex}`);
  }

  const [red, green, blue] = channels.map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
  );

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}
