"use client";

import React from "react";
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from "react-icons/fi";
import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socials = [
    {
      name: "GitHub",
      icon: <FiGithub />,
      href: "https://github.com/Rorawi",
    },
    {
      name: "LinkedIn",
      icon: <FiLinkedin />,
      href: "https://www.linkedin.com/in/winifredasantewaaasante",
    },
    {
      name: "Email",
      icon: <FiMail />,
      href: "mailto:winifredasante15@gmail.com",
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/10">
      <div className="container-section section-padding">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left: Logo & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <a
              href="#home"
              className="text-2xl font-bold tracking-tight hover:text-gradient transition-all"
            >
              Winifred Asante
            </a>
            <p className="text-muted text-sm">
              © {currentYear} All rights reserved.
            </p>
          </div>

          {/* Center: Social Links */}
          <div className="flex items-center gap-4">
            {socials.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target={social.name !== "Email" ? "_blank" : "_self"}
                rel={social.name !== "Email" ? "noopener noreferrer" : ""}
                whileHover={{ y: -4, scale: 1.1 }}
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all text-muted hover:text-foreground"
                aria-label={social.name}
              >
                <span className="text-xl">{social.icon}</span>
              </motion.a>
            ))}
          </div>

          {/* Right: Back to Top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -4 }}
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all text-muted hover:text-foreground"
            aria-label="Back to top"
          >
            <FiArrowUp className="text-xl" />
          </motion.button>
        </div>

        {/* Bottom: Additional Links (Optional) */}
        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-muted-light text-sm">
            Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
