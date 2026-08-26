"use client";

import React from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="pt-40 pb-20 px-6 md:px-12 max-w-[1400px] mx-auto">
        <div className="max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="heading-xl mb-12"
          >
            Let's work <br /> together.
          </motion.h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div className="space-y-8">
              <p className="text-2xl font-medium text-black/60 leading-relaxed">
                I’m currently available for freelance projects and full-time
                opportunities.
              </p>
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-black/20">
                  Email
                </p>
                <a
                  href="mailto:winifredasante15@gmail.com"
                  className="text-2xl font-bold border-b-2 border-black/10 hover:border-black transition-all"
                >
                  winifredasante15@gmail.com
                </a>
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-black/20">
                  Socials
                </p>
                <div className="flex flex-col gap-4">
                  <a
                    href="https://www.linkedin.com/in/winifredasantewaaasante"
                    className="text-xl font-bold hover:text-black/60 transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="https://github.com/Rorawi"
                    className="text-xl font-bold hover:text-black/60 transition-colors"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://www.instagram.com/asantewinifred_/"
                    className="text-xl font-bold hover:text-black/60 transition-colors"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
