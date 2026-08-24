"use client";
import { useEffect, useState } from "react";
const links = ["Home", "Work", "Services", "About", "Contact"];
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

    return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#030712]/90 backdrop-blur-md border-b border-white/10" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <span className="text-white font-bold text-sm">P</span>
          </div>
          <span className="text-white font-semibold text-lg tracking-wide">
            PRIME<span className="text-blue-500">TRON</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {links.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
              {item}
            </a>
          ))}
        </div>
        <a href="#contact" className="border border-blue-500 text-blue-400 hover:bg-blue-600 hover:text-white px-5 py-2 text-sm rounded transition-all duration-200">
          {"Let's build →"}
        </a>
      </div>
    </nav>
  );
}