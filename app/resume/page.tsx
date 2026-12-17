import type { Metadata } from "next";
import ResumeSheet from "@/components/ResumeSheet";
import { profile } from "@/content";

export const metadata: Metadata = {
  title: "Résumé",
  description: `One-page résumé of ${profile.name}, ${profile.headline} in ${profile.location}.`,
  alternates: { canonical: "/resume/" },
};

export default function ResumePage() {
  return (
    <div className="quickview">
      <nav className="toolbar" aria-label="Résumé actions">
        <a className="btn primary" href={`mailto:${profile.email}`}>Email me</a>
        <a className="btn" href={profile.cv} download>Download PDF</a>
        <a className="btn" href="/">Explore ZaidOS</a>
      </nav>
      <main className="paper"><ResumeSheet /></main>
    </div>
  );
}
