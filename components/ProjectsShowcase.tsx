"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FiExternalLink, FiArrowRight } from "react-icons/fi";

const ProjectsShowcase = () => {
  const projects = [
    {
      title: "SHOPFLIX.GR",
      description: "Comprehensive design system and UI overhaul for a modern e-commerce platform. Built scalable components and established consistent design patterns across the entire product.",
      tags: ["Design System", "UI/UX", "Product Design"],
      year: "2023—2025",
      link: "#",
      type: "Case study",
      image: null, // No image available
      results: ["Improved consistency", "Faster development", "Better UX"],
    },
    {
      title: "PLANTGUARD",
      description: "A React-based plant monitoring application with Firebase backend. Features real-time plant health tracking, watering schedules, and personalized care recommendations.",
      tags: ["React", "Firebase", "UX Design"],
      year: "2024",
      link: "https://plantguard-pink.vercel.app/",
      type: "Live",
      image: "/images/plantguard.png",
      results: ["Real-time monitoring", "User-friendly interface", "Cloud sync"],
    },
    {
      title: "S-DIAA",
      description: "Next.js website for a non-profit organization focused on digital inclusion. Designed and developed a fully responsive, accessible platform with Tailwind CSS.",
      tags: ["Next.js", "Tailwind CSS", "NGO"],
      year: "2024",
      link: "https://s-diaa.org/",
      type: "Live",
      image: "/images/sdiaa.png",
      results: ["Mobile-first design", "WCAG compliant", "Fast performance"],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="projects" className="section-padding">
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
              Featured Projects
            </h2>
            <div className="flex-1 h-px bg-gradient-to-r from-white/20 to-transparent" />
          </div>
          <p className="text-muted text-lg max-w-2xl">
            Selected work that showcases my approach to design and development.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-24"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group"
            >
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Project Image */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                  className={`relative aspect-video rounded-3xl overflow-hidden bg-gradient-to-br ${
                    index % 3 === 0
                      ? "from-purple-500/20 to-blue-500/20"
                      : index % 3 === 1
                      ? "from-green-500/20 to-teal-500/20"
                      : "from-orange-500/20 to-pink-500/20"
                  } ${index % 2 === 0 ? "lg:order-1" : "lg:order-2"}`}
                >
                  {/* Project image or placeholder */}
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-6xl font-bold text-white/10">
                        {project.title}
                      </div>
                    </div>
                  )}
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <a
                      href={project.link}
                      target={project.type === "Live" ? "_blank" : "_self"}
                      rel={project.type === "Live" ? "noopener noreferrer" : ""}
                      className="btn-primary inline-flex items-center gap-2"
                    >
                      View {project.type}
                      <FiExternalLink />
                    </a>
                  </div>
                </motion.div>

                {/* Project Details */}
                <div className={index % 2 === 0 ? "lg:order-2" : "lg:order-1"}>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-sm font-bold text-muted uppercase tracking-widest">
                      {project.year}
                    </span>
                    <div className="h-1 w-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" />
                  </div>

                  <h3 className="heading-xl mb-6 group-hover:text-gradient transition-all duration-300">
                    {project.title}
                  </h3>

                  <p className="text-muted-light text-lg leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Results */}
                  <div className="space-y-2 mb-8">
                    {project.results.map((result, resultIndex) => (
                      <div key={resultIndex} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                        <span className="text-muted">{result}</span>
                      </div>
                    ))}
                  </div>

                  {/* Link */}
                  <a
                    href={project.link}
                    target={project.type === "Live" ? "_blank" : "_self"}
                    rel={project.type === "Live" ? "noopener noreferrer" : ""}
                    className="inline-flex items-center gap-2 text-lg font-semibold link-underline group/link"
                  >
                    View {project.type}
                    <FiArrowRight className="transition-transform group-hover/link:translate-x-1" />
                  </a>
                </div>
              </div>

              {/* Divider */}
              {index < projects.length - 1 && (
                <div className="mt-24 divider-gradient" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsShowcase;
