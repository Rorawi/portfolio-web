"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { HiOutlineDownload } from "react-icons/hi";
import profileImg from "./images/Wini2.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center section-padding">
      <div className="container-section">
        <div className="max-w-5xl mx-auto text-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-12 flex justify-center"
          >
            <div className="relative">
              <div className="w-32 h-32 rounded-full overflow-hidden ring-4 ring-white/10">
                <Image
                  src={profileImg}
                  alt="Winifred Asante"
                  width={128}
                  height={128}
                  className="object-cover w-full h-full object-top"
                  priority
                />
              </div>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h1 className="heading-hero mb-6">
              Craft experiences.
              <br />
              <span className="text-gradient">Build interfaces.</span>
            </h1>
          </motion.div>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-muted max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            UX & Frontend Engineer specializing in crafting engaging user experiences 
            and beautiful, responsive interfaces, with a strong focus on user-centered 
            design and seamless interactivity.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a
              href="#contact"
              className="btn-primary inline-flex items-center gap-2"
            >
              Get In Touch
            </a>
            <a
              href="https://docs.google.com/document/d/1gFZPlYrHJEC5G5NSRwdQ7kcW-mcg4txbl8Kw5LLpC3M/edit?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-2"
            >
              <span>My Resume</span>
              <HiOutlineDownload className="text-xl" />
            </a>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-20"
          >
            <a href="#what-i-do" className="inline-block">
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2"
              >
                <motion.div
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="w-1.5 h-1.5 bg-white/40 rounded-full"
                />
              </motion.div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
