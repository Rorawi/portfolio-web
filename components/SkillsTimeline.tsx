"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiFigma,
  SiGit,
  SiFirebase,
  SiFramer,
} from "react-icons/si";

const SkillsTimeline = () => {
  const experiences = [
    {
      id: 1,
      role: "UX Engineer",
      company: "Hubtel",
      period: "Nov 2023 – Present",
      location: "Accra, Ghana",
      details:
        "Collaborates closely with designers and developers to build and maintain websites for one of Ghana's leading fintech companies. Focuses on creating responsive interfaces and ensuring a seamless, user-centric experience for all digital products.",
      highlights: [
        "Led redesign of core user flows, improving conversion by 25%",
        "Built reusable component library used across 5+ products",
        "Mentored junior developers on React and design best practices",
      ],
    },
    {
      id: 2,
      role: "Frontend Developer Intern",
      company: "Mobile Web Ghana",
      period: "Jun 2023 – Oct 2023",
      location: "Accra, Ghana",
      details:
        "Gained hands-on experience in frontend development, implementing responsive designs and learning best practices for mobile optimization.",
      highlights: [
        "Developed 10+ responsive web pages using React",
        "Improved page load times by 40% through optimization",
        "Collaborated with designers to implement pixel-perfect UIs",
      ],
    },
    {
      id: 3,
      role: "Student / Assistant",
      company: "Soronko Academy",
      period: "Oct 2018",
      location: "Accra, Ghana",
      details:
        "Engaged in nurturing young talent and developing foundational technical skills.",
      highlights: [
        "Taught web development basics to 20+ students",
        "Assisted in curriculum development for coding bootcamp",
      ],
    },
  ];

  const techStack = [
    { name: "React", icon: <SiReact />, color: "text-cyan-400" },
    { name: "Next.js", icon: <SiNextdotjs />, color: "text-white" },
    { name: "TypeScript", icon: <SiTypescript />, color: "text-blue-400" },
    { name: "Tailwind", icon: <SiTailwindcss />, color: "text-cyan-500" },
    { name: "Figma", icon: <SiFigma />, color: "text-purple-400" },
    { name: "Git", icon: <SiGit />, color: "text-orange-500" },
    { name: "Firebase", icon: <SiFirebase />, color: "text-yellow-500" },
    { name: "Framer", icon: <SiFramer />, color: "text-pink-400" },
  ];

  const [expandedId, setExpandedId] = useState<number | null>(1);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="experience" className="section-padding">
      <div className="container-section">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="flex items-center gap-6 mb-4">
            <h2 className="heading-display uppercase tracking-tight">
              Experience & Skills
            </h2>
            <div className="flex-1 h-px bg-gradient-to-r from-white/20 to-transparent" />
          </div>
          <p className="text-muted text-lg max-w-2xl">
            Professional journey and technical expertise.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Experience Timeline */}
          <div className="lg:col-span-2 space-y-4">
            {experiences.map((exp, index) => {
              const isExpanded = expandedId === exp.id;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card cursor-pointer"
                  onClick={() => toggleExpand(exp.id)}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                        <h3 className="heading-md">{exp.role}</h3>
                        <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-white/20" />
                        <p className="text-muted font-medium">{exp.company}</p>
                      </div>
                      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 text-sm text-muted-light">
                        <span>{exp.period}</span>
                        <span className="hidden md:block">•</span>
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 text-muted hover:bg-white/10 transition-colors"
                    >
                      <FiChevronDown size={20} />
                    </motion.div>
                  </div>

                  {/* Expanded Content */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pt-6 mt-6 border-t border-white/10">
                          <p className="text-muted-light leading-relaxed mb-4">
                            {exp.details}
                          </p>
                          {exp.highlights && (
                            <ul className="space-y-2">
                              {exp.highlights.map((highlight, i) => (
                                <li key={i} className="flex items-start gap-3">
                                  <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 shrink-0" />
                                  <span className="text-muted">{highlight}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Tech Stack */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="sticky top-24"
            >
              <h3 className="heading-lg mb-6">Tech Stack</h3>
              <div className="grid grid-cols-2 gap-4">
                {techStack.map((tech, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    whileHover={{ scale: 1.1, y: -4 }}
                    className="card flex flex-col items-center justify-center p-6 text-center group"
                  >
                    <div className={`text-4xl mb-3 ${tech.color} transition-transform group-hover:scale-110`}>
                      {tech.icon}
                    </div>
                    <span className="text-sm font-medium">{tech.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsTimeline;
