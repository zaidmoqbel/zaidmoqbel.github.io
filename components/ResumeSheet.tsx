import { education, experience, profile, projects, skills } from "@/content";

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function ResumeSheet({ heading: H = "h1" }: { heading?: "h1" | "h3" }) {
  const Sub = H === "h1" ? "h2" : "h4";
  const Item = H === "h1" ? "h3" : "h5";
  return (
    <article className="sheet">
      <header>
        <H className="sheet-name">{profile.name}</H>
        <p className="sheet-role">{profile.headline}</p>
        <p className="sheet-contact">
          <span>{profile.location}</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.website}>{bare(profile.website)}</a>
          <a href={profile.github}>{bare(profile.github)}</a>
          {profile.linkedin && <a href={profile.linkedin}>{bare(profile.linkedin)}</a>}
          <span>{profile.availability}</span>
        </p>
      </header>
      <p>{profile.resumeSummary}</p>

      <Sub>Work experience</Sub>
      {experience.map((j) => (
        <section key={j.org} className="sheet-item">
          <div className="sheet-row"><Item>{j.role}, {j.org}</Item><span>{j.dates}</span></div>
          <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </section>
      ))}

      <Sub>Projects</Sub>
      {projects.filter((p) => p.resume).map((p) => {
        const link = p.links.find((l) => !l.href.includes("#"));
        return (
          <section key={p.slug} className="sheet-item">
            <div className="sheet-row"><Item>{p.name}</Item>{link && <a href={link.href}>{bare(link.href)}</a>}</div>
            <ul>{p.resume!.map((b) => <li key={b}>{b}</li>)}</ul>
            <p className="sheet-stack">{p.stack.join(", ")}</p>
          </section>
        );
      })}

      <Sub>Skills</Sub>
      <dl className="sheet-skills">
        {skills.map((g) => <div key={g.group}><dt>{g.group}</dt><dd>{g.items.map((i) => i.name).join(", ")}</dd></div>)}
      </dl>

      <Sub>Education and languages</Sub>
      <div className="sheet-row"><Item>{education.degree}, {education.school}</Item><span>{education.dates}</span></div>
      <p>{profile.languages.join(", ")}</p>
    </article>
  );
}
