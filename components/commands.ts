import { education, experience, profile, projectBySlug, projects, skills } from "@/content";
import type { AppId, OS } from "./os";

const featured = projects.filter((p) => p.group === "featured");
const other = projects.filter((p) => p.group === "other");

const projectText = (slug: string) => {
  const p = projectBySlug(slug)!;
  const list = (title: string, items?: string[]) => (items?.length ? ["", title, ...items.map((i) => `  - ${i}`)] : []);
  return [
    p.name, p.summary, `Status: ${p.status}`, `Made with: ${p.stack.join(", ")}`,
    ...(p.problem ? ["", "The problem", `  ${p.problem}`] : []),
    ...list("What I built", p.built), ...list("Where it stands", p.results),
    ...(p.next ? ["", "Next", `  ${p.next}`] : []),
    ...(p.links.length ? ["", ...p.links.map((l) => `${l.label}: ${l.href}`)] : []),
  ];
};

const skillsText = () => skills.map((g) => `${g.group}: ${g.items.map((i) => i.name).join(", ")}`);
const contactText = () => [
  `Email:  ${profile.email}`,
  `GitHub: ${profile.github}`,
  ...(profile.linkedin ? [`LinkedIn: ${profile.linkedin}`] : []),
];

/** The file system. Keys are full paths, folders end with a slash. */
const files: Record<string, () => string[]> = {
  "about.txt": () => [...profile.bio, "", ...profile.facts.map((f) => `- ${f}`)],
  "skills.txt": skillsText,
  "contact.txt": contactText,
  "experience.txt": () => [
    ...experience.flatMap((j) => [`${j.dates}  ${j.role}, ${j.org}`, ...j.points.map((p) => `  - ${p}`), ""]),
    `${education.dates}  ${education.degree}, ${education.school}`,
  ],
  "resume.pdf": () => ["That is a PDF, and it looks terrible as text. Type: open resume"],
  ".secrets": () => ["One window in the Amman wallpaper is a different colour.", "That one is me, still debugging."],
  ...Object.fromEntries(featured.map((p) => [`projects/${p.slug}.md`, () => projectText(p.slug)])),
  ...Object.fromEntries(other.map((p) => [`projects/other/${p.slug}.md`, () => projectText(p.slug)])),
};
const folders = ["", "projects/", "projects/other/"];

function resolve(cwd: string, arg = "") {
  const parts = arg.startsWith("~") || arg.startsWith("/") ? [] : cwd.split("/").filter(Boolean);
  for (const p of arg.replace(/^~/, "").split("/")) {
    if (p === "..") parts.pop();
    else if (p && p !== ".") parts.push(p);
  }
  return parts.join("/");
}

const listDir = (dir: string, all = false) =>
  [...folders.filter((f) => f && f !== dir), ...Object.keys(files)]
    .filter((f) => f.startsWith(dir))
    .map((f) => f.slice(dir.length))
    .filter((n) => /^[^/]+\/?$/.test(n) && (all || !n.startsWith(".")));

const openable: Record<string, AppId> = {
  about: "about", projects: "projects", experience: "experience", skills: "skills",
  resume: "resume", cv: "resume", contact: "contact", settings: "settings",
};

const help = [
  "whoami              who is this?",
  "ls, cd, cat <file>  look around, for example: cat about.txt",
  "projects            list projects, then: cat projects/local-rag.md",
  "skills              what I use",
  "experience          where I have worked",
  "contact             how to reach me",
  "open <name>         open a window: about, projects, experience, skills,",
  "                    resume, contact, settings, or any project name",
  "theme <dark|light>  change the theme",
  "wall <name>         amman, yalova or plain",
  "terminal, desktop   go full screen, or back to the desktop",
  "history, clear      the usual",
  "",
  "Tab completes, the up arrow repeats. A few commands are not listed.",
];

const names = [
  "help", "whoami", "ls", "cd", "pwd", "cat", "projects", "skills", "experience", "contact", "open", "theme",
  "wall", "terminal", "desktop", "history", "clear", "echo", "date", "exit", "neofetch", "sudo",
];

export type Result = { out: string[]; clear?: boolean; cwd?: string };

export function run(input: string, os: OS, close?: () => void): Result {
  const { cwd, history } = os.term;
  const [cmd = "", ...args] = input.trim().split(/\s+/);
  const rest = args.join(" ");
  const say = (...out: string[]): Result => ({ out });

  switch (cmd.toLowerCase()) {
    case "": return say();
    case "help": case "?": return say(...help);
    case "whoami":
      return say(`${profile.name}, ${profile.headline}. ${profile.location}. ${profile.availability}.`, profile.tagline);
    case "pwd": return say(`/home/zaid${cwd ? "/" + cwd.replace(/\/$/, "") : ""}`);
    case "ls": case "dir": {
      const all = args.some((a) => /^-\w*a/.test(a));
      const path = resolve(cwd, args.find((a) => !a.startsWith("-")));
      const dir = path ? path + "/" : "";
      if (folders.includes(dir)) return say(listDir(dir, all).join("   "));
      return files[path] ? say(path) : say(`ls: there is no ${path}. Type ls to see what is here.`);
    }
    case "cd": {
      const path = resolve(cwd, rest || "~");
      const dir = path ? path + "/" : "";
      return folders.includes(dir) ? { out: [], cwd: dir } : say(`cd: there is no folder called ${rest}`);
    }
    case "cat": case "less": case "more": {
      if (!rest) return say("cat needs a file name, for example: cat about.txt");
      const path = resolve(cwd, rest);
      if (folders.includes(path + "/")) return say(`${path} is a folder. Type: ls ${path}`);
      const hit = files[path] ?? files[`${path}.md`] ?? files[`${path}.txt`];
      return hit ? say(...hit()) : say(`cat: there is no ${rest}. Type ls to see what is here.`);
    }
    case "projects":
      return say(
        ...featured.map((p) => `${p.slug.padEnd(20)}${p.summary}`), "",
        "Read one:  cat projects/command-horizon.md", "See one:   open command-horizon",
      );
    case "skills": return say(...skillsText());
    case "experience": return say(...files["experience.txt"]());
    case "contact": return say(...contactText());
    case "open": case "start": {
      const key = rest.toLowerCase().replace(/\.(md|txt|pdf)$/, "").split("/").filter(Boolean).pop() ?? "";
      if (openable[key]) { os.open(openable[key]); return say(`Opening ${key}`); }
      const p = projects.find((x) => x.slug === key || x.name.toLowerCase() === rest.toLowerCase());
      if (p) { os.open("project", p.slug); return say(`Opening ${p.name}`); }
      return say(rest ? `open: I don't know ${rest}.` : "open needs a name.", `Try: ${Object.keys(openable).join(", ")}, or a project name.`);
    }
    case "theme":
      if (rest === "dark" || rest === "light") { os.setTheme(rest); return say(`Theme set to ${rest}`); }
      return say(`The theme is ${os.theme}. Type: theme dark, or theme light`);
    case "wall": case "wallpaper":
      if (rest === "amman" || rest === "yalova" || rest === "plain") { os.setWall(rest); return say(`Wallpaper set to ${rest}`); }
      return say(`The wallpaper is ${os.wall}. Choose amman, yalova or plain`);
    case "terminal": case "fullscreen": os.setMode("terminal"); return say("Full screen. Type desktop to go back.");
    case "desktop": case "gui": os.setMode("desktop"); return say("Back to the desktop.");
    case "exit": case "quit":
      if (os.mode === "terminal") os.setMode("desktop"); else close?.();
      return say();
    case "clear": case "cls": return { out: [], clear: true };
    case "history": return say(...history.map((h, i) => `${String(i + 1).padStart(3)}  ${h}`));
    case "echo": return say(rest);
    case "date":
      return say(new Date().toLocaleString("en-GB", { timeZone: "Asia/Amman", dateStyle: "full", timeStyle: "short" }) + ", Amman time");

    // The ones that are not listed.
    case "sudo":
      if (/^hire\b/i.test(rest)) {
        os.open("contact");
        return say(
          "[sudo] checking permissions... you have hiring permissions. Excellent.",
          "Installing zaid-moqbel (latest)",
          "  backend          ok", "  ai               ok", "  sense of humour  ok, no refunds",
          "Opening the contact window. Your move.",
        );
      }
      return say("You are not in the sudoers file. This will be reported to my mother.", "One sudo command does work here. You are probably the person who should run it.");
    case "hire-me": case "hire": return say("Permission denied. Try it with sudo.");
    case "rm": return say("Nice try. My job applications live on this machine.");
    case "cay": case "çay": case "tea":
      return say("      )  (", "     (    )", "    _______", "    \\     /", "     )   (", "    /_____\\", "   =========", "Çay is ready. Five years of engineering school ran on this.");
    case "coffee": return say("418: this machine is a teapot. Try: cay");
    case "vim": case "vi": case "nano": case "emacs": return say("Opened, edited, and somehow exited. You are welcome.");
    case "neofetch":
      return say(
        "          o      zaid@zaidos",
        "                 OS: ZaidOS 1.0, Amman build",
        `          \\      Host: ${profile.name}`,
        `           \\     Role: ${profile.headline}`,
        "            |    Shell: three languages, complaints in Arabic",
        "           /     Uptime: since the last çay",
        `   ____---'      Packages: ${projects.length} projects`,
      );
    case "ping": return say(`Reply from ${rest || "zaid"}: awake, time=1 çay`);
    case "git": return say(rest.startsWith("blame") ? "It was me. It is always me." : `The real repositories are at ${profile.github}`);
    default: return say(`${cmd}: command not found. Type help to see what works.`);
  }
}

/** Returns the completed line, or null when there is nothing to complete. */
export function complete(line: string, cwd: string): string | null {
  const parts = line.split(" ");
  const last = parts.pop() ?? "";
  let pool: string[];
  if (!parts.length) pool = names;
  else if (parts[0] === "open") pool = [...Object.keys(openable), ...projects.map((p) => p.slug)];
  else if (parts[0] === "theme") pool = ["dark", "light"];
  else if (parts[0] === "wall") pool = ["amman", "yalova", "plain"];
  else if (parts[0] === "sudo") pool = ["hire-me"];
  else {
    const at = last.lastIndexOf("/") + 1;
    const path = resolve(cwd, last.slice(0, at));
    pool = listDir(path ? path + "/" : "").map((n) => last.slice(0, at) + n);
  }
  const hits = last ? pool.filter((n) => n.startsWith(last)) : [];
  if (!hits.length) return null;
  let common = hits[0];
  for (const h of hits) while (!h.startsWith(common)) common = common.slice(0, -1);
  const done = [...parts, common].join(" ") + (hits.length === 1 && !common.endsWith("/") ? " " : "");
  return done === line ? null : done;
}
