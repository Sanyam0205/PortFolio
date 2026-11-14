import { describe, expect, it } from "vitest";
import { answer } from "./assistant";
import { portfolio } from "@/content/portfolio";

describe("answer", () => {
  it("falls back honestly on unknown questions", () => {
    expect(answer("what is the weather on mars", null).say).toContain("I don't have that in my portfolio yet");
  });

  it("opens a project by number", () => {
    expect(answer("project 2", null).action).toEqual({ open: 1 });
  });

  it("rejects an out-of-range project number", () => {
    const r = answer(`project ${portfolio.projects.length + 1}`, null);
    expect(r.action).toBeUndefined();
    expect(r.say).toContain(`${portfolio.projects.length} projects`);
  });

  it("opens a project by title", () => {
    const title = portfolio.projects[0].title;
    expect(answer(`tell me about ${title}`, null).action).toEqual({ open: 0 });
  });

  it("answers an open project's offered question from content", () => {
    const q = portfolio.projects[0].questions[0];
    expect(answer(q.label, 0).say).toBe(q.answer);
  });
});
