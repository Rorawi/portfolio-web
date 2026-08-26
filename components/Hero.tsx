"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaDribbble, FaTwitter } from "react-icons/fa";
import profileImg from "./images/Wini3.jpg";

const Hero = () => {
  const socialLinks = [
    {
      icon: <FaLinkedin size={24} />,
      href: "https://www.linkedin.com/in/winifredasantewaaasante",
    },
    { icon: <FaGithub size={24} />, href: "https://github.com/Rorawi" },
    { icon: <FaTwitter size={24} />, href: "#" },
    { icon: <FaDribbble size={24} />, href: "#" },
  ];

  const previewProjects = [
    { src: "/images/project1.png", alt: "Project 1" },
    { src: "/images/project2.png", alt: "Project 2" },
    { src: "/images/project3.png", alt: "Project 3" },
  ];

  return (
    <section className="pt-32 pb-20 px-6 md:px-12 max-w-[1400px] mx-auto overflow-hidden">
      <div className="flex flex-col gap-6">
        {/* Intro Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs md:text-sm font-bold tracking-widest text-black/40 uppercase"
        >
          Hi ~ I’m Winifred, a digital
        </motion.p>

        {/* Huge Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="heading-xl text-[#1A1D23]"
        >
          UX Engineer & <br /> Frontend Engineer.
        </motion.h1>

        {/* Profile & Socials Bar */}
        <div className="flex items-center gap-6 mt-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-sm"
          >
            <Image
              src={profileImg}
              alt="Winifred Asante"
              className="w-full h-full object-cover object-top"
              width={64}
              height={64}
            />
          </motion.div>

          <div className="flex-1 h-[1px] bg-black/10 hidden md:block"></div>

          <div className="flex gap-6 items-center">
            {socialLinks.map((link, i) => (
              <motion.a
                key={i}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.4 + i * 0.1 }}
                className="text-black/40 hover:text-black transition-all hover:scale-110 active:scale-90"
              >
                {link.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Horizontal Project Previews */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 -mx-6 md:-mx-12"
        >
          <div className="flex gap-4 overflow-x-auto px-6 md:px-12 no-scrollbar pb-8 snap-x">
            {previewProjects.map((project, i) => (
              <div
                key={i}
                className="min-w-[280px] md:min-w-[450px] aspect-[4/3] rounded-3xl overflow-hidden bg-white/50 border border-black/5 shadow-sm snap-center group"
              >
                <Image
                  src={project.src}
                  alt={project.alt}
                  width={600}
                  height={450}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Currently at Label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="bg-white/40 backdrop-blur-sm border border-black/5 rounded-2xl py-3 px-6 self-start text-sm md:text-base flex items-center gap-2 mt-4"
        >
          <span className="text-black/40">Currently at</span>
          <span className="font-bold">Hubtel</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
