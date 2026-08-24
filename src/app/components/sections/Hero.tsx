"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const stats = [
  { value: "10+", label: "Projects Completed" },
  { value: "5+", label: "Happy Clients" },
  { value: "2+", label: "Years Building" },
  { value: "100%", label: "Commitment" },
];

export default function Hero() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
      }
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      {/* Custom cursor */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-10 h-10 rounded-full border border-blue-500 pointer-events-none z-[9999] transition-transform duration-100 ease-out"
      />
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-blue-500 pointer-events-none z-[9999]"
      />

      <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#030712]">
        {/* Animated P background */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 select-none pointer-events-none">
          <motion.div
            animate={{ rotateY: [0, 10, 0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="text-[28rem] font-black text-blue-600/10 leading-none"
          >
            P
          </motion.div>
        </div>

        {/* Grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-blue-500 text-sm font-medium tracking-widest uppercase mb-6"
          >
            Technology. Built with purpose.
          </motion.p>

          <div className="text-5xl md:text-7xl font-black leading-tight mb-8">
            {["We design.", "We build.", "We solve"].map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                className="text-white"
              >
                {line}
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="text-blue-500"
            >
              real problems.
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="text-gray-400 text-lg max-w-md mb-10 leading-relaxed"
          >
            PrimeTron is a technology company that builds modern websites, web applications and digital solutions for businesses and brands.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#work" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded text-sm font-medium transition-all duration-200 flex items-center gap-2">
              View our work →
            </a>
            <a href="#contact" className="border border-white/20 hover:border-blue-500 text-white px-8 py-3 rounded text-sm font-medium transition-all duration-200">
              {"Let's build something →"}
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="grid grid-cols-4 gap-8 mt-20 pt-10 border-t border-white/10"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-gray-500 text-sm">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}