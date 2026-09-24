import { createFileRoute } from "@tanstack/react-router";

import { Nav, ScrollProgress } from "@/components/portfolio/Nav";
import { EasterEgg } from "@/components/portfolio/EasterEgg";
import { MotionEffects } from "@/components/portfolio/MotionEffects";
import { TechTicker } from "@/components/portfolio/TechTicker";
import { useReveal } from "@/hooks/use-reveal";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Skills } from "@/sections/Skills";
import { Certifications } from "@/sections/Certifications";
import { Projects } from "@/sections/Projects";
import { Hackathons } from "@/sections/Hackathons";
import { Journey } from "@/sections/Journey";
import { GitHubSection } from "@/sections/GitHubSection";
import { Resume } from "@/sections/Resume";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";

const title = "Kaushal Bhalerao — Frontend Developer & UI/UX Portfolio";
const description =
  "Portfolio of Kaushal Bhalerao, a Computer Science student and frontend developer building AI-assisted products, hackathon prototypes and user-centered interfaces.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://build-with-kaushal.lovable.app/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://build-with-kaushal.lovable.app/" }],
  }),
  component: Index,
});

function Index() {
  useReveal();

  return (
    <>
      <ScrollProgress />
      <MotionEffects />
      <Nav />
      <main>
        <Hero />
        <TechTicker />
        <About />
        <Skills />
        <Certifications />
        <Projects />
        <Hackathons />
        <Journey />
        <GitHubSection />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <EasterEgg />
    </>
  );
}
