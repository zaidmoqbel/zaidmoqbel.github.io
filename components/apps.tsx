"use client";
import { Fragment, useState, type FormEvent } from "react";
import { education, experience, profile, projectBySlug, projects, skills } from "@/content";
import { AppIcon, Avatar } from "./icons";
import { useOS, type Theme, type Wall } from "./os";
import ResumeSheet from "./ResumeSheet";

export async function copyEmail(toast: (m: string) => void) {
  try { await navigator.clipboard.writeText(profile.email); toast("Email address copied"); }
  catch { toast(`Copying is blocked here. The address is ${profile.email}`); }
}

export function About() {
  const os = useOS();
  return (
    <div className="pad about">
      <div className="about-top">
        <Avatar />
        <div>
          <h3 className="big">{profile.name}</h3>
          <p className="lead">{profile.headline}</p>
          <dl className="facts">
            <dt>Based in</dt><dd>{profile.location}</dd>
            <dt>Status</dt><dd>{profile.availability}</dd>
            <dt>Studied</dt><dd>{education.degree}, {education.school}</dd>
            <dt>Speaks</dt><dd>{profile.languages.join(", ")}</dd>
          </dl>
        </div>
      </div>
      {profile.bio.map((p) => <p key={p}>{p}</p>)}
      <h4>Also true</h4>
      <ul className="plain">{profile.facts.map((f) => <li key={f}>{f}</li>)}</ul>
      <div className="row">
        <button className="btn primary" onClick={() => os.open("projects")}>Browse projects</button>
        <button className="btn" onClick={() => os.open("contact")}>Write to me</button>
      </div>
    </div>
  );
}

export function Projects() {
  const os = useOS();
  const [folder, setFolder] = useState(false);
  const list = projects.filter((p) => p.group === (folder ? "other" : "featured"));
  return (
    <div className="explorer">
      <nav className="crumbs" aria-label="Folder">
        <button onClick={() => setFolder(false)} aria-current={!folder || undefined}>Projects</button>
        {folder && <><span aria-hidden="true">/</span><button aria-current>Other projects</button></>}
      </nav>
      <ul className="files">
        {list.map((p) => (
          <li key={p.slug}>
            <button className="file" onClick={() => os.open("project", p.slug)}>
              <AppIcon name="project" size={40} />
              <span><strong>{p.name}</strong><span>{p.summary}</span><small>{p.status}</small></span>
            </button>
          </li>
        ))}
        {!folder && (
          <li>
            <button className="file" onClick={() => setFolder(true)}>
              <AppIcon name="folder" size={40} />
              <span><strong>Other projects</strong><span>Malware detection, a mobile app and two Unity projects.</span><small>Folder, {projects.filter((p) => p.group === "other").length} items</small></span>
            </button>
          </li>
        )}
      </ul>
    </div>
  );
}

export function ProjectDetail({ slug }: { slug?: string }) {
  const p = projectBySlug(slug);
  if (!p) return <p className="pad">That project is not here. Open Projects to see the full list.</p>;
  return (
    <article className="pad">
      <h3 className="big">{p.name}</h3>
      <p className="lead">{p.summary}</p>
      <p className="muted">{p.status}</p>
      {p.links.length > 0 && <div className="row">{p.links.map((l, i) => <a key={l.href} className={i ? "btn" : "btn primary"} href={l.href} target="_blank" rel="noreferrer">{l.label}<span className="sr"> (opens in a new tab)</span></a>)}</div>}
      {p.image && (
        <picture>
          {p.image.narrow && <source media="(max-width: 760px)" srcSet={p.image.narrow.src} width={p.image.narrow.width} height={p.image.narrow.height} />}
          <img className="shot" src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} loading="lazy" decoding="async" />
        </picture>
      )}
      {p.problem && <><h4>The problem</h4><p>{p.problem}</p></>}
      {p.built && <><h4>What I built</h4><ul>{p.built.map((b) => <li key={b}>{b}</li>)}</ul></>}
      {p.results && <><h4>Where it stands</h4><ul>{p.results.map((b) => <li key={b}>{b}</li>)}</ul></>}
      {p.next && <><h4>Next</h4><p>{p.next}</p></>}
      <h4>Made with</h4>
      <ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
    </article>
  );
}

export function Experience() {
  return (
    <ol className="pad timeline">
      {experience.map((j) => (
        <li key={j.org}>
          <p className="when">{j.dates}</p>
          <h3>{j.org}</h3>
          <p className="muted">{j.role}, {j.place}</p>
          <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </li>
      ))}
      <li>
        <p className="when">{education.dates}</p>
        <h3>{education.school}</h3>
        <p className="muted">{education.degree}, {education.place}</p>
      </li>
    </ol>
  );
}

export function Skills() {
  const os = useOS();
  return (
    <div className="skills">
      <table>
        <caption className="sr">Skills and where I used them</caption>
        <thead><tr><th scope="col">Skill</th><th scope="col">Running in</th></tr></thead>
        {skills.map((g) => (
          <tbody key={g.group}>
            <tr className="group"><th scope="rowgroup" colSpan={2}>{g.group}</th></tr>
            {g.items.map((s) => (
              <tr key={s.name}>
                <th scope="row">{s.name}</th>
                <td>
                  {s.usedIn.length === 0 && <span className="muted">Idle, no project here uses it</span>}
                  {s.usedIn.map((u, i) => {
                    const p = projectBySlug(u);
                    return <Fragment key={u}>{i > 0 && ", "}{p ? <button className="link" onClick={() => os.open("project", u)}>{p.name}</button> : u}</Fragment>;
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

export function Resume() {
  return (
    <div className="viewer">
      <div className="toolbar">
        <a className="btn primary" href={profile.cv} download>Download PDF</a>
        <a className="btn" href={profile.cv} target="_blank" rel="noreferrer">Open PDF<span className="sr"> (opens in a new tab)</span></a>
      </div>
      <div className="paper" tabIndex={0} role="region" aria-label="Résumé"><ResumeSheet heading="h3" /></div>
    </div>
  );
}

export function Contact() {
  const os = useOS();
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(String(f.get("subject")))}&body=${encodeURIComponent(String(f.get("body")))}`;
    os.toast("Opening your email app");
  };
  return (
    <form className="pad mail" onSubmit={send}>
      <div className="mail-row"><span>To</span><strong>{profile.email}</strong><button type="button" className="btn small" onClick={() => copyEmail(os.toast)}>Copy email</button></div>
      <label className="mail-row"><span>Subject</span><input name="subject" required placeholder="A role you might like" autoComplete="off" /></label>
      <label className="mail-body"><span className="sr">Message</span><textarea name="body" required placeholder="Tell me about the team, the role, or the repetitive task you wish would go away." /></label>
      <div className="row">
        <button className="btn primary">Open in email app</button>
        <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub<span className="sr"> (opens in a new tab)</span></a>
        {profile.linkedin && <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn<span className="sr"> (opens in a new tab)</span></a>}
      </div>
      <p className="muted">Your message opens in your own email app, so nothing is stored here.</p>
    </form>
  );
}

const walls: [Wall, string][] = [["amman", "Amman"], ["yalova", "Yalova"], ["plain", "Plain"]];
const themes: [Theme, string][] = [["dark", "Dark"], ["light", "Light"]];
const shortcuts = [
  ["Esc", "Close the front window or menu"],
  ["Alt + `", "Switch between open windows"],
  ["Alt + T", "Switch between desktop and full-screen terminal"],
  ["Arrow keys on a window's icon", "Move it (hold Shift to resize)"],
  ["Tab, Enter", "Move around and open things"],
];

export function Settings() {
  const os = useOS();
  return (
    <div className="pad settings">
      <fieldset><legend>Theme</legend>
        <div className="row">{themes.map(([id, label]) => <label key={id} className="choice"><input type="radio" name="theme" checked={os.theme === id} onChange={() => os.setTheme(id)} />{label}</label>)}</div>
      </fieldset>
      <fieldset><legend>Wallpaper</legend>
        <div className="walls">{walls.map(([id, label]) => (
          <label key={id} className="wall"><span className={`wall-thumb wall-${id}`} /><span><input type="radio" name="wall" checked={os.wall === id} onChange={() => os.setWall(id)} />{label}</span></label>
        ))}</div>
      </fieldset>
      <h3>Keyboard shortcuts</h3>
      <dl className="keys">{shortcuts.map(([k, v]) => <div key={k}><dt><kbd>{k}</kbd></dt><dd>{v}</dd></div>)}</dl>
    </div>
  );
}
