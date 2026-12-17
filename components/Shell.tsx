"use client";
import { useCallback, useEffect, useMemo, useReducer, useRef, useState, type MouseEvent } from "react";
import { profile, projects } from "@/content";
import { About, Contact, copyEmail, Experience, ProjectDetail, Projects, Resume, Settings, Skills } from "./apps";
import { AppIcon, Glyph, Logo } from "./icons";
import {
  appById, apps, MOBILE, OSContext, reducer, useMobile, visible,
  type AppId, type OS, type TermSession, type Theme, type Wall, type Win,
} from "./os";
import Terminal from "./Terminal";
import Window from "./Window";

const BAR = 52;
const projectName = (slug?: string) => projects.find((p) => p.slug === slug)?.name;
const welcome: TermSession = {
  lines: [
    { kind: "out", text: `ZaidOS 1.0. ${profile.name}, ${profile.headline}.` },
    { kind: "out", text: "Type help to see what works here." },
    { kind: "out", text: "" },
  ],
  history: [],
  cwd: "",
};
const store = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } };

function Clock() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const tick = () => setNow(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Amman", hour: "2-digit", minute: "2-digit" }));
    tick();
    const t = setInterval(tick, 5000);
    return () => clearInterval(t);
  }, []);
  return <span className="clock"><span>Amman</span> <time>{now || "--:--"}</time></span>;
}

function FullTerminal({ onExit }: { onExit: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { box.current?.querySelector("input")?.focus(); }, []);
  return (
    <div className="term-full" role="dialog" aria-label="Full-screen terminal">
      <div className="term-bar">
        <Logo size={20} /><span>ZaidOS terminal</span>
        <a className="btn small" href="/resume/">Quick view</a>
        <button className="btn small" onClick={onExit}>Back to desktop</button>
      </div>
      <div ref={box} className="term-wrap"><Terminal /></div>
    </div>
  );
}

export default function Shell() {
  const [state, dispatch] = useReducer(reducer, { wins: [], top: 10, focusReq: 0 });
  const [theme, setThemeState] = useState<Theme>("dark");
  const [wall, setWallState] = useState<Wall>("amman");
  const [mode, setModeState] = useState<"desktop" | "terminal">("desktop");
  const [term, setTerm] = useState(welcome);
  const [menu, setMenu] = useState<null | "start" | { x: number; y: number }>(null);
  const [query, setQuery] = useState("");
  const [toasts, setToasts] = useState<{ id: number; msg: string }[]>([]);
  const [pick, setPick] = useState<number | null>(null);
  const [booting, setBooting] = useState(true);
  const mobile = useMobile();
  const startBtn = useRef<HTMLButtonElement>(null);
  const opened = useRef(0);

  const shown = visible(state.wins);
  const front = shown[0];

  useEffect(() => {
    const d = document.documentElement.dataset;
    setThemeState(d.theme === "light" ? "light" : "dark");
    if (d.wall === "yalova" || d.wall === "plain") setWallState(d.wall);
    const t = setTimeout(() => setBooting(false), d.boot === "skip" ? 0 : 1700);
    try { sessionStorage.setItem("zaidos-booted", "1"); } catch { /* private mode */ }
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!booting) return;
    const skip = () => setBooting(false);
    addEventListener("keydown", skip);
    addEventListener("pointerdown", skip);
    return () => { removeEventListener("keydown", skip); removeEventListener("pointerdown", skip); };
  }, [booting]);

  const toast = useCallback((msg: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-2), { id, msg }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }, []);
  const setTheme = useCallback((t: Theme) => { document.documentElement.dataset.theme = t; store("zaidos-theme", t); setThemeState(t); }, []);
  const setWall = useCallback((w: Wall) => { document.documentElement.dataset.wall = w; store("zaidos-wall", w); setWallState(w); }, []);
  const setMode = useCallback((m: "desktop" | "terminal") => { setMenu(null); setModeState(m); }, []);

  const open = useCallback((app: AppId, slug?: string) => {
    const a = appById(app);
    const id = slug ? `${app}-${slug}` : app;
    const n = opened.current++ % 6;
    const w = Math.min(a.w, innerWidth - 24);
    const h = Math.min(a.h, innerHeight - BAR - 24);
    const win: Win = {
      id, app, slug, title: projectName(slug) ?? a.name, w, h, z: 0, min: false, max: false,
      x: Math.max(12, Math.min((innerWidth - w) / 2 - 40 + n * 34, innerWidth - w - 12)),
      y: Math.max(8, Math.min(28 + n * 30, innerHeight - BAR - h - 8)),
    };
    setMenu(null);
    setQuery("");
    setModeState("desktop");
    dispatch({ type: "open", win });
    // On phones the system Back button should close the app, not leave the site.
    if (matchMedia(MOBILE).matches) history.pushState({ zaidos: id }, "");
  }, []);

  const close = useCallback((w: Win) => {
    dispatch({ type: "close", id: w.id });
    requestAnimationFrame(() => {
      if (document.activeElement === document.body) document.getElementById(`icon-${w.app === "project" ? "projects" : w.app}`)?.focus();
    });
  }, []);

  // Keyboard: Esc, Alt+`, Alt+T. The listeners read the latest state through a ref.
  const live = useRef({ shown, menu, mode, pick, close });
  useEffect(() => { live.current = { shown, menu, mode, pick, close }; });
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const s = live.current;
      if (e.key === "Escape") {
        if (s.pick !== null) setPick(null);
        else if (s.menu) { setMenu(null); startBtn.current?.focus(); }
        else if (s.mode === "terminal") setModeState("desktop");
        else if (s.shown[0]) s.close(s.shown[0]);
      } else if (e.altKey && e.code === "Backquote" && s.shown.length && s.mode === "desktop") {
        e.preventDefault();
        const n = s.shown.length;
        setPick(((s.pick ?? 0) + (e.shiftKey ? n - 1 : 1)) % n);
      } else if (e.altKey && e.code === "KeyT") {
        e.preventDefault();
        setMenu(null);
        setModeState(s.mode === "terminal" ? "desktop" : "terminal");
      }
    };
    const up = (e: KeyboardEvent) => {
      const s = live.current;
      if (e.key !== "Alt" || s.pick === null) return;
      e.preventDefault();
      const w = s.shown[s.pick];
      if (w) dispatch({ type: "focus", id: w.id });
      setPick(null);
    };
    const pop = () => {
      const w = live.current.shown[0];
      if (w && matchMedia(MOBILE).matches) live.current.close(w);
    };
    const blur = () => setPick(null);
    addEventListener("keydown", down);
    addEventListener("keyup", up);
    addEventListener("popstate", pop);
    addEventListener("blur", blur);
    return () => {
      removeEventListener("keydown", down);
      removeEventListener("keyup", up);
      removeEventListener("popstate", pop);
      removeEventListener("blur", blur);
    };
  }, []);

  const os = useMemo<OS>(
    () => ({ open, toast, theme, setTheme, wall, setWall, mode, setMode, term, setTerm }),
    [open, toast, theme, setTheme, wall, setWall, mode, setMode, term],
  );

  const content = (w: Win) => {
    switch (w.app) {
      case "about": return <About />;
      case "projects": return <Projects />;
      case "project": return <ProjectDetail slug={w.slug} />;
      case "experience": return <Experience />;
      case "skills": return <Skills />;
      case "resume": return <Resume />;
      case "contact": return <Contact />;
      case "terminal": return <Terminal onClose={() => close(w)} />;
      case "settings": return <Settings />;
    }
  };

  const q = query.trim().toLowerCase();
  const foundApps = apps.filter((a) => `${a.name} ${a.hint}`.toLowerCase().includes(q));
  const foundProjects = q ? projects.filter((p) => `${p.name} ${p.summary} ${p.stack.join(" ")}`.toLowerCase().includes(q)) : [];
  const openFirst = () => {
    if (foundApps[0]) open(foundApps[0].id);
    else if (foundProjects[0]) open("project", foundProjects[0].slug);
  };

  const onContextMenu = (e: MouseEvent) => {
    if (mobile || (e.target as HTMLElement).closest("a")) return;
    e.preventDefault();
    const r = (e.target as HTMLElement).getBoundingClientRect();
    setMenu({
      x: Math.min(e.clientX || r.left + 20, innerWidth - 240),
      y: Math.min(e.clientY || r.top + 20, innerHeight - 290),
    });
  };
  const flip = () => setTheme(theme === "dark" ? "light" : "dark");
  const otherTheme = theme === "dark" ? "light" : "dark";
  const nextWall: Wall = wall === "amman" ? "yalova" : wall === "yalova" ? "plain" : "amman";
  const fromMenu = (f: () => void) => () => { setMenu(null); f(); };

  return (
    <OSContext.Provider value={os}>
      <div className="os">
        <div className="desk-area" inert={mode === "terminal"}>
          <main className="desktop" onContextMenu={onContextMenu} inert={mobile && shown.length > 0}>
            <div className="hero">
              <h1>{profile.name}</h1>
              <p className="hero-role">{profile.headline}</p>
              <p className="hero-tag">{profile.tagline}</p>
              <p className="hero-meta">{profile.location}. {profile.availability}.</p>
              <div className="row">
                <a className="btn primary" href="/resume/">Quick view, skip the OS</a>
                <button className="btn" onClick={() => open("projects")}>Browse projects</button>
              </div>
            </div>
            <nav aria-label="Apps">
              <ul className="icons">
                {apps.map((a) => (
                  <li key={a.id}>
                    <button id={`icon-${a.id}`} className="icon" onClick={() => open(a.id)}><AppIcon name={a.id} /><span>{a.name}</span></button>
                  </li>
                ))}
              </ul>
            </nav>
          </main>

          {state.wins.map((w) => (
            <Window
              key={w.id} win={w} active={w.id === front?.id} hidden={mobile && w.id !== front?.id}
              focusReq={state.focusReq} dispatch={dispatch} onClose={() => close(w)}
            >
              {content(w)}
            </Window>
          ))}

          {menu && <div className="scrim" onPointerDown={() => setMenu(null)} onContextMenu={(e) => { e.preventDefault(); setMenu(null); }} />}

          {menu === "start" && (
            <div className="start" role="dialog" aria-label="Start menu">
              <input
                autoFocus type="search" value={query} onChange={(e) => setQuery(e.target.value)}
                placeholder="Search apps, projects and skills" aria-label="Search apps, projects and skills"
                onKeyDown={(e) => { if (e.key === "Enter") openFirst(); }}
              />
              <ul>
                {foundApps.map((a) => (
                  <li key={a.id}><button onClick={() => open(a.id)}><AppIcon name={a.id} size={34} /><span><strong>{a.name}</strong><small>{a.hint}</small></span></button></li>
                ))}
                {foundProjects.map((p) => (
                  <li key={p.slug}><button onClick={() => open("project", p.slug)}><AppIcon name="project" size={34} /><span><strong>{p.name}</strong><small>{p.status}</small></span></button></li>
                ))}
                {!foundApps.length && !foundProjects.length && <li className="muted none">Nothing matches “{query}”. Try a technology, like Python.</li>}
              </ul>
              <div className="start-foot">
                <button onClick={() => setMode("terminal")}><Glyph name="terminal" />Full-screen terminal</button>
                <a href="/resume/"><Glyph name="doc" />Quick view</a>
              </div>
            </div>
          )}

          {menu && typeof menu === "object" && (
            <div className="context" role="group" aria-label="Desktop menu" style={{ left: menu.x, top: menu.y }}>
              <button autoFocus onClick={fromMenu(flip)}>Switch to {otherTheme} theme</button>
              <button onClick={fromMenu(() => setWall(nextWall))}>Next wallpaper</button>
              <button onClick={fromMenu(() => open("terminal"))}>Open terminal</button>
              <button onClick={fromMenu(() => copyEmail(toast))}>Copy my email address</button>
              {shown.length > 0 && <button onClick={fromMenu(() => dispatch({ type: "closeAll" }))}>Close all windows</button>}
              <button onClick={fromMenu(() => open("settings"))}>Settings</button>
            </div>
          )}

          <div className="taskbar" role="group" aria-label="Taskbar">
            <button
              ref={startBtn} className="start-btn" aria-expanded={mobile ? undefined : menu === "start"} aria-label={mobile ? "Home screen" : "Start menu"}
              onClick={() => { if (mobile) dispatch({ type: "closeAll" }); else setMenu(menu === "start" ? null : "start"); }}
            >
              <Logo size={26} />
            </button>
            <div className="tasks">
              {state.wins.map((w) => (
                <button
                  key={w.id} data-active={w.id === front?.id} aria-label={`${w.title}${w.min ? ", minimised" : ""}`} title={w.title}
                  onClick={() => dispatch({ type: w.id === front?.id ? "min" : "focus", id: w.id })}
                >
                  <AppIcon name={w.app} size={26} /><span>{w.title}</span>
                </button>
              ))}
            </div>
            <a className="btn quick" href="/resume/">Quick view</a>
            <button className="tray" onClick={() => setMode("terminal")} aria-label="Full-screen terminal" title="Full-screen terminal (Alt+T)"><Glyph name="terminal" /></button>
            <button className="tray" onClick={flip} aria-label={`Switch to ${otherTheme} theme`} title="Change theme"><Glyph name={theme === "dark" ? "sun" : "moon"} /></button>
            <Clock />
          </div>
        </div>

        {mode === "terminal" && <FullTerminal onExit={() => setMode("desktop")} />}

        {pick !== null && (
          <div className="switcher" role="status" aria-label={`Switch to ${shown[pick]?.title}`}>
            {shown.map((w, i) => <div key={w.id} data-on={i === pick}><AppIcon name={w.app} size={44} /><span>{w.title}</span></div>)}
          </div>
        )}

        <div className="toasts" role="status" aria-live="polite">{toasts.map((t) => <div key={t.id} className="toast">{t.msg}</div>)}</div>
        {booting && <div className="boot" aria-hidden="true"><Logo size={110} /><p>ZaidOS</p><small>Click or press any key to skip</small></div>}
      </div>
    </OSContext.Provider>
  );
}
