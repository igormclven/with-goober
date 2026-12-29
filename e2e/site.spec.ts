import { expect, test } from "@playwright/test";

test("ships Goober rules in the server-rendered HTML", async ({ request }) => {
  const response = await request.get("/");
  expect(response.ok()).toBeTruthy();

  const html = await response.text();
  const styles = [...html.matchAll(/<style[^>]*data-goober-ssr=""[^>]*>([\s\S]*?)<\/style>/g)];
  const css = styles.map((match) => match[1]).join("\n");

  expect(html).toContain("Small library.");
  expect(html.match(/id="_goober"/g) ?? []).toHaveLength(1);
  expect(styles.length).toBeGreaterThan(0);
  expect(css.length).toBeGreaterThan(5_000);
  expect(css).toContain("var(--accent)");
  expect(css).toContain("var(--accent-text)");
  expect(css).toContain("var(--space-unit)");
  expect(css).toContain("@keyframes");
});

test("renders without console or hydration errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/");

  await expect(page.getByRole("heading", { name: /Small library/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Make it yours" })).toBeVisible();
  expect(errors).toEqual([]);
});

test("exposes a keyboard skip link to the controls", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");

  const skipLink = page.getByRole("link", { name: "Skip to controls" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();

  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#controls$/);
  await expect(page.locator("#controls")).toBeFocused();
});

test("renders a branded 404 with server-rendered Goober styles", async ({ request }) => {
  const response = await request.get("/this-route-does-not-exist");
  expect(response.status()).toBe(404);

  const html = await response.text();
  expect(html).toContain("This component does not exist.");
  expect(html).toContain("data-goober-ssr");
});

test("updates and restores theme preferences", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Dark" }).click();
  await page.getByRole("button", { name: "Cobalt accent" }).click();
  await page.getByRole("button", { name: "Compact" }).click();
  await page.getByRole("button", { name: "Pill" }).click();
  await page.getByRole("switch", { name: "Motion" }).click();

  await expect(page.locator("[data-theme]")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("switch", { name: "Motion" })).toHaveAttribute(
    "aria-checked",
    "false",
  );
  await expect
    .poll(() =>
      page.evaluate(() => JSON.parse(localStorage.getItem("with-goober:theme-settings") ?? "{}")),
    )
    .toMatchObject({ theme: "dark", accent: "cobalt", density: "compact", radius: "pill" });

  await page.reload();
  await expect(page.getByRole("button", { name: "Dark" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("[data-theme]")).toHaveAttribute("data-theme", "dark");

  await page.getByRole("button", { name: "Reset preferences" }).click();
  await expect(page.locator("[data-theme]")).toHaveAttribute("data-theme", "light");
});

test("supports the interactive component gallery", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "Primary action" }).click();
  await page.getByRole("button", { name: "Primary action" }).click();
  await expect(page.getByText(/clicked 2 times/)).toBeVisible();

  await page.getByLabel("Your name").fill("Grace");
  await expect(page.getByLabel("Your name")).toHaveValue("Grace");

  await page.getByRole("switch", { name: "Notifications" }).click();
  await expect(page.getByText("Paused for this demo.")).toBeVisible();
});

test("fits a 375px viewport without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");

  const sizes = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));

  expect(sizes.scrollWidth).toBeLessThanOrEqual(sizes.clientWidth);
  await expect(page.getByRole("heading", { name: "Make it yours" })).toBeVisible();
});

test("respects reduced-motion preferences", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const duration = await page
    .getByRole("button", { name: "Primary action" })
    .evaluate((element) => getComputedStyle(element).transitionDuration);

  expect(Number.parseFloat(duration)).toBeLessThan(0.001);
});
