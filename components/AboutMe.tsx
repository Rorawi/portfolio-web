"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import profileImg from "./images/Wini3.jpg";

const AboutMe = () => {
  const stickers = [
    {
      src: "/images/stickers/burger.png",
      top: "10%",
      left: "-10%",
      rotate: -15,
      size: 80,
    },
    {
      src: "/images/stickers/rainbow.png",
      bottom: "10%",
      left: "0%",
      rotate: 10,
      size: 100,
    },
    {
      src: "/images/stickers/headphones.png",
      top: "40%",
      right: "-15%",
      rotate: 15,
      size: 90,
    },
    {
      src: "/images/stickers/gameboy.png",
      bottom: "25%",
      right: "-10%",
      rotate: -10,
      size: 85,
    },
  ];

  return (
    <section
      id="about"
      className="py-24 px-6 md:px-12 max-w-[1400px] mx-auto overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        {/* Text Content */}
        <div className="space-y-16">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold uppercase tracking-tight">
              Who are you?
            </h2>
            <p className="text-lg md:text-xl text-black/60 leading-relaxed font-medium">
              I’m Winifred, a naturally curious designer and developer who
              learned typing before writing. I’m addicted to learning, have high
              standards, but know how and when to settle for good enough (done
              is better than perfect).
            </p>

            <motion.a
              href="/WinifredAsanteResume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              className="bg-white/50 border border-black/5 rounded-2xl p-6 flex items-center gap-4 cursor-pointer hover:shadow-lg transition-all max-w-sm"
            >
              <span className="text-2xl">📒</span>
              <div>
                <p className="font-bold">Working with me?</p>
                <p className="text-blue-500 font-bold">Read my Manual →</p>
              </div>
            </motion.a>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold uppercase tracking-tight">
              What do you do professionally?
            </h2>
            <p className="text-lg md:text-xl text-black/60 leading-relaxed font-medium">
              I design digital interfaces and build websites. My strongest
              skills are{" "}
              <span className="text-black font-bold">UX Engineering</span>,{" "}
              <span className="text-black font-bold">Frontend Development</span>
              , and <span className="text-black font-bold">User Research</span>.
            </p>
            <p className="text-lg md:text-xl text-black/60 leading-relaxed font-medium">
              Currently working at{" "}
              <span className="text-black font-bold">Hubtel</span> where I
              collaborate to build and maintain interfaces for one of Ghana's
              leading fintech companies. Previously, I was a Frontend Engineer
              at{" "}
              <span className="text-blue-500 font-bold underline cursor-pointer">
                Mobile Web Ghana
              </span>
              .
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold uppercase tracking-tight">
              What makes you tick?
            </h2>
            <p className="text-lg md:text-xl text-black/60 leading-relaxed font-medium">
              Challenges I can rise up to. I want to do good in the world. I
              don’t feel I have yet. All sorts of projects excite me, but the
              ones I crave are those that’ll help others: software that makes
              your life easier, apps that brighten your day, websites that
              promote equal rights.
            </p>
          </div>
        </div>

        {/* Visual Content (Photo + Stickers) */}
        <div className="relative pt-12">
          <div className="relative w-full aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl">
            <Image
              src={profileImg}
              alt="Winifred Asante"
              className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
              priority
            />
          </div>

          {/* Stickers overlay */}
          {stickers.map((sticker, i) => (
            <motion.div
              key={i}
              className="sticker"
              style={{
                top: sticker.top,
                bottom: sticker.bottom,
                left: sticker.left,
                right: sticker.right,
              }}
              initial={{ scale: 0, rotate: 0 }}
              whileInView={{ scale: 1, rotate: sticker.rotate }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
                delay: 0.5 + i * 0.1,
              }}
            >
              <Image
                src={sticker.src}
                alt="Sticker"
                width={sticker.size}
                height={sticker.size}
                className="w-auto h-auto"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
