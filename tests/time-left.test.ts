import { expect, it } from "vitest";
import { daysHoursMinutes } from "@/lib/time-left";

it("splits the time left into days, hours and minutes", () => {
  expect(daysHoursMinutes(((2 * 24 + 3) * 60 + 4) * 60_000 + 30_000)).toEqual({ days: 2, hours: 3, minutes: 4 });
});

it("is over once the start date has passed", () => {
  expect(daysHoursMinutes(0)).toBeNull();
  expect(daysHoursMinutes(-5000)).toBeNull();
});
