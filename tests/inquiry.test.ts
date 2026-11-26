import { describe, expect, it } from "vitest";
import { checkForm, looksLikeSpam, officeEmail } from "@/lib/inquiry";

const form = (fields: Record<string, string>) => {
  const data = new FormData();
  for (const [k, v] of Object.entries(fields)) data.set(k, v);
  return data;
};

describe("contact and tour forms", () => {
  it("accepts a complete contact message", () => {
    const { problems, values } = checkForm("contact", form({ name: " Sara Cohen ", email: "sara@example.com", phone: "215-555-0100", message: "Hello" }));
    expect(problems).toEqual({});
    expect(values.name).toBe("Sara Cohen");
  });

  it("points out missing and wrong fields", () => {
    const { problems } = checkForm("contact", form({ name: "", email: "not-an-email", phone: "5550100", message: "" }));
    expect(Object.keys(problems).sort()).toEqual(["email", "message", "name", "phone"]);
  });

  it("lets the tour form's optional questions stay empty", () => {
    const { problems } = checkForm("tour", form({ name: "Sara", email: "sara@example.com", phone: "(215) 555-0100" }));
    expect(problems).toEqual({});
  });

  it("treats a filled hidden box or a 1-second form as a robot", () => {
    const now = 1_000_000;
    expect(looksLikeSpam(form({ website: "spam.example", openedAt: String(now - 60_000) }), now)).toBe(true);
    expect(looksLikeSpam(form({ website: "", openedAt: String(now - 1000) }), now)).toBe(true);
    expect(looksLikeSpam(form({ website: "", openedAt: "" }), now)).toBe(true);
    expect(looksLikeSpam(form({ website: "", openedAt: String(now - 10_000) }), now)).toBe(false);
  });

  it("builds the office email with the visitor's words made safe", () => {
    const { subject, html } = officeEmail("tour", { name: "Sara", email: "s@example.com", phone: "2155550100", bestTime: "<b>Sunday</b>" });
    expect(subject).toBe("Tour request from Sara");
    expect(html).toContain("&lt;b&gt;Sunday&lt;/b&gt;");
    expect(html).not.toContain("<b>Sunday</b>");
  });
});
