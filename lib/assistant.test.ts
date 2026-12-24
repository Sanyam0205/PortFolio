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

  // Rows from the 2026-11-15 probe. `open` is the project index the question is asked in.
  it.each([
    ["do you know go", null, /go isn't in my portfolio/],
    ["do you know rust", null, /rust isn't in my portfolio/],
    ["do you know c", null, /Yes, c is in my toolkit/],
    ["do you know c++", null, /Yes, c\+\+ is in my toolkit/],
    ["do you know python", null, /Yes, python is in my toolkit/],
    ["do you know node", null, /Yes, node is in my toolkit/],
    ["do you know java", null, /Yes, java is in my toolkit/],
    ["do you know go", 0, /go isn't in my portfolio/],
    ["experience with python", null, /Yes, python is in my toolkit/],
    ["what about mongodb", null, /Yes, mongodb is in my toolkit/],
    ["what about go", null, /I don't have that in my portfolio yet/],
    ["what was your first job", null, /Most recently/],
    ["what was your last role", null, /^My last role was .*Nov 2026/],
    ["what do you do now", null, /^My last role was/],
    ["are you on linkedin", null, /linkedin\.com\/in\/sanyam-singh0205/],
    ["does it search linkedin", 1, /curated places: Wellfound/],
    ["what sources does it use", 1, /curated places: Wellfound/],
    ["where does it find jobs", 1, /curated places: Wellfound/],
    ["source code", null, /GitHub: breakAPI \(github\.com\/Sanyam0205\/BreakAPI\), GiggleGig/],
    ["where does GiggleGig find jobs", null, /^GiggleGig: Smaller, curated places/],
    ["source code of gigglegig", null, /^GiggleGig: The code is on GitHub/],
    ["where is the source code", 1, /github\.com/],
    ["what if a print fails", 2, /^Nothing is deducted/],
    ["what did you build yourself", 2, /started as a fork/],
    ["how does it price a product", 2, /cost per piece/],
    ["hardware", 0, /I don't have that in my portfolio yet/],
  ])("routes %j (open %s)", (q, open, say) => {
    const r = answer(q, open);
    expect(r.say).toMatch(say);
    expect(r.action).not.toEqual(expect.objectContaining({ open: expect.anything() }));
  });

  it("opens the third project", () => {
    expect(answer("the third project", null).action).toEqual({ open: 2 });
  });

  it("opens a project by ordinal only with 'project' or 'one'", () => {
    expect(answer("the second project", null).action).toEqual({ open: 1 });
    expect(answer("open the first one", null).action).toEqual({ open: 0 });
  });
});
