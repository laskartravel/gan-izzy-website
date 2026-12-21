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

test("the top menu links to Scholarships and CITs, and the CIT card leads to the CIT application", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/camp-experience");
  const menu = page.getByRole("navigation", { name: "Main" });
  await expect(menu.getByRole("link", { name: "Scholarships & Donations" })).toBeVisible();
  await expect(menu.getByRole("link", { name: "CITs & Work at Camp" })).toBeVisible();
  await expect(page.locator("header").getByRole("link", { name: "Register Now" })).toBeInViewport();
  await page.getByRole("link", { name: "More about CITs" }).click();
  await expect(page).toHaveURL(/\/work-at-camp#cit$/);
  await expect(page.getByRole("link", { name: "Apply to Be a CIT" })).toBeVisible();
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

// The summer countdown shows the start date from site.config.ts and counts down to it; the counting
// itself is checked in tests/time-left.test.ts.
test("the summer countdown shows the first day of camp and counts down to it", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Summer Day Camp 2027 begins")).toBeVisible();
  await expect(page.getByText("Monday, June 21, 2027")).toBeVisible();
  await expect(page.getByRole("timer")).toHaveCount(1);
});

test("each summer schedule button opens that week's schedule picture from this site", async ({ page, request }) => {
  await page.goto("/camp-experience");
  for (const [camp, file] of [["Main Camp", "main-camp"], ["Mini Gan Izzy (Ages 3–4)", "mini-gan-izzy"]]) {
    for (const week of [1, 2, 3, 4, 5]) {
      const button = page.getByRole("link", { name: `${camp} Week ${week} schedule` });
      await expect(button).toHaveAttribute("href", `/files/schedules/${file}-week-${week}.jpg`);
      const res = await request.get(`/files/schedules/${file}-week-${week}.jpg`);
      expect(res.status()).toBe(200);
      expect(res.headers()["content-type"]).toContain("image/jpeg");
    }
  }
  // Clicking a week shows its schedule right away (no download prompt).
  await page.getByRole("link", { name: "Mini Gan Izzy (Ages 3–4) Week 3 schedule" }).click();
  await expect(page).toHaveURL(/mini-gan-izzy-week-3\.jpg$/);
});

test("sitemap and robots list the site", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of pages) expect(sitemap).toContain(`https://www.ganizzy.info${path === "/" ? "" : path}<`);
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /"); // until ALLOW_INDEXING=1 on the real address
});

test("an album photo opens in a viewer that goes through the album and closes", async ({ page }) => {
  await page.goto("/photos/summer-day-camp-2026");
  await page.getByRole("button", { name: /^Open photo 1 of / }).click();
  const viewer = page.getByRole("dialog");
  await expect(viewer.getByText(/^1 of \d+$/)).toBeVisible();
  await viewer.getByRole("button", { name: "Next photo" }).click();
  await expect(viewer.getByText(/^2 of \d+$/)).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(viewer.getByText(/^1 of \d+$/)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(viewer).toHaveCount(0);
});

test("albums with only the old site's small photos don't open a viewer", async ({ page }) => {
  await page.goto("/photos/summer-day-camp-2025");
  await expect(page.getByRole("img", { name: /photo 1$/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /^Open photo/ })).toHaveCount(0);
});
