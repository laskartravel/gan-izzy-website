import { expect, test } from "@playwright/test";

// The test server runs without email set up, so a correct message must say it could NOT be sent
// (and give the phone number) rather than pretend it went through.

test("the contact form points out empty fields", async ({ page }) => {
  await page.goto("/contact");
  const form = page.locator("form").first();
  await form.getByRole("button", { name: "Send message" }).click();
  await expect(form.getByText("Please fill in full name.")).toBeVisible();
  await expect(form.getByLabel("Full name")).toHaveAttribute("aria-invalid", "true");
});

test("a message that can't be emailed says so and keeps what was typed", async ({ page }) => {
  await page.goto("/contact");
  const form = page.locator("form").first();
  await form.getByLabel("Full name").fill("Test Parent");
  await form.getByLabel("Email").fill("parent@example.com");
  await form.getByLabel("Phone number").fill("215-555-0100");
  await form.getByLabel("Your message").fill("When does camp start?");
  await page.waitForTimeout(3100); // people take more than 3 seconds; robots don't
  await form.getByRole("button", { name: "Send message" }).click();
  await expect(form.getByRole("alert")).toContainText("could not be sent. Please call 215-497-9925 ext. 2");
  await expect(form.getByLabel("Your message")).toHaveValue("When does camp start?");
  await expect(page.getByText("Thank you!")).toHaveCount(0);
});
