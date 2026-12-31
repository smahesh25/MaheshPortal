import { About } from "@/components/sections/about";
import { Approach } from "@/components/sections/approach";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import { Work } from "@/components/sections/work";
import { site } from "@/content/site";

// JSON-LD so search engines and AI crawlers understand who this is.
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressRegion: "Minnesota", addressCountry: "US" },
  sameAs: [site.social.linkedin, site.social.github],
  knowsAbout: [
    "Artificial Intelligence",
    "Multi-Agent Systems",
    "Large Language Models",
    "Platform Engineering",
    "Software Engineering Leadership",
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Hero />
      <About />
      <Work />
      <Approach />
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}
