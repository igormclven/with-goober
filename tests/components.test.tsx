import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ThemeLab } from "@/components/theme-lab";
import { ThemeProvider } from "@/components/theme-provider";
import { DEFAULT_THEME_SETTINGS, STORAGE_KEY } from "@/lib/theme";

function renderLab() {
  return render(
    <ThemeProvider>
      <ThemeLab />
    </ThemeProvider>,
  );
}

describe("theme lab", () => {
  it("updates theme controls and persists the complete settings", async () => {
    const user = userEvent.setup();
    renderLab();

    expect(document.querySelector("[data-theme]")).toHaveAttribute("data-theme", "light");

    await user.click(screen.getByRole("button", { name: "Dark" }));
    await user.click(screen.getByRole("button", { name: "Cobalt accent" }));
    await user.click(screen.getByRole("button", { name: "Compact" }));
    await user.click(screen.getByRole("button", { name: "Pill" }));
    await user.click(screen.getByRole("switch", { name: "Motion" }));

    expect(document.querySelector("[data-theme]")).toHaveAttribute("data-theme", "dark");
    expect(screen.getByRole("button", { name: "Cobalt accent" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("switch", { name: "Motion" })).toHaveAttribute("aria-checked", "false");

    await waitFor(() => {
      expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}")).toEqual({
        theme: "dark",
        accent: "cobalt",
        density: "compact",
        radius: "pill",
        motion: false,
      });
    });
  });

  it("restores valid saved preferences after mount", async () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...DEFAULT_THEME_SETTINGS, theme: "contrast", accent: "emerald" }),
    );
    renderLab();

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Contrast" })).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    });
    expect(document.querySelector("[data-theme]")).toHaveAttribute("data-theme", "contrast");
  });

  it("falls back to defaults when saved settings are invalid", async () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme: "neon" }));
    renderLab();

    await waitFor(() => {
      expect(screen.getByText(/Saved in this browser/)).toBeInTheDocument();
    });
    expect(document.querySelector("[data-theme]")).toHaveAttribute("data-theme", "light");
  });

  it("replaces corrupt JSON with the default settings", async () => {
    window.localStorage.setItem(STORAGE_KEY, "{");
    renderLab();

    await waitFor(() => {
      expect(screen.getByText(/Saved in this browser/)).toBeInTheDocument();
    });
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}")).toEqual(
      DEFAULT_THEME_SETTINGS,
    );
  });

  it("keeps the lab usable when browser storage is blocked", async () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("storage blocked");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("storage blocked");
    });
    const user = userEvent.setup();
    renderLab();

    await screen.findByText(/Browser storage is unavailable/);
    await user.click(screen.getByRole("button", { name: "Dark" }));
    expect(document.querySelector("[data-theme]")).toHaveAttribute("data-theme", "dark");
  });

  it("reports when saving preferences fails", async () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("quota exceeded");
    });
    renderLab();

    await screen.findByText(/Browser storage is unavailable/);
    expect(document.querySelector("[data-theme]")).toHaveAttribute("data-theme", "light");
  });

  it("supports gallery interactions", async () => {
    const user = userEvent.setup();
    renderLab();

    await user.click(screen.getByRole("button", { name: "Primary action" }));
    await user.click(screen.getByRole("button", { name: "Primary action" }));
    expect(screen.getByText(/clicked 2 times/)).toBeInTheDocument();

    await user.type(screen.getByLabelText("Your name"), " Lovelace");
    expect(screen.getByLabelText("Your name")).toHaveValue("Ada Lovelace");

    await user.click(screen.getByRole("switch", { name: "Notifications" }));
    expect(screen.getByText("Paused for this demo.")).toBeInTheDocument();
  });

  it("copies the active snippet and reports clipboard errors", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    renderLab();

    await user.click(screen.getByRole("button", { name: "Copy code" }));
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("light / tomato"));
    expect(screen.getByText("Copied to clipboard.")).toBeInTheDocument();

    writeText.mockRejectedValueOnce(new Error("blocked"));
    await user.click(screen.getByRole("button", { name: "Copy code" }));
    expect(screen.getByText(/Clipboard access was blocked/)).toBeInTheDocument();

    Reflect.deleteProperty(navigator, "clipboard");
  });

  it("resets preferences to the documented defaults", async () => {
    const user = userEvent.setup();
    renderLab();

    await user.click(screen.getByRole("button", { name: "Dark" }));
    await user.click(screen.getByRole("button", { name: "Reset preferences" }));

    expect(document.querySelector("[data-theme]")).toHaveAttribute("data-theme", "light");
    expect(screen.getByRole("button", { name: "Tomato accent" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });
});
