"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  LuFigma,
  LuCode,
  LuComponent,
  LuLayoutDashboard,
} from "react-icons/lu";

const WhatIDo = () => {
  const services = [
    {
      title: "Visual Design",
      icon: <LuFigma size={40} />,
      description: "Crafting beautiful, pixel-perfect interfaces that delight users and elevate brands.",
      color: "from-orange-500/10 to-orange-500/5",
      iconColor: "text-orange-500",
    },
    {
      title: "Design Systems",
      icon: <LuComponent size={40} />,
      description: "Building scalable component libraries and design systems for consistent user experiences.",
      color: "from-blue-500/10 to-blue-500/5",
      iconColor: "text-blue-500",
    },
    {
      title: "UX Engineering",
      icon: <LuLayoutDashboard size={40} />,
      description: "Bridging design and development to create seamless, user-centric experiences with technical precision.",
      color: "from-purple-500/10 to-purple-500/5",
      iconColor: "text-purple-500",
    },
    {
      title: "Development",
      icon: <LuCode size={40} />,
      description: "Transforming designs into responsive, performant, and accessible web applications.",
      color: "from-green-500/10 to-green-500/5",
      iconColor: "text-green-500",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="what-i-do" className="section-padding">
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
              What I Do
            </h2>
            <div className="flex-1 h-px bg-gradient-to-r from-white/20 to-transparent" />
          </div>
          <p className="text-muted text-lg max-w-2xl">
            Bridging the gap between design and development to create exceptional digital experiences.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                y: -8,
                scale: 1.02,
                transition: { duration: 0.3 },
              }}
              className="group relative"
            >
              <div className="card h-full flex flex-col">
                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 ${service.iconColor} transition-transform group-hover:scale-110 duration-300`}>
                  {service.icon}
                </div>

                {/* Content */}
                <h3 className="heading-md mb-3">{service.title}</h3>
                <p className="text-muted-light leading-relaxed">
                  {service.description}
                </p>

                {/* Hover Effect Gradient */}
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhatIDo;
