import { expect, test } from "@playwright/test";

const pages = ["/", "/about", "/camp-experience", "/parents", "/parents/faq", "/photos", "/work-at-camp", "/contact", "/winter-camp"];

// Basic accessibility checks on every page.
for (const path of pages) {
  test(`${path}: images, links, form fields and headings are accessible`, async ({ page }) => {
    await page.goto(path);
    expect(await page.getAttribute("html", "lang")).toBe("en");
    const problems = await page.evaluate(() => {
      const out: string[] = [];
      document.querySelectorAll("img").forEach((img) => { if (!img.hasAttribute("alt")) out.push(`image without alt: ${img.src}`); });
      document.querySelectorAll("a, button").forEach((el) => {
        const name = (el.getAttribute("aria-label") || el.textContent || "").trim();
        if (!name) out.push(`unnamed ${el.tagName}: ${el.outerHTML.slice(0, 80)}`);
      });
      document.querySelectorAll("input:not([type=hidden]), textarea, select").forEach((el) => {
        if (el.closest("[aria-hidden]")) return;
        if (!el.id || !document.querySelector(`label[for="${el.id}"]`)) out.push(`field without label: ${el.outerHTML.slice(0, 80)}`);
      });
      let last = 0;
      document.querySelectorAll("main h1, main h2, main h3, main h4").forEach((h) => {
        const level = Number(h.tagName[1]);
        if (level > last + 1) out.push(`heading jumps from h${last} to h${level}: ${h.textContent}`);
        last = level;
      });
      return out;
    });
    expect(problems).toEqual([]);
  });
}

test("the keyboard skip link jumps to the content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
});

// Simple speed checks: the home page stays light and loads quickly.
test("home page is light and quick", async ({ page }) => {
  let bytes = 0;
  page.on("response", async (res) => {
    if (res.url().startsWith("http://localhost")) bytes += (await res.body().catch(() => Buffer.alloc(0))).length;
  });
  await page.goto("/", { waitUntil: "load" });
  const timing = await page.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming;
    return { domReady: nav.domContentLoadedEventEnd, load: nav.loadEventEnd };
  });
  expect(bytes).toBeLessThan(900_000);
  expect(timing.domReady).toBeLessThan(2000);
});
