import HeroSection from "@/components/HeroSection";
import WhatIDo from "@/components/WhatIDo";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import SkillsTimeline from "@/components/SkillsTimeline";
import ContactSection from "@/components/ContactSection";
import NavbarNew from "@/components/NavbarNew";
import FooterNew from "@/components/FooterNew";

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <NavbarNew />
      <main>
        <HeroSection />
        <WhatIDo />
        <ProjectsShowcase />
        <SkillsTimeline />
        <ContactSection />
      </main>
      <FooterNew />
    </div>
  );
}
