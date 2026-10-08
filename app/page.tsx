import HeroSection from "@/components/HeroSection";
import WhatIDo from "@/components/WhatIDo";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import SkillsTimeline from "@/components/SkillsTimeline";
import ContactSection from "@/components/ContactSection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <WhatIDo />
        <ProjectsShowcase />
        <SkillsTimeline />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
