import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";
import { extractCss } from "@/lib/goober";

afterEach(() => {
  cleanup();
  extractCss();
  window.localStorage.clear();
  vi.restoreAllMocks();
});
