"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-[#121212] relative z-10 border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-8xl mb-12 tracking-tight leading-tight"
        >
            <span className="font-thin">Let's build something</span> <br/> 
            <span className="font-black italic bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
                Extraordinary.
            </span>
        </motion.h2>

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16"
        >
            <a 
                href="mailto:indraniltiwary@hotmail.com" 
                className="text-xl md:text-2xl text-white/60 hover:text-white transition-colors border-b border-transparent hover:border-white pb-1"
            >
                indraniltiwary@hotmail.com
            </a>
            <a 
                href="https://linkedin.com/in/indraniltiwary" 
                target="_blank"
                rel="noreferrer"
                className="text-xl md:text-2xl text-white/60 hover:text-white transition-colors border-b border-transparent hover:border-white pb-1"
            >
                LinkedIn Profile
            </a>
        </motion.div>
        
        <div className="mt-32 text-white/20 text-sm">
            © {new Date().getFullYear()} Indranil Tiwary. All rights reserved.
        </div>
      </div>
    </section>
  );
}
