"use client";

import React from "react";
import { motion } from "framer-motion";
import { FiMail, FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";

const ContactSection = () => {
  const socials = [
    {
      name: "Email",
      icon: <FiMail />,
      href: "mailto:winifredasante15@gmail.com",
      handle: "winifredasante15@gmail.com",
    },
    {
      name: "GitHub",
      icon: <FiGithub />,
      href: "https://github.com/yourusername",
      handle: "@yourusername",
    },
    {
      name: "LinkedIn",
      icon: <FiLinkedin />,
      href: "https://linkedin.com/in/yourprofile",
      handle: "Winifred Asante",
    },
    {
      name: "Twitter",
      icon: <FiTwitter />,
      href: "https://twitter.com/yourusername",
      handle: "@yourusername",
    },
  ];

  return (
    <section id="contact" className="section-padding">
      <div className="container-section">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="heading-display mb-6">
              Let's Work Together
            </h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              I'm always open to discussing new projects, creative ideas, or opportunities 
              to be part of your vision. Feel free to reach out!
            </p>
          </motion.div>

          {/* Primary CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-20"
          >
            <a
              href="mailto:winifredasante15@gmail.com"
              className="btn-primary inline-flex items-center gap-2 text-xl px-8 py-4"
            >
              <FiMail />
              Get In Touch
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p className="text-muted mb-8">Or connect with me on</p>
            <div className="flex flex-wrap justify-center gap-6">
              {socials.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target={social.name !== "Email" ? "_blank" : "_self"}
                  rel={social.name !== "Email" ? "noopener noreferrer" : ""}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group"
                >
                  <span className="text-xl text-muted-light group-hover:text-foreground transition-colors">
                    {social.icon}
                  </span>
                  <div className="text-left">
                    <div className="text-xs text-muted-light">{social.name}</div>
                    <div className="text-sm font-medium">{social.handle}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
