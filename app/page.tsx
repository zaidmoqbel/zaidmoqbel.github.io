import Shell from "@/components/Shell";
import { education, profile } from "@/content";
import { siteUrl } from "./site-url";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.headline,
  description: profile.tagline,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Amman", addressCountry: "JO" },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  knowsLanguage: profile.languages,
  sameAs: [profile.github, profile.linkedin].filter(Boolean),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Shell />
    </>
  );
}
