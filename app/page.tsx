import React from "react";
import Hero from "../components/Hero";
import Experience from "../components/Experience";
import SelectWorks from "../components/SelectWorks";
import MoreSection from "../components/MoreSection";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Experience />
      <SelectWorks />
      {/* <MoreSection /> */}
      <Footer />
    </main>
  );
}
