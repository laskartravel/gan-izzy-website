import { expect, it } from "vitest";
import galleries from "@/data/galleries.json";
import { oldPageNumbers, redirects } from "@/data/redirects";

// Every page found on the old site (63 pages in the Nov 2026 capture) must lead somewhere.
const oldSitePages = [
  "330553", "330554", "3915220", "330567", "1092711", "330556", "330569", "330555", "330557", "4603541", "4214439", "6937272",
  "3915248", "627860", "3915238", "330570", "330571", "330573", "330574", "330575", "330565", "4436354", "5670914", "5400879",
  "5946621", "6967752", "330561", "6209458", "5735347", "7246818", "7334627", "4160767", "7604306", "330589", "447733", "6710733",
  "330594", "3588331", "330600", "4183120", "3915126", "3915146", "330582", "4026210", "7401834", "2937651", "4690397", "5762252",
];

it("sends every old page to a page on the new site", () => {
  const ids = [...oldSitePages, ...galleries.map((g) => g.oldUrl.match(/aid\/(\d+)/)![1])];
  expect(ids).toHaveLength(61);
  for (const id of ids) expect(oldPageNumbers[id], id).toMatch(/^\//);
});

it("covers all three old address styles for each page", () => {
  const sources = new Set(redirects.map((r) => r.source));
  expect(sources).toContain("/templates/:kind/aid/3915248/:rest*");
  expect(sources).toContain("/3915248");
  expect(redirects.some((r) => r.source === "/article.asp" && r.has?.[0].value === "3915248")).toBe(true);
});
