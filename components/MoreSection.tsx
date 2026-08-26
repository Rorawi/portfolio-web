"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const MoreSection = () => {
  const sections = [
    { title: "About me", desc: "Personality & Experience", href: "/about" },
    { title: "Now", desc: "What I’m doing now", href: "/now" },
    { title: "Tools", desc: "Software I use and recommend", href: "/tools" },
    {
      title: "Bookshelf",
      desc: "Books I’m reading and have read",
      href: "/reading",
    },
    { title: "Drawing", desc: "Personal illustrations", href: "/art" },
    { title: "Posts", desc: "Thoughts I’ve shared", href: "/posts" },
  ];

  return (
    <section className="py-20 px-6 md:px-12 max-w-[1400px] mx-auto">
      <div className="flex items-center gap-4 mb-20">
        <h2 className="text-2xl md:text-3xl font-extrabold uppercase tracking-tight">
          More
        </h2>
        <div className="flex-1 h-[1px] bg-black/10"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {sections.map((section, i) => (
          <Link key={i} href={section.href} className="group">
            <motion.div
              whileHover={{ x: 10 }}
              className="border-t border-black/10 pt-8"
            >
              <h3 className="text-2xl font-bold uppercase mb-2 group-hover:text-black/60 transition-colors">
                {section.title}
              </h3>
              <p className="text-black/40 font-medium">{section.desc}</p>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default MoreSection;
