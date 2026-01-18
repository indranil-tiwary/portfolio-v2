"use client";

import { useEffect, useState } from "react";
import { type Heading } from "@/lib/mdx";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function TableOfContents({ headings }: { headings: Heading[] }) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-100px 0px -60% 0px" }
    );

    headings.forEach((heading) => {
      const element = document.getElementById(heading.slug);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav className="hidden lg:block sticky top-32 h-[calc(100vh-8rem)] w-64 overflow-y-auto pr-4">
      <h3 className="text-sm font-bold text-white/40 uppercase tracking-wider mb-4">
        On this page
      </h3>
      <ul className="space-y-3">
        {headings.map((heading) => (
          <li
            key={heading.slug}
            style={{ paddingLeft: (heading.level - 2) * 16 }}
            className="relative"
          >
            <a
              href={`#${heading.slug}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(heading.slug)?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className={cn(
                "group flex items-center gap-2 text-sm transition-colors duration-200",
                activeId === heading.slug
                  ? "text-blue-400 font-medium"
                  : "text-white/60 hover:text-white"
              )}
            >
              {activeId === heading.slug && (
                  <motion.div 
                    layoutId="toc-indicator"
                    className="absolute -left-3 w-1 h-1 rounded-full bg-blue-400"
                  />
              )}
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
