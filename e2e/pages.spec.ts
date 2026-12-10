import { expect, test } from "@playwright/test";

const pages = ["/", "/about", "/camp-experience", "/camp-experience/mini-gan-izzy", "/winter-camp", "/parents", "/parents/faq", "/photos", "/photos/summer-day-camp-2026", "/work-at-camp", "/scholarships", "/contact", "/privacy"];
const portal = "https://gan-izzy-portal.vercel.app";

for (const path of pages) {
  test(`${path} loads with a title, one main heading and a canonical link`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page).toHaveTitle(/Gan Izzy/);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://www.ganizzy.info${path === "/" ? "" : path}`);
  });
}

test("Register Now and Parent Login are in the header on a computer", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const header = page.locator("header");
  await expect(header.getByRole("link", { name: "Register Now" })).toHaveAttribute("href", `${portal}/signup`);
  await expect(header.getByRole("link", { name: "Parent Login" })).toHaveAttribute("href", `${portal}/login`);
  await expect(page.locator("footer").getByRole("link", { name: "Staff Login" })).toHaveAttribute("href", `${portal}/login`);
  await expect(page.locator("footer").getByRole("link", { name: "Staff Applications" })).toBeVisible();
});

test("on a phone both buttons stay visible and the menu opens", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const header = page.locator("header");
  await expect(header.getByRole("link", { name: "Register Now" })).toBeVisible();
  await expect(header.getByRole("link", { name: "Parent Login" }).first()).toBeVisible();
  await header.getByRole("button", { name: "Menu" }).click();
  await page.locator("#phone-menu").getByRole("link", { name: "Parents" }).click();
  await expect(page).toHaveURL(/\/parents$/);
  await expect(page.locator("#phone-menu")).toHaveCount(0);
});

test("no page scrolls sideways on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of pages) {
    await page.goto(path);
    const extra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(extra, path).toBeLessThanOrEqual(0);
  }
});

// The summer countdown has no start date yet (site.config.ts), so it says so; the counting itself is
// checked in tests/time-left.test.ts.
test("the summer countdown says the dates are coming soon until there is a start date", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Summer Day Camp 2027 begins")).toBeVisible();
  await expect(page.getByText("Dates coming soon")).toBeVisible();
  await expect(page.getByRole("timer")).toHaveCount(0);
});

test("each summer schedule button opens its PDF from this site", async ({ page, request }) => {
  await page.goto("/camp-experience");
  const buttons = page.locator("#schedules a");
  await expect(buttons).toHaveCount(10);
  for (const href of await buttons.evaluateAll((links) => links.map((a) => a.getAttribute("href")))) {
    const res = await request.get(href!);
    expect(res.status(), href!).toBe(200);
    expect(res.headers()["content-type"], href!).toContain("pdf");
  }
});

test("sitemap and robots list the site", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of pages) expect(sitemap).toContain(`https://www.ganizzy.info${path === "/" ? "" : path}<`);
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /"); // until ALLOW_INDEXING=1 on the real address
});
