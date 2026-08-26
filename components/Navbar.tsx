"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logoBlack from "./images/wini-black.png";
import { FiMoreHorizontal } from "react-icons/fi";

const Navbar = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Work", href: "/" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* Top Header Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${scrolled ? "py-4" : "py-8"}`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link
            href="/"
            className="transition-transform hover:scale-105 active:scale-95"
          >
            <Image
              src={logoBlack}
              alt="Winifred Asante Logo"
              width={60}
              height={60}
              className="w-12 h-auto"
            />
          </Link>

          {/* Top right links (optional, some sites show them here too) */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-black/60 ${pathname === link.href ? "text-black" : "text-black/40"}`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </header>

      {/* Floating Bottom Dock */}
      <nav className="nav-dock">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className={`nav-item ${pathname === link.href ? "active bg-white shadow-sm" : ""}`}
          >
            {link.name} {link.name === "Work" && "/"}
          </Link>
        ))}
        <button className="nav-item flex items-center justify-center p-2">
          <FiMoreHorizontal size={20} />
        </button>
      </nav>
    </>
  );
};

export default Navbar;
