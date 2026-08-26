"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: "UX Engineer",
      company: "Hubtel",
      period: "Nov 2023 – Present",
      location: "Accra, Ghana",
      details:
        "Collaborates closely with designers and developers to build and maintain websites for one of Ghana's leading fintech companies. Focuses on creating responsive interfaces and ensuring a seamless, user-centric experience for all digital products.",
    },
    {
      id: 2,
      role: "Frontend Developer Intern",
      company: "Mobile Web Ghana",
      period: "Jun 2023 – Oct 2023",
      location: "Accra, Ghana",
      details:
        "Gained hands-on experience in frontend development, implementing responsive designs and learning best practices for mobile optimization.",
    },
    {
      id: 3,
      role: "Student / Assistant",
      company: "Soronko Academy",
      period: "Oct 2018",
      location: "Accra, Ghana",
      details:
        "Engaged in nurturing young talent and developing foundational technical skills.",
    },
  ];

  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section
      id="experience"
      className="py-20 px-6 md:px-12 max-w-[1400px] mx-auto"
    >
      <div className="flex items-center gap-4 mb-16">
        <h2 className="text-2xl md:text-3xl font-extrabold uppercase tracking-tight">
          Experience
        </h2>
        <div className="flex-1 h-[1px] bg-black/10"></div>
      </div>

      <div className="max-w-4xl space-y-4">
        {experiences.map((exp) => {
          const isExpanded = expandedId === exp.id;
          return (
            <motion.div
              key={exp.id}
              className="border border-black/10 rounded-2xl overflow-hidden bg-white/50 transition-colors hover:bg-white"
            >
              <button
                onClick={() => toggleExpand(exp.id)}
                className="w-full text-left px-6 py-6 flex items-center justify-between gap-4 cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
                  <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tight">
                    {exp.role}
                  </h3>
                  <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-black/20"></span>
                  <p className="text-black/60 font-medium text-lg">
                    {exp.company}
                  </p>
                </div>

                <div className="flex items-center gap-6">
                  <span className="hidden md:block text-sm font-bold text-black/40 uppercase tracking-widest">
                    {exp.period}
                  </span>
                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center shrink-0 text-black/60"
                  >
                    <FiChevronDown size={20} />
                  </motion.div>
                </div>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-8 pt-4 border-t border-black/5">
                      <div className="md:hidden mb-4">
                        <span className="text-xs font-bold text-black/40 uppercase tracking-widest">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-black/60 leading-relaxed font-medium md:text-lg max-w-3xl">
                        {exp.details}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Experience;
