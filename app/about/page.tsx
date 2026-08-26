import React from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import AboutMe from "../../components/AboutMe";
import MoreSection from "../../components/MoreSection";

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <AboutMe />
      </div>
      <MoreSection />
      <Footer />
    </main>
  );
}
