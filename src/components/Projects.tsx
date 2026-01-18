"use client";

import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "Incentiv",
    category: "Co-Founder",
    description: "Building the future of sales commissions and incentives management.",
  },
  {
    id: 2,
    title: "CoinDCX",
    category: "Fintech / Crypto",
    description: "Scaled India's largest crypto exchange platform as a Full Stack Developer.",
  },
  {
    id: 3,
    title: "PeopleGrove",
    category: "EdTech",
    description: "Connecting students with mentors to bridge the gap between education and career.",
  },
  {
    id: 4,
    title: "EngineerBabu",
    category: "Service Agency",
    description: "Delivered high-quality digital solutions for startups and enterprises.",
  },
];

export default function Projects() {
  return (
    <section className="relative z-20 min-h-screen bg-[#121212] px-4 py-24 md:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold mb-16 text-white"
        >
          Selected Works
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors duration-500"
            >
              <div className="aspect-video w-full bg-gradient-to-br from-white/5 to-transparent relative">
                 {/* Placeholder for project image */}
                 <div className="absolute inset-0 flex items-center justify-center text-white/20 font-bold text-6xl">
                    {project.id}
                 </div>
              </div>
              <div className="p-8">
                <p className="text-sm font-medium text-blue-400 mb-2">{project.category}</p>
                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-white/60">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
