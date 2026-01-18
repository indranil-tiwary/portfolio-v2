"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface TimelineItem {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string;
  isLeft: boolean;
}

const timelineData: TimelineItem[] = [
  {
    id: 1,
    role: "Co-Founder & CTO",
    company: "Incentiv",
    period: "Oct 2022 - Present",
    description: "Building modern infrastructure for equity in private markets. Led product and engineering for secondary discovery platform and equity management software.",
    isLeft: true,
  },
  {
    id: 2,
    role: "Co-Founder",
    company: "Platter Finance",
    period: "Jun 2022 - Oct 2022",
    description: "Built financial aggregation tools for modern investors.",
    isLeft: false,
  },
  {
    id: 3,
    role: "Founder",
    company: "Digital Projekt",
    period: "Jan 2017 - Nov 2022",
    description: "Mentored and guided college students in web technologies while delivering digital solutions.",
    isLeft: true,
  },
  {
    id: 4,
    role: "Full Stack Developer",
    company: "PeopleGrove",
    period: "Nov 2019 - Jun 2022",
    description: "Bridged the gap between education and career by connecting students with mentors. Scaled platform features.",
    isLeft: false,
  },
  {
    id: 5,
    role: "Full Stack Developer",
    company: "CoinDCX",
    period: "Dec 2018 - Oct 2019",
    description: "Scaled India's largest crypto exchange platform. Handled high-concurrency systems and trading interfaces.",
    isLeft: true,
  },
  {
    id: 6,
    role: "Full Stack Developer",
    company: "EngineerBabu",
    period: "Jun 2018 - Nov 2018",
    description: "Delivered high-quality digital solutions for startups and enterprises.",
    isLeft: false,
  },
  {
    id: 7,
    role: "Chairperson",
    company: "Computer Society of India",
    period: "Oct 2017 - Oct 2018",
    description: "Led the non-profit professional meet to exchange views and information, organizing workshops and events.",
    isLeft: true,
  },
];

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 50%", "end 50%"], // Center triggers better
  });

  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="relative bg-[#121212] text-white py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative">
        <h2 className="text-4xl md:text-7xl mb-24 text-center">
            <span className="font-thin italic">The</span> <span className="font-black">Journey</span>
        </h2>

        {/* Central Line */}
        <div className="absolute left-1/2 top-48 bottom-32 w-0.5 bg-white/20 -translate-x-1/2 hidden md:block">
            <motion.div 
                style={{ height }} 
                className="w-full bg-gradient-to-b from-blue-500 to-purple-500 origin-top"
            />
        </div>

        <div className="flex flex-col gap-12 md:gap-24 relative z-10">
          {timelineData.map((item, index) => (
            <TimelineRow key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineRow({ item, index }: { item: TimelineItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`flex flex-col md:flex-row items-center w-full ${
        item.isLeft ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Spacer for opposite side */}
      <div className="hidden md:block md:w-1/2" />

      {/* Center Node */}
      <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-[#121212] border-2 border-white rounded-full z-20 -translate-x-1/2 mt-1 md:mt-0 shadow-[0_0_0_4px_#121212]">
        <div className="w-full h-full bg-white rounded-full scale-0 transition-transform duration-500 group-hover:scale-100" />
      </div>

      {/* Content Card */}
      <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${item.isLeft ? "md:pr-12 md:text-right" : "md:pl-12 text-left"}`}>
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-mono bg-white/10 text-blue-300 mb-4">
            {item.period}
          </span>
          <h3 className="text-2xl font-bold mb-1">{item.company}</h3>
          <p className="text-lg text-white/80 mb-4 font-medium">{item.role}</p>
          <p className="text-white/60 text-sm leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
