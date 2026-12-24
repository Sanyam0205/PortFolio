import { portfolio, type Project } from "@/content/portfolio";

export type Action = "work" | "contact" | "experience" | "about" | "close" | "best" | "copy-email" | { open: number };
export type Reply = { say: string; action?: Action };

const ORDINALS = ["first", "second", "third"];
const SKIP = new Set(["the", "a", "an", "any", "your", "my", "it", "this", "that", "for", "at", "to", "of", "what", "how", "about", "with", "in", "on", "and"]);

const CODE = /\bcode\b|github|\brepo(sitory)?\b/;
const codeAnswer = (p: Project) =>
  p.sourceUrl ? `The code is on GitHub: press Source, or go to ${p.sourceUrl.replace("https://", "")}.` : "The code for this one isn't public yet.";
const contactValue = (label: string) => portfolio.contact.find((c) => c.label === label && c.href)?.href ?? "";
const email = portfolio.email;

// Answers come only from content/portfolio.ts. Anything else gets an honest
// "not in my portfolio", so the figure can never invent a claim about Sanyam.
// An action may accompany an answer but never replaces it.
export function answer(question: string, openProject: number | null): Reply {
  const q = question.toLowerCase().trim();
  const has = (re: RegExp) => re.test(q);
  const current = openProject === null ? null : portfolio.projects[openProject];
  const count = portfolio.projects.length;

  const digit = q.match(/\bproject\s*#?\s*(\d+)\b/);
  if (digit) {
    const n = Number(digit[1]);
    if (n < 1 || n > count) return { say: `I only have ${count} projects here, so try a number from 1 to ${count}.` };
    return { say: `Project ${n}, coming up.`, action: { open: n - 1 } };
  }
  // Needs "project" or "one" so "what was your first job" doesn't open a project.
  const ordinal = q.match(new RegExp(`\\b(${ORDINALS.join("|")})\\s+(?:project|one)\\b`));
  if (ordinal && ORDINALS.indexOf(ordinal[1]) < count) {
    return { say: `The ${ordinal[1]} one, coming up.`, action: { open: ORDINALS.indexOf(ordinal[1]) } };
  }
  const named = portfolio.projects.findIndex((p) => q.includes(p.title.toLowerCase()));
  if (named >= 0) {
    const p = portfolio.projects[named];
    const rest = q.replace(p.title.toLowerCase(), "");
    // "where does GiggleGig find jobs" is a question about the project: answer it rather than only opening it.
    if (CODE.test(rest)) return { say: `${p.title}: ${codeAnswer(p)}` };
    const hit = p.questions.find((x) => x.keys.some((k) => rest.includes(k)));
    if (hit) return { say: `${p.title}: ${hit.answer}` };
    return { say: `${p.title}, coming up.`, action: { open: named } };
  }

  // A project's own questions: the offered button's exact wording first.
  const asked = current?.questions.find((x) => x.label.toLowerCase() === q);
  if (asked) return { say: asked.answer };
  if (current && CODE.test(q)) return { say: codeAnswer(current) };
  // No project open: point at every project's code rather than guessing which one.
  if (/source code|\bthe code\b|\brepos?(itor(y|ies))?\b/.test(q)) {
    const withCode = portfolio.projects.filter((p) => p.sourceUrl);
    return { say: withCode.length ? `The code is on GitHub: ${withCode.map((p) => `${p.title} (${p.sourceUrl!.replace("https://", "")})`).join(", ")}.` : "None of the code is public yet." };
  }

  if (has(/how (are|were) you (built|made)|how.*(figure|character).*(built|made)|are you (real|a model|3d)|shader/)) {
    return { say: "No 3D model or video. I'm drawn by a hand-written shader on every frame, and my walk and scarf are plain TypeScript." };
  }
  if (has(/\bemail\b|e-mail|mail you/)) return { say: `You can email me at ${email}.`, action: "contact" };
  if (has(/where.*(based|live|from)|location|based in/)) return { say: `I'm based in ${portfolio.city}.` };
  if (has(/authori[sz]|visa|sponsor|right to work|permit|availab|notice|relocat|remote|when can|start date|salary|ctc/)) {
    return { say: `That isn't on my site, but I'll happily answer directly. Email me at ${email}.` };
  }
  if (has(/educat|degree|college|university|study|studied|cgpa|certif|iit/)) {
    const [cert, degree] = portfolio.education;
    return { say: `${degree.title} from ${degree.where}, and a ${cert.title} from ${cert.where}.`, action: "experience" };
  }

  if (has(/\bhard(est)?\b|challeng|difficult|tough/)) {
    if (!current) return { say: "Pick a project first and I'll tell you what was hard about it." };
    return { say: current.hard ?? "I haven't written that up for this one yet. Ask me what it does or what it's built with." };
  }
  // The open project's own keys beat the global LinkedIn/GitHub checks below ("does it search linkedin").
  const typed = current?.questions.find((x) => x.keys.some((k) => q.includes(k)));
  if (typed) return { say: typed.answer };
  if (has(/linkedin/)) return { say: contactValue("LinkedIn") ? `I'm on LinkedIn at ${contactValue("LinkedIn")}.` : `My LinkedIn isn't linked here yet. Email me at ${email}.`, action: "contact" };
  if (has(/github/)) return { say: contactValue("GitHub") ? `My GitHub is ${contactValue("GitHub")}.` : `My GitHub isn't linked here yet. Email me at ${email}.`, action: "contact" };
  if (current && has(/stack|\buse\b|built with|tech|tools/)) return { say: `I built it with ${current.skills.join(", ")}.` };
  if (current && has(/result|turn out|turned out|impact|learn|outcome|status|stand/)) return { say: current.status };
  if (current && has(/what is|what does|about this/)) return { say: current.summary };

  const knows = q.match(/\b(?:know|use|work with|(experience (?:with|in)|what about)|familiar with)\s+([a-z0-9.+#-]+)/);
  if (knows) {
    const word = knows[2].replace(/\.+$/, "");
    // Whole names or their words, never substrings: "go" must not match "MongoDB".
    const found = portfolio.skillGroups.flatMap((g) => g.items).some((s) => {
      const n = s.toLowerCase();
      return [n, n.replace(/\.js$/, ""), ...n.split(/[/\s]+/)].includes(word);
    });
    if (found) return { say: `Yes, ${word} is in my toolkit. The full list is in Experience.` };
    // "experience with Teleperformance" or "what about salary" is not a skill question: fall through.
    if (!knows[1] && !SKIP.has(word)) return { say: `${word} isn't in my portfolio. Mostly I use ${portfolio.skills}.` };
  }
  if (has(/what do you do|currently|right now|day job|working on|(current|last|latest) (job|role)/)) {
    const [last] = portfolio.experience;
    const lead = /present/i.test(last.when) ? `I'm a ${last.title} at ${last.where}` : `My last role was ${last.title} at ${last.where}, ${last.when}`;
    return { say: `${lead}: ${last.note.charAt(0).toLowerCase()}${last.note.slice(1)}`, action: "experience" };
  }
  if (has(/resume|résumé|\bcv\b/)) return { say: "The résumé button is always in the top right corner. It's the maroon one." };
  if (has(/experience|worked at|\bjob|company|employ/)) {
    const [latest] = portfolio.experience;
    return { say: `Most recently, ${latest.title} at ${latest.where}, ${latest.when}. The full list is in Experience.`, action: "experience" };
  }
  if (has(/skill|stack|language|framework|\btech/)) return { say: `Mostly ${portfolio.skills}.` };
  if (has(/contact|hire|reach|talk|get in touch/)) return { say: `Email is best: ${email}. The rest is down by the door.`, action: "contact" };
  if (has(/project|portfolio|show me|\bbuilt\b|your work|the work/)) return { say: "Sure, the work is this way. Click any one.", action: "work" };
  if (has(/\bbest\b|impressive|proud|favou?rite|start with/)) return { say: "Good place to start. Here's one of my favourites.", action: "best" };
  if (has(/who are|about you|yourself|your name/)) {
    return { say: `I'm ${portfolio.name}, a ${portfolio.role.toLowerCase()} in ${portfolio.city}. I focus on ${portfolio.focus}.` };
  }
  if (has(/^(hi|hello|hey)\b/)) return { say: "Hello! Ask me anything, or pick an option." };
  return { say: "I don't have that in my portfolio yet. Try my projects, experience, skills, or how to reach me." };
}
