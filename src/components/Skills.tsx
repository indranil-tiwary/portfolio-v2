"use client";

import { motion } from "framer-motion";

const skills = [
  "React", "Next.js", "TypeScript", "Node.js", "Python", 
  "HTML5 Canvas", "Tailwind CSS", "Framer Motion", "AWS", 
  "System Design", "Product Engineering"
];

const certifications = [
  "Executive PG Programme in ML & AI (IIIT Bangalore)",
  "Applied CS with Android",
  "Try SQL"
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 bg-[#121212] relative z-10 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-24">
            
            {/* Tech Stack */}
            <div>
                <motion.h3 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl mb-8"
                >
                    <span className="font-black">Tech</span> <span className="font-thin italic">Stack</span>
                </motion.h3>
                <div className="flex flex-wrap gap-4">
                    {skills.map((skill, index) => (
                        <motion.span
                            key={skill}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white/90 hover:bg-white/10 transition-colors cursor-default"
                        >
                            {skill}
                        </motion.span>
                    ))}
                </div>
            </div>

            {/* Certifications */}
            <div>
                <motion.h3 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl mb-8"
                >
                    <span className="font-black">Certifications</span>
                </motion.h3>
                <div className="space-y-6">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={cert}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center gap-4"
                        >
                            <div className="w-2 h-2 rounded-full bg-blue-500" />
                            <p className="text-xl text-white/80">{cert}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

        </div>
      </div>
    </section>
  );
}
