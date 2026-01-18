"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // We track the scroll of the *window* but mapped to the lifecycle of the scrolly container.
  // Since ScrollyCanvas is 500vh and at the top, we can use window scroll or map it explicitly.
  // Using useScroll relative to the container would be better if we could, but let's assume 
  // this is placed inside the sticky container which is fixed.
  // We need to know the scroll progress of the *parent* (ScrollyCanvas container).
  // A robust way is to finding the parent container by ID or Context.
  // For simplicity, let's assume this component is used where it expects the scroll to effectively be the window scroll 
  // for the first 500vh.
  
  // Actually, since ScrollyCanvas handles the container ref, passing the progress down is cleaner.
  // But to adhere to modularity, let's use a global useScroll and map the range 0 to 500vh (approx).
  
  const { scrollY } = useScroll();
  const height = typeof window !== 'undefined' ? window.innerHeight : 1000;
  
  // Section 1: 0% - 20%
  const opacity1 = useTransform(scrollY, [0, height * 0.5, height * 1.5], [1, 1, 0]);
  const y1 = useTransform(scrollY, [0, height * 1.5], [0, -100]);

  // Section 2: 30% - 50%
  const opacity2 = useTransform(scrollY, [height * 1.2, height * 1.8, height * 2.8], [0, 1, 0]);
  const y2 = useTransform(scrollY, [height * 1.2, height * 2.8], [50, -50]);

  // Section 3: 60% ->
  const opacity3 = useTransform(scrollY, [height * 2.5, height * 3.2, height * 4], [0, 1, 0]);
  const y3 = useTransform(scrollY, [height * 2.5, height * 4], [50, -50]);

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center z-10 text-white font-sans">
      
      {/* Section 1 */}
      <motion.div style={{ opacity: opacity1, y: y1 }} className="absolute bottom-[10%] w-full text-center">
         <h1 className="text-6xl md:text-9xl tracking-tighter mb-4">
            <span className="font-black block md:inline">Indranil</span> <span className="font-thin italic block md:inline">Tiwary</span>
         </h1>
         <p className="text-2xl md:text-4xl text-white/80 mt-2 font-light italic">Developer. <span className="mx-2 not-italic text-white/30">|</span> Designer. <span className="mx-2 not-italic text-white/30">|</span> Entrepreneur.</p>
      </motion.div>

      {/* Section 2 */}
      <motion.div style={{ opacity: opacity2, y: y2 }} className="absolute left-10 md:left-20 top-1/2 -translate-y-1/2 max-w-lg lg:max-w-4xl">
         <h2 className="text-4xl md:text-7xl leading-tight">
            <span className="font-black whitespace-nowrap">Building</span> <span className="font-thin italic whitespace-nowrap">systems</span>
            <br />
            <span className="font-thin">that</span> <span className="font-black italic">scale.</span>
         </h2>
      </motion.div>

      {/* Section 3 */}
      <motion.div style={{ opacity: opacity3, y: y3 }} className="absolute right-10 md:right-20 top-1/2 -translate-y-1/2 max-w-lg lg:max-w-4xl text-right">
         <h2 className="text-4xl md:text-7xl leading-tight text-white">
            <span className="font-thin italic whitespace-nowrap">Bridging</span> <span className="font-black whitespace-nowrap">Product</span>
            <br />
            <span className="font-thin">&</span> <span className="font-black italic">Engineering.</span>
         </h2>
      </motion.div>

    </div>
  );
}
