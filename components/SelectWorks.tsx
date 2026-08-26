"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  LuFigma,
  LuCode,
  LuComponent,
  LuLayoutDashboard,
} from "react-icons/lu";

const SelectWorks = () => {
  const categories = [
    {
      title: "Visual Design",
      icon: <LuFigma size={48} />,
      color: "bg-orange-50 text-orange-500",
      desc: "Crafting beautiful interfaces",
    },
    {
      title: "System",
      icon: <LuComponent size={48} />,
      color: "bg-blue-50 text-blue-500",
      desc: "Design systems & components",
    },
    {
      title: "Design",
      icon: <LuLayoutDashboard size={48} />,
      color: "bg-purple-50 text-purple-500",
      desc: "UX & Product thinking",
    },
    {
      title: "Dev",
      icon: <LuCode size={48} />,
      color: "bg-green-50 text-green-500",
      desc: "Ready for development",
    },
  ];

  const projects = [
    {
      title: "SHOPFLIX.GR",
      tags: "Design System • UI • Product",
      year: "2023—2025",
      link: "#",
      type: "Case study",
    },
    {
      title: "PLANTGUARD",
      tags: "React • Firebase • UX",
      year: "2024",
      link: "https://plantguard-pink.vercel.app/",
      type: "Live",
    },
    {
      title: "S-DIAA",
      tags: "Next.js • Tailwind • NGO",
      year: "2024",
      link: "https://s-diaa.org/",
      type: "Live",
    },
  ];

  return (
    <section id="work" className="py-20 px-6 md:px-12 max-w-[1400px] mx-auto">
      <div className="flex items-center gap-4 mb-20">
        <h2 className="text-2xl md:text-3xl font-extrabold uppercase tracking-tight">
          Select Works
        </h2>
        <div className="flex-1 h-[1px] bg-black/10"></div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-32">
        {categories.map((cat, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -8, scale: 1.02 }}
            className="aspect-square rounded-[2rem] bg-white border border-black/5 shadow-sm p-8 flex flex-col justify-between group transition-shadow hover:shadow-xl"
          >
            <div
              className={`w-16 h-16 rounded-2xl ${cat.color} flex items-center justify-center transition-transform group-hover:scale-110`}
            >
              {cat.icon}
            </div>
            <div>
              <h3 className="font-bold text-xl mb-1">{cat.title}</h3>
              <p className="text-sm text-black/40">{cat.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Projects List */}
      <div className="space-y-12">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group block"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-black/10 pb-12 transition-colors group-hover:border-black/30">
              <div className="space-y-4">
                <h3 className="text-4xl md:text-6xl font-extrabold tracking-tighter uppercase transition-transform group-hover:translate-x-2">
                  {project.title}
                </h3>
                <p className="text-black/40 font-medium">{project.tags}</p>
              </div>

              <div className="flex items-center gap-8 text-black/40 font-medium">
                <span>{project.year}</span>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-black transition-colors hover:text-black/60 flex items-center gap-2"
                >
                  {project.type} <span>→</span>
                </a>
              </div>
            </div>
          </motion.div>
        ))}

        {/* More link section */}
        <div className="pt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-2xl font-bold hover:gap-4 transition-all uppercase tracking-tight"
          >
            Websites <span className="text-black/20">→</span>
          </a>
          <p className="text-black/40 max-w-sm mt-2">
            Some of my favorite websites that I’ve designed and coded for
            clients.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SelectWorks;
