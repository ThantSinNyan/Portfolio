import type { Metadata } from "next";
import {
  About,
  Contact,
  Education,
  Experience,
  Hero,
  Projects,
  Skills,
} from "@/components/sections/home-sections";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: profile.url,
    jobTitle: "Software Developer",
    description: profile.seoDescription,
    email: profile.email,
    sameAs: [profile.github, profile.linkedin],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bangkok",
      addressCountry: "TH",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Assumption University of Thailand",
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
    </>
  );
}
