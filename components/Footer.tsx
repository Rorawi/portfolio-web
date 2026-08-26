"use client";

import React from "react";
import { FaLinkedin, FaGithub, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  const socialLinks = [
    {
      icon: <FaLinkedin size={20} />,
      href: "https://www.linkedin.com/in/winifredasantewaaasante",
    },
    { icon: <FaGithub size={20} />, href: "https://github.com/Rorawi" },
    {
      icon: <FaInstagram size={20} />,
      href: "https://www.instagram.com/asantewinifred_/",
    },
    { icon: <FaTwitter size={20} />, href: "#" },
  ];

  const footerLinks = [
    {
      title: "Explore",
      links: [
        { name: "Posts", href: "/posts" },
        { name: "Drawing", href: "/art" },
        { name: "Reading", href: "/reading" },
      ],
    },
    {
      title: "Meta",
      links: [
        { name: "Tools", href: "/tools" },
        { name: "Now", href: "/now" },
        { name: "Contact", href: "/contact" },
      ],
    },
  ];

  return (
    <footer className="py-20 px-6 md:px-12 border-t border-black/5 bg-white/30">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-12">
          {/* Socials & Info */}
          <div className="space-y-8">
            <div className="flex gap-4">
              {socialLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-black/5 flex items-center justify-center text-black/40 hover:text-black hover:border-black/20 transition-all hover:scale-105"
                >
                  {link.icon}
                </a>
              ))}
            </div>
            <p className="text-sm font-medium text-black/40 max-w-xs">
              UX Engineer & Frontend Engineer based in Ghana, working
              internationally. Obsessed with clean code and better experiences.
            </p>
          </div>

          {/* Links Grid */}
          <div className="flex gap-12 md:gap-24">
            {footerLinks.map((group, i) => (
              <div key={i} className="space-y-6">
                <h4 className="text-xs font-bold uppercase tracking-widest text-black/20">
                  {group.title}
                </h4>
                <ul className="space-y-4">
                  {group.links.map((link, j) => (
                    <li key={j}>
                      <a
                        href={link.href}
                        className="text-sm border-b border-transparent hover:border-black/20 transition-all"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-black/20 uppercase tracking-widest">
          <p>© 2026 Winifred Asante</p>
          <p>Custom Code • Made with ❤️</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
