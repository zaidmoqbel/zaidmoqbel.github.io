"use client";
import { createContext, useContext, useSyncExternalStore } from "react";

export type AppId = "about" | "projects" | "experience" | "skills" | "resume" | "contact" | "terminal" | "settings" | "project";
export type Theme = "dark" | "light";
export type Wall = "amman" | "yalova" | "plain";

export const apps: { id: AppId; name: string; w: number; h: number; hint: string }[] = [
  { id: "about", name: "About me", w: 660, h: 560, hint: "Who I am" },
  { id: "projects", name: "Projects", w: 760, h: 560, hint: "What I have built" },
  { id: "experience", name: "Experience", w: 640, h: 600, hint: "Where I have worked" },
  { id: "skills", name: "Skills", w: 740, h: 540, hint: "What I use, and where I used it" },
  { id: "resume", name: "Résumé", w: 800, h: 640, hint: "Read or download my CV" },
  { id: "contact", name: "Contact", w: 600, h: 560, hint: "Write to me" },
  { id: "terminal", name: "Terminal", w: 720, h: 460, hint: "Everything, by typing" },
  { id: "settings", name: "Settings", w: 620, h: 580, hint: "Theme, wallpaper, shortcuts" },
];
const projectApp = { id: "project" as AppId, name: "Project", w: 720, h: 620, hint: "" };
export const appById = (id: AppId) => apps.find((a) => a.id === id) ?? projectApp;

export type Win = {
  id: string; app: AppId; slug?: string; title: string;
  x: number; y: number; w: number; h: number; z: number; min: boolean; max: boolean;
};
export type State = { wins: Win[]; top: number; /** Bumps when focus should move to the top window. */ focusReq: number };
export type Action =
  | { type: "open"; win: Win }
  | { type: "close" | "focus" | "min" | "max"; id: string }
  | { type: "place"; id: string; x?: number; y?: number; w?: number; h?: number }
  | { type: "minAll" } | { type: "closeAll" };

export function reducer(s: State, a: Action): State {
  const top = s.top + 1;
  const patch = (id: string, p: Partial<Win>) => s.wins.map((w) => (w.id === id ? { ...w, ...p } : w));
  switch (a.type) {
    case "open":
      return s.wins.some((w) => w.id === a.win.id)
        ? { wins: patch(a.win.id, { z: top, min: false }), top, focusReq: s.focusReq + 1 }
        : { wins: [...s.wins, { ...a.win, z: top }], top, focusReq: s.focusReq + 1 };
    case "close": return { ...s, wins: s.wins.filter((w) => w.id !== a.id), focusReq: s.focusReq + 1 };
    case "focus": return { wins: patch(a.id, { z: top, min: false }), top, focusReq: s.focusReq + 1 };
    case "min": return { ...s, wins: patch(a.id, { min: true }), focusReq: s.focusReq + 1 };
    case "max": return { wins: s.wins.map((w) => (w.id === a.id ? { ...w, max: !w.max, z: top } : w)), top, focusReq: s.focusReq };
    case "place": { const { type, id, ...p } = a; return { ...s, wins: patch(id, p) }; }
    case "minAll": return { ...s, wins: s.wins.map((w) => ({ ...w, min: true })) };
    case "closeAll": return { ...s, wins: [] };
  }
}

export const visible = (wins: Win[]) => wins.filter((w) => !w.min).sort((a, b) => b.z - a.z);

export type TermLine = { kind: "in" | "out"; text: string; prompt?: string };
export type TermSession = { lines: TermLine[]; history: string[]; cwd: string };

export type OS = {
  open: (app: AppId, slug?: string) => void;
  toast: (msg: string) => void;
  theme: Theme; setTheme: (t: Theme) => void;
  wall: Wall; setWall: (w: Wall) => void;
  mode: "desktop" | "terminal"; setMode: (m: "desktop" | "terminal") => void;
  term: TermSession; setTerm: (f: (t: TermSession) => TermSession) => void;
};
export const OSContext = createContext<OS | null>(null);
export const useOS = () => {
  const os = useContext(OSContext);
  if (!os) throw new Error("useOS must be used inside <Shell>");
  return os;
};

export const MOBILE = "(max-width: 760px)";
export const useMobile = () =>
  useSyncExternalStore(
    (cb) => { const m = matchMedia(MOBILE); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); },
    () => matchMedia(MOBILE).matches,
    () => false,
  );
