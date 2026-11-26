import { expect, test } from "@playwright/test";

const cases: [string, string][] = [
  ["/templates/articlecco_cdo/aid/3915248/jewish/Dates-Rates.htm", "/parents"],
  ["/3915248", "/parents"],
  ["/article.asp?AID=330565", "/parents/faq"],
  ["/templates/photogallery_cdo/aid/7414271/jewish/CGI-Summer-Day-Camp-2026.htm", "/photos/summer-day-camp-2026"],
  ["/mini", "/camp-experience/mini-gan-izzy"],
  ["/winter", "/winter-camp"],
  ["/tools/feedback.asp", "/contact"],
  ["/default.asp", "/"],
];

for (const [from, to] of cases) {
  test(`old address ${from} moves to ${to}`, async ({ request }) => {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status()).toBe(308);
    expect(new URL(res.headers().location, "http://localhost:3100").pathname).toBe(to);
  });
}

test("/register goes to registration in the portal", async ({ request }) => {
  const res = await request.get("/register", { maxRedirects: 0 });
  expect(res.status()).toBe(307);
  expect(res.headers().location).toBe("https://gan-izzy-portal.vercel.app/signup");
});

test("an unknown address shows a friendly not-found page", async ({ page }) => {
  const res = await page.goto("/no-such-page");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "We couldn’t find that page" })).toBeVisible();
});
