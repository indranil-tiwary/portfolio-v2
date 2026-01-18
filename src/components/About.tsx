"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-32 bg-[#121212] relative z-10">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl mb-12"
        >
          <span className="font-thin italic">The</span> <span className="font-black">Backstory</span>
        </motion.h2>
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.2 }}
           className="text-lg md:text-2xl text-white/70 leading-relaxed space-y-8 font-light"
        >
          <p>
            I don't just write code; I <span className="text-white font-medium">architect leverage</span>. From mentoring 100+ students to leading tech communities across India, I believe in building systems that empower others.
          </p>
          <p>
            My philosophy? <strong className="text-white font-bold italic">Clean UX meets Scalable Architecture.</strong> A mindset forged at <span className="text-white">CoinDCX</span>, honed at <span className="text-white">PeopleGrove</span>, and now driving the future of equity at <span className="text-white">Incentiv</span>.
          </p>
          <p>
            I learned the value of equity the hard way—walking away from a million-dollar illiquid ESOP. That lesson became my mission: <span className="text-white font-medium italic">Making equity infrastructure accessible, transparent, and founder-friendly.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
