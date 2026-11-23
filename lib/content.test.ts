import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { portfolio } from "@/content/portfolio";

const known = new Set(portfolio.skillGroups.flatMap((g) => g.items));
const media = (p: string) => existsSync(join(process.cwd(), "public", p));

describe("content integrity", () => {
  for (const p of portfolio.projects) {
    describe(p.title, () => {
      it("uses only skills listed in skillGroups", () => {
        expect(p.skills.filter((s) => !known.has(s))).toEqual([]);
      });
      it("points at media files that exist", () => {
        const paths = [p.image, ...p.shots.flatMap((s) => [s.image, s.video])].filter((x): x is string => !!x);
        expect(paths.filter((x) => !media(x))).toEqual([]);
      });
      it("has questions with lowercase keys", () => {
        expect(p.questions.length).toBeGreaterThan(0);
        for (const q of p.questions) expect(q.keys.filter((k) => k !== k.toLowerCase())).toEqual([]);
      });
      it("gives every shot alt text", () => {
        expect(p.shots.filter((s) => !s.alt.trim())).toEqual([]);
      });
    });
  }

  it("lists the certification before the degree (answer() destructures [cert, degree])", () => {
    const [cert, degree] = portfolio.education;
    expect(cert.title).toMatch(/certification/i);
    expect(degree.title).toMatch(/^B\.Tech/);
  });

  it("serves the résumé from public/", () => {
    expect(media(portfolio.resumeUrl)).toBe(true);
  });
});
