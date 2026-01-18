"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/#about" },
  { name: "Experience", href: "/#timeline" },
  { name: "Skills", href: "/#skills" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 pointer-events-none"
    >
      {/* Logo */}
      <Link href="/" className="pointer-events-auto text-2xl md:text-3xl text-white relative z-50">
        <span className="font-black">Indranil</span><span className="font-thin italic">Tiwary</span>
      </Link>

      {/* Nav Pill */}
      <div className="hidden md:block absolute left-1/2 -translate-x-1/2 pointer-events-auto">
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-8 py-4 shadow-lg shadow-black/20">
          <ul className="flex items-center gap-8 text-sm font-medium text-white/80">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link 
                  href={item.href} 
                  className="hover:text-white transition-colors relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile Menu Placeholder / or empty div to balance flex if needed, but absolute centering handles it */}
      <div className="w-8 shrink-0 md:hidden" /> 
    </motion.nav>
  );
}
