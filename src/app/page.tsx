"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { useRef, useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  Mail,
  GitBranch,
  Send,
  Menu,
  X,
} from "lucide-react";

const FONT_URL =
  "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Inter:wght@400;500;600&display=swap";

const BG = "#04040a";
const CARD_BG = "#0c0c14";
const BORDER = "rgba(255,255,255,0.07)";
const BLUE = "#3b82f6";
const syne = { fontFamily: "'Syne', sans-serif" };
const inter = { fontFamily: "'Inter', sans-serif" };

// Liquid-glass surface used for headings and cards that now float over
// the always-visible background video.
const GLASS_PANEL: React.CSSProperties = {
  background: "linear-gradient(135deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.03) 100%)",
  backdropFilter: "blur(28px) saturate(180%)",
  WebkitBackdropFilter: "blur(28px) saturate(180%)",
  border: "1px solid rgba(255,255,255,0.16)",
  boxShadow: "0 8px 32px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.18)",
};
const GLASS_CARD: React.CSSProperties = {
  background: "linear-gradient(160deg, rgba(20,20,32,0.55) 0%, rgba(10,10,18,0.65) 100%)",
  backdropFilter: "blur(20px) saturate(160%)",
  WebkitBackdropFilter: "blur(20px) saturate(160%)",
  border: "1px solid rgba(255,255,255,0.1)",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
};


const stats = [
  { value: "10+", label: "Projects Shipped" },
  { value: "5+", label: "Happy Clients" },
  { value: "2+", label: "Years Building" },
  { value: "100%", label: "Commitment" },
];

const services = [
  {
    icon: (<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>),
    title: "Web Development",
    desc: "Fast, responsive websites that represent your brand and convert visitors.",
  },
  {
    icon: (<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>),
    title: "Web Applications",
    desc: "Custom platforms and web apps built for performance and scale.",
  },
  {
    icon: (<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg>),
    title: "UI/UX Design",
    desc: "Clean, intuitive interfaces that feel good to use.",
  },
  {
    icon: (<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" /></svg>),
    title: "AI & Automation",
    desc: "Smart automations and AI integrations that save time and money.",
  },
  {
    icon: (<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /></svg>),
    title: "Digital Solutions",
    desc: "End-to-end digital products tailored to your business needs.",
  },
];

const projects = [
  { index: "01", year: "2024", name: "KEstayz", featured: true, category: "Accommodation Marketplace", description: "Full-stack rental platform — booking flow, host & guest dashboards, admin panel. Built for Kenya's short-stay market.", stack: ["Next.js", "Supabase", "Tailwind CSS"], href: "https://k-estay.vercel.app/" },
  { index: "02", year: "2024", name: "TuliaStays", featured: false, category: "Hospitality Website", description: "Shortlet apartment site in Mtwapa — WhatsApp-first booking, no middleman, no booking fees.", stack: ["Next.js", "Tailwind CSS"], href: "https://tuliastays.com/" },
  { index: "03", year: "2024", name: "Archstruc Group", featured: false, category: "Architecture Platform", description: "Dark/gold architecture studio site — portfolio showcase, services, and project timelines.", stack: ["Next.js", "Tailwind CSS"], href: "https://www.archstrucgroup.com/" },
];

const processSteps = [
  { num: "01", title: "Discover", desc: "Understand your problem and goals." },
  { num: "02", title: "Plan", desc: "Map the solution and smart approach." },
  { num: "03", title: "Design", desc: "Intuitive, engaging UI/UX." },
  { num: "04", title: "Build", desc: "Clean code, best practices." },
  { num: "05", title: "Deliver", desc: "Deploy, test, and support." },
];

const techStack = [
  { name: "Next.js", logo: (<svg viewBox="0 0 180 180" width="16" height="16" fill="currentColor"><mask id="nx" style={{ maskType: "alpha" as const }} maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180"><circle cx="90" cy="90" r="90" fill="black" /></mask><g mask="url(#nx)"><circle cx="90" cy="90" r="90" fill="white" /><path d="M149.508 157.52L69.142 54H54v71.97h12.114V68.198l73.006 95.502a90.86 90.86 0 0 0 10.388-6.18z" fill="black" /><rect x="115" y="54" width="12" height="72" fill="black" /></g></svg>) },
  { name: "TypeScript", logo: (<svg viewBox="0 0 400 400" width="16" height="16"><rect width="400" height="400" rx="50" fill="#3178c6" /><path d="M87.6 200.7V217h52v148h36.9V217h52v-16c0-9 0-16.3-.4-16.5-.3-.3-31.7-.4-70-.4l-69.5.1v16.5zM321.5 184c10.1 2.4 17.8 7 25 14.9 3.7 3.9 9.1 11 9.5 12.7.1.5-17.1 12.1-27.5 18.6-.4.3-2-1.4-3.7-3.9-5.3-7.7-10.8-11-19.3-11.6-12.4-.8-20.4 5.6-20.3 16.1 0 3.1.5 5 1.9 7.6 2.9 6 8.3 9.6 23.9 16.8 29.6 12.7 42.3 21.1 50.1 33 8.7 13.3 10.7 34.5 4.8 50.3-6.5 17.1-22.7 28.7-45.4 32.4-7 1.2-23.5 1-31.2-.3-16.4-2.9-32-11-41.5-22-3.7-4.2-10.9-15.3-10.5-16.1.2-.3 1.9-1.3 3.8-2.3 1.9-1 9.1-5.2 15.9-9.4l12.4-7.6 2.5 3.7c3.5 5.3 11.2 12.5 15.7 14.9 13.3 6.9 31.5 5.9 40.4-2.1 3.8-3.5 5.4-7.1 5.4-12.4 0-4.8-.7-6.9-3.4-10.5-3.5-4.6-10.6-8.5-30.8-17-23.1-9.6-33-15.6-41.6-25.1-5.1-5.8-9.9-15.1-11.9-23-1.2-4.7-1.5-16.4-.5-21.3 3.6-16.9 15.3-29.4 32.8-34.9 5.6-1.8 19.8-2.3 26.2-.8z" fill="white" /></svg>) },
  { name: "Tailwind CSS", logo: (<svg viewBox="0 0 248 31" width="40" height="12" fill="#38bdf8"><path fillRule="evenodd" clipRule="evenodd" d="M25.517 0C18.712 0 14.46 3.382 12.758 10.146c2.552-3.382 5.529-4.65 8.931-3.805 1.941.482 3.329 1.882 4.864 3.432 2.502 2.524 5.398 5.445 11.722 5.445 6.804 0 11.057-3.382 12.758-10.146-2.551 3.382-5.528 4.65-8.93 3.805-1.941-.482-3.33-1.882-4.865-3.432C34.736 2.92 31.841 0 25.517 0zM12.758 15.218C5.954 15.218 1.701 18.6 0 25.364c2.552-3.382 5.529-4.65 8.93-3.805 1.942.482 3.33 1.882 4.865 3.432 2.502 2.524 5.397 5.445 11.722 5.445 6.804 0 11.057-3.382 12.758-10.146-2.552 3.382-5.529 4.65-8.931 3.805-1.941-.482-3.329-1.882-4.864-3.432-2.502-2.524-5.398-5.445-11.722-5.445z" /></svg>) },
  { name: "Supabase", logo: (<svg viewBox="0 0 109 113" width="14" height="14"><defs><linearGradient id="sb1" x1="53.974" y1="54.974" x2="94.163" y2="71.829" gradientUnits="userSpaceOnUse"><stop stopColor="#249361" /><stop offset="1" stopColor="#3ECF8E" /></linearGradient><linearGradient id="sb2" x1="36.156" y1="30.578" x2="54.484" y2="65.081" gradientUnits="userSpaceOnUse"><stop /><stop offset="1" stopOpacity="0" /></linearGradient></defs><path d="M63.708 110.284c-2.86 3.601-8.658 1.628-8.727-2.97l-1.007-67.251h45.22c8.19 0 12.758 9.46 7.665 15.874L63.708 110.284z" fill="url(#sb1)" /><path d="M63.708 110.284c-2.86 3.601-8.658 1.628-8.727-2.97l-1.007-67.251h45.22c8.19 0 12.758 9.46 7.665 15.874L63.708 110.284z" fill="url(#sb2)" fillOpacity="0.2" /><path d="M45.317 2.716c2.86-3.601 8.657-1.628 8.727 2.97l.556 67.251H8.824c-8.19 0-12.758-9.46-7.665-15.875L45.317 2.716z" fill="#3ECF8E" /></svg>) },
  { name: "Framer Motion", logo: (<svg viewBox="0 0 14 21" width="12" height="16" fill="white"><path d="M0 0h14v7H7zm0 7h7l7 7H7v7l-7-7z" /></svg>) },
  { name: "Vercel", logo: (<svg viewBox="0 0 116 100" width="16" height="14" fill="white"><path d="M57.5 0L115 100H0z" /></svg>) },
  { name: "GitHub", logo: (<svg viewBox="0 0 24 24" width="16" height="16" fill="white"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" /></svg>) },
  { name: "PostgreSQL", logo: (<svg viewBox="0 0 24 24" width="15" height="15" fill="#336791"><path d="M12 0a12 12 0 1 0 0 24A12 12 0 0 0 12 0zm0 2a10 10 0 0 1 7.38 16.73C17.87 16.87 15.37 16 12 16s-5.87.87-7.38 2.73A10 10 0 0 1 12 2zm0 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" /></svg>) },
];

const contacts = [
  { icon: Phone, label: "Phone", value: "+254 780 220 982", href: "tel:+254780220982" },
  { icon: Mail, label: "Email", value: "primetrontech@gmail.com", href: "mailto:primetrontech@gmail.com" },
  { icon: GitBranch, label: "GitHub", value: "github.com/lisilirichie-ctrl", href: "https://github.com/lisilirichie-ctrl" },
];

const NAV_LINKS = ["home", "services", "process", "contact"];

// ── Custom Cursor ─────────────────────────────────────────────────────────────
function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [label, setLabel] = useState("");
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 140, damping: 18, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 140, damping: 18, mass: 0.5 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX); mouseY.set(e.clientY);
      if (dotRef.current) { dotRef.current.style.left = e.clientX + "px"; dotRef.current.style.top = e.clientY + "px"; }
    };
    const over = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest("a,button,[data-cursor]");
      setHovered(!!el);
      setLabel(el ? (el as HTMLElement).dataset.cursor || "" : "");
    };
    const down = () => setClicking(true);
    const up = () => setClicking(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", over); window.removeEventListener("mousedown", down); window.removeEventListener("mouseup", up); };
  }, [mouseX, mouseY]);

  return (
    <>
      <div ref={dotRef} style={{ position: "fixed", width: clicking ? 4 : hovered ? 0 : 5, height: clicking ? 4 : hovered ? 0 : 5, borderRadius: "50%", background: BLUE, boxShadow: `0 0 12px ${BLUE}, 0 0 24px rgba(59,130,246,0.4)`, pointerEvents: "none", zIndex: 99999, transform: "translate(-50%,-50%)", transition: "width 0.12s, height 0.12s" }} />
      <motion.div style={{ position: "fixed", left: ringX, top: ringY, translateX: "-50%", translateY: "-50%", pointerEvents: "none", zIndex: 99998 }}>
        <motion.div
          animate={{ width: label ? 72 : hovered ? 38 : clicking ? 24 : 32, height: label ? 72 : hovered ? 38 : clicking ? 24 : 32, opacity: clicking ? 0.5 : 1, borderColor: hovered ? "rgba(59,130,246,0.9)" : "rgba(59,130,246,0.35)", backgroundColor: hovered ? "rgba(59,130,246,0.12)" : "rgba(0,0,0,0)" }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          style={{ borderRadius: "50%", border: "1.5px solid rgba(59,130,246,0.35)", display: "flex", alignItems: "center", justifyContent: "center", transform: "translate(-50%,-50%)", marginLeft: "50%", marginTop: "50%" }}
        >
          <AnimatePresence>
            {label && (
              <motion.span key={label} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} style={{ ...inter, fontSize: 8, fontWeight: 700, color: "#fff", letterSpacing: "0.06em", textAlign: "center", userSelect: "none", whiteSpace: "nowrap" }}>
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </>
  );
}

// ── Scroll Progress ───────────────────────────────────────────────────────────
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(to right, ${BLUE}, #60a5fa, #a78bfa)`, transformOrigin: "left", scaleX: scrollYProgress, zIndex: 9999, pointerEvents: "none", boxShadow: `0 0 8px ${BLUE}` }} />
  );
}

// ── Float Card (ambient glow + gentle bob) ────────────────────────────────────
function FloatCard({ children, delay = 0, depth = 1 }: { children: React.ReactNode; delay?: number; depth?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      animate={{ y: [0, -5 * depth, 0] }}
      style={{ position: "relative" }}
    >
      <div style={{ position: "absolute", inset: -1, borderRadius: 22, background: `radial-gradient(ellipse at 50% 100%, rgba(59,130,246,0.${Math.round(depth * 7)}) 0%, transparent 70%)`, filter: "blur(10px)", pointerEvents: "none", zIndex: -1 }} />
      {children}
    </motion.div>
  );
}

// ── Rotating Tech Ring ────────────────────────────────────────────────────────
function RotatingTechRing() {
  const icons = ["</>", "◈", "⬡", "©", "▲", "◯", "✦", "⬢"];
  const r = 110;
  return (
    <div style={{ width: 280, height: 280, position: "relative" }}>
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "1px solid rgba(59,130,246,0.1)" }}>
        {icons.map((icon, i) => {
          const angle = (i / icons.length) * 2 * Math.PI;
          const x = 140 + r * Math.cos(angle) - 16;
          const y = 140 + r * Math.sin(angle) - 16;
          return (
            <div key={i} style={{ position: "absolute", left: x, top: y, width: 32, height: 32, borderRadius: "50%", background: "rgba(59,130,246,0.07)", border: "1px solid rgba(59,130,246,0.16)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: BLUE }}>
              {icon}
            </div>
          );
        })}
      </motion.div>
      <motion.div animate={{ rotate: -360 }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }} style={{ position: "absolute", inset: 48, borderRadius: "50%", border: "1px dashed rgba(59,130,246,0.13)" }} />
      <motion.div animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.7, 0.3] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} style={{ position: "absolute", inset: 86, borderRadius: "50%", background: `radial-gradient(circle, rgba(59,130,246,0.25) 0%, transparent 70%)` }} />
      <div style={{ position: "absolute", inset: 108, borderRadius: "50%", background: "rgba(59,130,246,0.12)", border: "1px solid rgba(59,130,246,0.28)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ ...inter, fontSize: 8, color: BLUE, fontWeight: 700, letterSpacing: "0.1em", textAlign: "center", lineHeight: 1.4 }}>PRIME<br />TRON</span>
      </div>
    </div>
  );
}

// ── Shared ────────────────────────────────────────────────────────────────────
function SectionLabel({ children }: { children: string }) {
  return <p style={{ ...inter, color: BLUE, fontSize: "11px", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "12px" }}>{children}</p>;
}
function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h2 style={{ ...syne, color: "#fff", fontSize: "clamp(2rem,4.5vw,3rem)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.05 }}>{children}</h2>;
}
function BrowserFrame({ href, title }: { href: string; title: string }) {
  const url = href.replace("https://", "").replace("www.", "").replace(/\/$/, "");
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#08080f", overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "5px", padding: "7px 12px", background: "#111118", borderBottom: `1px solid ${BORDER}`, flexShrink: 0 }}>
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => (<span key={c} style={{ width: 8, height: 8, borderRadius: "50%", background: c, display: "block" }} />))}
        <span style={{ flex: 1, background: "rgba(255,255,255,0.05)", borderRadius: 4, padding: "2px 8px", fontSize: 9, color: "#555", fontFamily: "monospace", overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{url}</span>
      </div>
      <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>
        <iframe src={href} title={title} loading="lazy" sandbox="allow-scripts allow-same-origin" style={{ width: "250%", height: "250%", transform: "scale(0.4)", transformOrigin: "top left", pointerEvents: "none", border: "none" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 48, background: "linear-gradient(to top, #08080f, transparent)", pointerEvents: "none" }} />
      </div>
    </div>
  );
}

// ── WhatsApp Floating Button ───────────────────────────────────────────────────
function WhatsAppButton() {
  const [hovered, setHovered] = useState(false);
  const phone = "254780220982";

  return (
    <motion.a
      href={`https://wa.me/${phone}`}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="CHAT"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      initial={{ opacity: 0, scale: 0, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.4, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      style={{
        position: "fixed",
        bottom: 28,
        right: 28,
        zIndex: 500,
        width: 60,
        height: 60,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg,#2CE571,#128C7E)",
        textDecoration: "none",
        boxShadow: "0 8px 30px rgba(37,211,102,0.45), inset 0 1px 0 rgba(255,255,255,0.3)",
      }}
    >
      {/* pulsing rings */}
      <motion.span
        animate={{ scale: [1, 1.8], opacity: [0.55, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
        style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#25D366", pointerEvents: "none" }}
      />
      <motion.span
        animate={{ scale: [1, 1.8], opacity: [0.55, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 1 }}
        style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#25D366", pointerEvents: "none" }}
      />

      {/* icon */}
      <svg viewBox="0 0 24 24" width="28" height="28" fill="#fff" style={{ position: "relative", zIndex: 1 }}>
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.79.47 3.55 1.36 5.1L2 22l5.13-1.44a9.9 9.9 0 0 0 4.9 1.28h.01c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.79 14.19c-.24.68-1.4 1.32-1.93 1.4-.5.08-1.12.11-1.81-.11a16.6 16.6 0 0 1-1.61-.6c-2.83-1.22-4.68-4.06-4.82-4.25-.14-.19-1.16-1.54-1.16-2.94 0-1.4.73-2.09.99-2.37.26-.28.57-.35.76-.35.19 0 .38 0 .55.01.18.01.41-.07.64.49.24.57.81 1.97.88 2.11.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.29.37-.42.5-.14.14-.28.29-.12.57.16.28.72 1.19 1.55 1.93 1.06.95 1.96 1.24 2.24 1.38.28.14.44.12.61-.07.16-.19.68-.79.87-1.06.19-.28.37-.23.62-.14.26.09 1.64.77 1.92.91.28.14.47.21.54.33.07.12.07.68-.17 1.36Z" />
      </svg>

      {/* tooltip */}
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.18 }}
            style={{
              ...inter,
              position: "absolute",
              right: "calc(100% + 14px)",
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: 13,
              fontWeight: 600,
              color: "#fff",
              background: "rgba(8,8,15,0.95)",
              padding: "8px 14px",
              borderRadius: 10,
              whiteSpace: "nowrap",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
            }}
          >
            Chat with us
          </motion.span>
        )}
      </AnimatePresence>
    </motion.a>
  );
}

// ── Nav ───────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      for (const id of [...NAV_LINKS].reverse()) {
        const el = document.getElementById(id);

        if (el && window.scrollY >= el.offsetTop - 180) {
          setActive(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.7,
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,

          height: scrolled ? 68 : 76,

          background: scrolled
            ? "rgba(4,4,10,0.88)"
            : "rgba(4,4,10,0.35)",

          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",

          borderBottom: scrolled
            ? "1px solid rgba(255,255,255,0.08)"
            : "1px solid rgba(255,255,255,0.04)",

          boxShadow: scrolled
            ? "0 10px 40px rgba(0,0,0,0.25)"
            : "none",

          transition:
            "height 0.35s ease, background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 1400,
            height: "100%",
            margin: "0 auto",
            padding: "0 32px",

            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* LOGO */}
<motion.a
  href="#home"
  whileHover={{ scale: 1.03 }}
  whileTap={{ scale: 0.96 }}
  style={{
    display: "flex",
    alignItems: "center",
    textDecoration: "none",
  }}
>
<img
  src="/logo.png"
  alt="PrimeTron Tech"
  style={{
    width: 210,
    height: "auto",
    objectFit: "contain",
    display: "block",
  }}
/>

</motion.a>

          {/* DESKTOP NAV */}
          <div
            className="nav-links"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            {NAV_LINKS.map((id) => (
              <motion.a
                key={id}
                href={`#${id}`}
                whileHover={{ color: "#fff" }}
                style={{
                  ...inter,
                  position: "relative",

                  padding: "9px 15px",

                  color:
                    active === id
                      ? "#fff"
                      : "#6b7280",

                  fontSize: 13,
                  fontWeight: 500,

                  textDecoration: "none",
                  textTransform: "capitalize",

                  borderRadius: 8,

                  transition: "color 0.25s",
                }}
              >
                {active === id && (
                  <motion.span
                    layoutId="nav-active"
                    style={{
                      position: "absolute",
                      left: 10,
                      right: 10,
                      bottom: 2,

                      height: 2,

                      borderRadius: 999,

                      background: BLUE,

                      boxShadow:
                        "0 0 10px rgba(59,130,246,0.7)",
                    }}
                    transition={{
                      type: "spring",
                      bounce: 0.15,
                      duration: 0.45,
                    }}
                  />
                )}

                <span style={{ position: "relative" }}>
                  {id}
                </span>
              </motion.a>
            ))}

            {/* CTA */}
            <motion.a
              href="#contact"
              className="shine-cta"
              whileHover={{
                scale: 1.04,
                boxShadow:
                  "0 0 25px rgba(59,130,246,0.35)",
              }}
              whileTap={{ scale: 0.96 }}
              style={{
                ...inter,

                display: "inline-flex",
                alignItems: "center",
                gap: 8,

                marginLeft: 18,

                padding: "10px 17px",

                borderRadius: 9,

                background: BLUE,
                color: "#fff",

                fontSize: 12,
                fontWeight: 600,

                textDecoration: "none",

                boxShadow:
                  "0 4px 18px rgba(59,130,246,0.18)",
              }}
            >
              Let's build

              <ArrowUpRight size={14} />
            </motion.a>
          </div>

          {/* MOBILE */}
          <motion.button
            className="nav-burger"
            onClick={() => setMobileOpen((prev) => !prev)}
            whileTap={{ scale: 0.9 }}
            style={{
              display: "none",

              alignItems: "center",
              justifyContent: "center",

              width: 40,
              height: 40,

              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",

              borderRadius: 10,

              color: "#fff",
              cursor: "none",
            }}
          >
            {mobileOpen ? (
              <X size={18} />
            ) : (
              <Menu size={18} />
            )}
          </motion.button>
        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: -15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -15,
            }}
            transition={{ duration: 0.25 }}
            style={{
              position: "fixed",
              top: 82,
              left: 20,
              right: 20,

              zIndex: 999,

              padding: 10,

              borderRadius: 18,

              background: "rgba(8,8,15,0.96)",
              backdropFilter: "blur(24px)",

              border:
                "1px solid rgba(255,255,255,0.08)",

              boxShadow:
                "0 25px 70px rgba(0,0,0,0.6)",
            }}
          >
            {NAV_LINKS.map((id, index) => (
              <motion.a
                key={id}
                href={`#${id}`}
                onClick={() => setMobileOpen(false)}
                initial={{
                  opacity: 0,
                  x: -10,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay: index * 0.05,
                }}
                style={{
                  ...inter,

                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",

                  padding: "15px",

                  color:
                    active === id
                      ? "#fff"
                      : "#9ca3af",

                  fontSize: 15,
                  fontWeight: 500,

                  textDecoration: "none",
                  textTransform: "capitalize",

                  borderRadius: 10,

                  background:
                    active === id
                      ? "rgba(59,130,246,0.1)"
                      : "transparent",
                }}
              >
                {id}

                <ArrowRight
                  size={15}
                  color={
                    active === id
                      ? BLUE
                      : "#374151"
                  }
                />
              </motion.a>
            ))}

            <a
              href="mailto:primetrontech@gmail.com"
              onClick={() => setMobileOpen(false)}
              style={{
                ...inter,

                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,

                marginTop: 8,

                padding: "14px",

                borderRadius: 11,

                background: BLUE,
                color: "#fff",

                fontSize: 14,
                fontWeight: 600,

                textDecoration: "none",
              }}
            >
              <Send size={14} />
              Let's build
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────────────
function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  // 3-D tilt
  const rotX = useSpring(useMotionValue(0), { stiffness: 80, damping: 22 });
  const rotY = useSpring(useMotionValue(0), { stiffness: 80, damping: 22 });
  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    rotX.set(((e.clientY - r.top - r.height / 2) / r.height) * -6);
    rotY.set(((e.clientX - r.left - r.width / 2) / r.width) * 6);
  };
  const onMouseLeave = () => { rotX.set(0); rotY.set(0); };

  return (
    <section id="home" ref={sectionRef} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave} style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", overflow: "hidden", background: "transparent", perspective: "1200px" }}>

      {/* Overlays — sits above the fixed bg video, darkens it for text contrast */}
      <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "linear-gradient(135deg,rgba(4,4,10,0.9) 0%,rgba(4,4,10,0.68) 50%,rgba(4,4,10,0.88) 100%)" }} />
      <div style={{ position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none", backgroundImage: "linear-gradient(rgba(255,255,255,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.035) 1px,transparent 1px)", backgroundSize: "64px 64px" }} />

      {/* Particles */}
      <div style={{ position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none", overflow: "hidden" }}>
        {Array.from({ length: 18 }, (_, i) => (
          <motion.div key={i} style={{ position: "absolute", left: `${(i * 37 + 11) % 100}%`, top: `${(i * 53 + 17) % 100}%`, width: i % 3 === 0 ? 2 : 1.5, height: i % 3 === 0 ? 2 : 1.5, borderRadius: "50%", background: i % 2 === 0 ? BLUE : "#a78bfa" }} animate={{ y: [0, -50, 0], opacity: [0, 0.7, 0], scale: [0, 1, 0] }} transition={{ duration: 6 + (i % 5), delay: (i * 0.7) % 8, repeat: Infinity, ease: "easeInOut" }} />
        ))}
      </div>

      {/* 3-D tilt layer */}
      <motion.div style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d", zIndex: 3, width: "100%" }}>
        <motion.div style={{ maxWidth: 1024, margin: "0 auto", y: contentY }} className="hero-inner">

          {/* Availability pill */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 36, padding: "6px 16px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.03)", backdropFilter: "blur(8px)" }}>
            <motion.span animate={{ scale: [1, 1.5, 1], opacity: [1, 0.3, 1] }} transition={{ duration: 2, repeat: Infinity }} style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80", display: "block", boxShadow: "0 0 6px #4ade80" }} />
            <span style={{ ...inter, color: "#9ca3af", fontSize: 12 }}>Available for new projects · Nairobi, KE</span>
          </motion.div>

          {/* Headlines */}
          <div style={{ marginBottom: 28 }}>
            {[{ text: "We design.", color: "#fff" }, { text: "We build.", color: "#fff" }, { text: "We deliver.", color: BLUE }].map(({ text, color }, i) => (
              <motion.div key={text} initial={{ opacity: 0, y: 70, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.8, delay: 0.25 + i * 0.12, ease: [0.16, 1, 0.3, 1] }} style={{ ...syne, fontSize: "clamp(3rem,9vw,6.5rem)", fontWeight: 800, lineHeight: 1.0, letterSpacing: "-0.04em", color, textShadow: color === BLUE ? `0 0 40px rgba(59,130,246,0.4)` : "none" }}>
                {text}
              </motion.div>
            ))}
          </div>

          {/* Sub */}
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.62 }} style={{ ...inter, color: "#6b7280", fontSize: 15, maxWidth: 360, lineHeight: 1.7, marginBottom: 40 }}>
            Primetron Tech builds modern websites, web apps, and digital products for businesses that want to stand out.
          </motion.p>

          {/* CTAs */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.72 }} className="hero-ctas" style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 80 }}>
            <motion.a href="#work" data-cursor="VIEW" className="shine-cta" whileHover={{ scale: 1.04, boxShadow: `0 0 28px rgba(59,130,246,0.5)` }} whileTap={{ scale: 0.96 }} style={{ ...inter, display: "inline-flex", alignItems: "center", gap: 8, background: BLUE, color: "#fff", fontSize: 14, fontWeight: 600, padding: "13px 26px", borderRadius: 12, textDecoration: "none", boxShadow: `0 4px 20px rgba(59,130,246,0.3)` }}>
              View our work <ArrowRight size={16} />
            </motion.a>
            <motion.a href="#contact" whileHover={{ scale: 1.04, borderColor: "rgba(255,255,255,0.25)" }} whileTap={{ scale: 0.96 }} style={{ ...inter, display: "inline-flex", alignItems: "center", gap: 8, border: "1px solid rgba(255,255,255,0.12)", color: "#fff", fontSize: 14, fontWeight: 600, padding: "13px 26px", borderRadius: 12, textDecoration: "none", backdropFilter: "blur(8px)", background: "rgba(255,255,255,0.04)" }}>
              Let&apos;s build something
            </motion.a>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.84 }} className="hero-stats" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "24px 32px", paddingTop: 32, borderTop: "1px solid rgba(255,255,255,0.07)" }}>
            {stats.map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 + i * 0.08, duration: 0.4 }} whileHover={{ y: -3 }}>
                <div style={{ ...syne, fontSize: "clamp(1.5rem,3vw,2rem)", fontWeight: 800, color: "#fff", letterSpacing: "-0.03em", marginBottom: 4 }}>{s.value}</div>
                <div style={{ ...inter, color: "#4b5563", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.15em" }}>{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Rotating ring — desktop only */}
      <div className="tech-ring-wrap" style={{ position: "absolute", right: "5%", top: "50%", transform: "translateY(-50%)", zIndex: 4, display: "none" }}>
        <RotatingTechRing />
      </div>

      <style>{`
        @import url('${FONT_URL}');
        * { cursor: none !important; }
        @keyframes ticker { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        .hero-inner { padding: 140px 24px 80px; width: 100%; box-sizing: border-box; }
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .nav-burger { display: flex !important; align-items: center; }
          .tech-ring-wrap { display: none !important; }
          .hero-inner { padding: 100px 20px 60px !important; }
          .hero-ctas { flex-direction: column !important; }
          .hero-ctas a { justify-content: center; }
          .hero-stats { grid-template-columns: repeat(2,1fr) !important; }
          .featured-card { grid-template-columns: 1fr !important; }
          .featured-preview { height: 200px !important; }
          .projects-pair { grid-template-columns: 1fr !important; gap: 16px !important; }
          .projects-pair > * { transform: none !important; margin: 0 !important; z-index: 1 !important; }
          .process-grid { grid-template-columns: repeat(2,1fr) !important; }
          .process-line { display: none !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .section-pad { padding: 64px 20px !important; }
        }
        @media (min-width: 769px) {
          .nav-burger { display: none !important; }
          .tech-ring-wrap { display: block !important; }
        }
        .shine-cta { position: relative; overflow: hidden; }
        .shine-cta::after {
          content: "";
          position: absolute;
          top: 0;
          left: -60%;
          width: 40%;
          height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,0.5), transparent);
          transform: skewX(-20deg);
          transition: left 0.7s ease;
          pointer-events: none;
        }
        .shine-cta:hover::after { left: 140%; }
      `}</style>
    </section>
  );
}

// ── Services ──────────────────────────────────────────────────────────────────
function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <section id="services" ref={ref} className="section-pad" style={{ background: "transparent", padding: "96px 24px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1024, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} style={{ ...GLASS_PANEL, display: "inline-block", borderRadius: 22, padding: "26px 30px", marginBottom: 48 }}>
          <SectionLabel>What we do</SectionLabel>
          <SectionHeading>Services we <span style={{ color: BLUE }}>provide.</span></SectionHeading>
        </motion.div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 1, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, overflow: "hidden" }}>
          {services.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, delay: i * 0.08 }} whileHover={{ backgroundColor: "rgba(59,130,246,0.1)" }} style={{ ...GLASS_CARD, borderRadius: 0, border: "none", padding: "32px 24px", cursor: "default", position: "relative", overflow: "hidden" }}>
              <motion.div initial={{ scaleX: 0 }} whileHover={{ scaleX: 1 }} transition={{ duration: 0.3 }} style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: `linear-gradient(to right,${BLUE},transparent)`, transformOrigin: "left" }} />
              <motion.div whileHover={{ scale: 1.15, rotate: 5 }} transition={{ duration: 0.3 }} style={{ marginBottom: 20, display: "inline-block" }}>{s.icon}</motion.div>
              <h3 style={{ ...syne, color: "#fff", fontSize: 16, fontWeight: 700, marginBottom: 10, letterSpacing: "-0.02em" }}>{s.title}</h3>
              <p style={{ ...inter, color: "#6b7280", fontSize: 13, lineHeight: 1.7 }}>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Projects ──────────────────────────────────────────────────────────────────
function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [featured, ...rest] = projects;
  return (
    <section id="work" ref={ref} className="section-pad" style={{ background: "transparent", padding: "96px 24px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1024, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} style={{ ...GLASS_PANEL, display: "inline-block", borderRadius: 22, padding: "26px 30px", marginBottom: 48 }}>
          <SectionLabel>Featured Work</SectionLabel>
          <SectionHeading>Selected <span style={{ color: BLUE }}>projects.</span></SectionHeading>
        </motion.div>

        <FloatCard delay={0.1} depth={1}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }} style={{ position: "relative", paddingLeft: 20, marginBottom: 24 }}>
            <div style={{ position: "absolute", left: 0, top: "10%", bottom: "10%", width: 3, background: `linear-gradient(to bottom,${BLUE},transparent)`, borderRadius: 4 }} />
            <motion.a href={featured.href} target="_blank" rel="noopener noreferrer" data-cursor="OPEN" className="featured-card" whileHover={{ scale: 1.005, borderColor: "rgba(59,130,246,0.35)" }} style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", borderRadius: 20, border: `1px solid ${BORDER}`, background: CARD_BG, overflow: "hidden", textDecoration: "none", transition: "border-color 0.3s" }}>
              <div className="featured-preview" style={{ height: 320 }}><BrowserFrame href={featured.href} title={featured.name} /></div>
              <div style={{ padding: "36px 32px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
                    <span style={{ ...inter, fontSize: 10, color: BLUE, border: `1px solid rgba(59,130,246,0.25)`, padding: "2px 8px", borderRadius: 4, letterSpacing: "0.1em" }}>★ FEATURED</span>
                    <span style={{ ...inter, fontSize: 10, color: "#374151", fontFamily: "monospace" }}>/{featured.index} · {featured.year}</span>
                  </div>
                  <h3 style={{ ...syne, color: "#fff", fontSize: 28, fontWeight: 800, letterSpacing: "-0.04em", marginBottom: 4 }}>{featured.name}</h3>
                  <p style={{ ...inter, color: BLUE, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 16 }}>{featured.category}</p>
                  <p style={{ ...inter, color: "#6b7280", fontSize: 13, lineHeight: 1.7 }}>{featured.description}</p>
                </div>
                <div style={{ marginTop: 32 }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 24 }}>
                    {featured.stack.map((s) => (<span key={s} style={{ ...inter, fontSize: 11, color: "#6b7280", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", padding: "3px 10px", borderRadius: 999 }}>{s}</span>))}
                  </div>
                  <motion.span style={{ ...inter, display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 700, color: "#fff" }} whileHover={{ gap: 10 }} transition={{ duration: 0.2 }}>
                    View live site <ArrowUpRight size={15} />
                  </motion.span>
                </div>
              </div>
            </motion.a>
          </motion.div>
        </FloatCard>

        <div className="projects-pair" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, position: "relative" }}>
          {rest.map((p, i) => (
            <FloatCard key={p.index} delay={0.18 + i * 0.1} depth={0.7 + i * 0.3}>
              <motion.a href={p.href} target="_blank" rel="noopener noreferrer" data-cursor="OPEN" initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }} whileHover={{ scale: 1.02, zIndex: 10, rotate: 0, borderColor: "rgba(59,130,246,0.35)" }} style={{ display: "block", borderRadius: 20, border: `1px solid ${BORDER}`, background: CARD_BG, overflow: "hidden", textDecoration: "none", rotate: i === 0 ? "0.6deg" : "-0.4deg", marginRight: i === 0 ? -14 : 0, marginLeft: i === 1 ? -14 : 0, marginTop: i === 1 ? 24 : 0, zIndex: i === 0 ? 2 : 1, position: "relative", transition: "border-color 0.3s" }}>
                <div style={{ height: 200 }}><BrowserFrame href={p.href} title={p.name} /></div>
                <div style={{ padding: "20px 24px 28px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <span style={{ ...inter, fontSize: 10, color: "#374151", fontFamily: "monospace" }}>/{p.index} · {p.year}</span>
                    <motion.div whileHover={{ rotate: 45 }} transition={{ duration: 0.2 }}><ArrowUpRight size={14} color="#374151" /></motion.div>
                  </div>
                  <h3 style={{ ...syne, color: "#fff", fontSize: 20, fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 3 }}>{p.name}</h3>
                  <p style={{ ...inter, color: BLUE, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 10 }}>{p.category}</p>
                  <p style={{ ...inter, color: "#6b7280", fontSize: 13, lineHeight: 1.6, marginBottom: 14 }}>{p.description}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {p.stack.map((s) => (<span key={s} style={{ ...inter, fontSize: 11, color: "#6b7280", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", padding: "2px 8px", borderRadius: 999 }}>{s}</span>))}
                  </div>
                </div>
              </motion.a>
            </FloatCard>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Process ───────────────────────────────────────────────────────────────────
function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <section id="process" ref={ref} className="section-pad" style={{ background: "transparent", padding: "96px 24px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1024, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} style={{ ...GLASS_PANEL, display: "inline-block", borderRadius: 22, padding: "26px 30px", marginBottom: 64 }}>
          <SectionLabel>Our Process</SectionLabel>
          <SectionHeading>How we <span style={{ color: BLUE }}>work.</span></SectionHeading>
        </motion.div>
        <div style={{ position: "relative" }}>
          <div className="process-line" style={{ position: "absolute", top: 40, left: 40, right: 40, height: 1, background: "rgba(37,99,235,0.15)" }}>
            <motion.div initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}} transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }} style={{ height: "100%", background: `linear-gradient(to right,${BLUE},rgba(59,130,246,0.2))`, transformOrigin: "left" }} />
          </div>
          <div className="process-grid" style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 16, position: "relative", zIndex: 1 }}>
            {processSteps.map((step, i) => (
              <FloatCard key={step.num} delay={i * 0.09} depth={0.5 + i * 0.1}>
                <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, delay: i * 0.1 }} whileHover={{ y: -6 }} style={{ ...GLASS_CARD, borderRadius: 18, padding: "28px 16px 22px", textAlign: "center" }}>
                  <motion.div whileHover={{ boxShadow: "0 0 28px rgba(59,130,246,0.4)" }} style={{ width: 80, height: 80, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.18)", background: "rgba(255,255,255,0.06)", backdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", transition: "box-shadow 0.3s" }}>
                    <div style={{ width: 48, height: 48, borderRadius: "50%", background: "rgba(59,130,246,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ ...inter, color: BLUE, fontSize: 12, fontWeight: 700 }}>{step.num}</span>
                    </div>
                  </motion.div>
                  <h3 style={{ ...syne, color: "#fff", fontSize: 14, fontWeight: 700, marginBottom: 6, letterSpacing: "-0.01em" }}>{step.title}</h3>
                  <p style={{ ...inter, color: "#9ca3af", fontSize: 12, lineHeight: 1.6 }}>{step.desc}</p>
                </motion.div>
              </FloatCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Tech Stack ────────────────────────────────────────────────────────────────
function TechStack() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <section ref={ref} className="section-pad" style={{ background: "transparent", padding: "64px 24px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1024, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.5 }}>
          <SectionLabel>Technologies we use</SectionLabel>
          <div style={{ position: "relative", overflow: "hidden" }}>
            {["left", "right"].map((side) => (<div key={side} style={{ pointerEvents: "none", position: "absolute", [side]: 0, top: 0, bottom: 0, width: 64, background: `linear-gradient(to ${side === "left" ? "right" : "left"},rgba(2,4,10,0.85),transparent)`, zIndex: 1 }} />))}
            <div style={{ display: "flex", gap: 12, width: "max-content", animation: "ticker 24s linear infinite" }}>
              {[...techStack, ...techStack].map((t, i) => (
                <motion.span key={i} whileHover={{ borderColor: "rgba(59,130,246,0.4)", color: "#fff", y: -2 }} style={{ ...inter, display: "inline-flex", alignItems: "center", gap: 8, whiteSpace: "nowrap", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, padding: "10px 18px", color: "#9ca3af", fontSize: 13, fontWeight: 500, transition: "border-color 0.2s,color 0.2s" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 18, height: 18, flexShrink: 0 }}>{t.logo}</span>
                  {t.name}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ── Contact ───────────────────────────────────────────────────────────────────
function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <section id="contact" ref={ref} className="section-pad" style={{ background: "transparent", padding: "96px 24px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1024, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} style={{ ...GLASS_PANEL, borderRadius: 24, padding: "32px 36px", margin: "0 auto 56px", textAlign: "center", width: "fit-content", maxWidth: "100%" }}>
          <SectionLabel>Get in touch</SectionLabel>
          <SectionHeading>Let&apos;s build <span style={{ color: BLUE }}>something.</span></SectionHeading>
          <p style={{ ...inter, color: "#c1c5cc", fontSize: 15, maxWidth: 440, margin: "16px auto 0", lineHeight: 1.7 }}>Have a project in mind? Reach out — whether it&apos;s a new product, a fix, or just an idea worth exploring.</p>
        </motion.div>

        <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 32, alignItems: "start" }}>
          <motion.div initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {contacts.map(({ icon: Icon, label, value, href }) => (
              <motion.a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} data-cursor="↗" whileHover={{ x: 4, borderColor: "rgba(59,130,246,0.4)" }} style={{ ...GLASS_CARD, display: "flex", alignItems: "center", gap: 16, padding: "16px 20px", borderRadius: 16, textDecoration: "none", transition: "border-color 0.2s" }}>
                <motion.div whileHover={{ scale: 1.1, rotate: 5 }} style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(59,130,246,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={18} color={BLUE} />
                </motion.div>
                <div>
                  <p style={{ ...inter, fontSize: 10, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 2 }}>{label}</p>
                  <p style={{ ...inter, color: "#fff", fontSize: 14, fontWeight: 500, wordBreak: "break-all" }}>{value}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>

          <FloatCard delay={0.15} depth={1.2}>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5, delay: 0.15 }} style={{ ...GLASS_CARD, padding: "28px", borderRadius: 20, display: "flex", flexDirection: "column", gap: 14 }}>
              <h3 style={{ ...syne, color: "#fff", fontSize: 18, fontWeight: 700, letterSpacing: "-0.03em", marginBottom: 4 }}>Send a quick message</h3>
              {["text:Your name", "email:your@email.com"].map((field) => {
                const [type, placeholder] = field.split(":");
                return (<motion.input key={type} type={type} placeholder={placeholder} whileFocus={{ borderColor: "rgba(59,130,246,0.5)", boxShadow: "0 0 0 3px rgba(59,130,246,0.08)" }} style={{ ...inter, width: "100%", padding: "12px 16px", borderRadius: 12, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#fff", fontSize: 14, outline: "none", boxSizing: "border-box" as const, transition: "border-color 0.2s,box-shadow 0.2s" }} />);
              })}
              <motion.textarea rows={4} placeholder="Tell me about your project..." whileFocus={{ borderColor: "rgba(59,130,246,0.5)", boxShadow: "0 0 0 3px rgba(59,130,246,0.08)" }} style={{ ...inter, width: "100%", padding: "12px 16px", borderRadius: 12, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#fff", fontSize: 14, outline: "none", resize: "none", boxSizing: "border-box" as const, transition: "border-color 0.2s,box-shadow 0.2s" }} />
              <motion.a href="mailto:primetrontech@gmail.com" whileHover={{ scale: 1.02, boxShadow: `0 0 20px rgba(59,130,246,0.4)` }} whileTap={{ scale: 0.97 }} style={{ ...inter, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "12px 24px", borderRadius: 12, background: BLUE, color: "#fff", fontSize: 14, fontWeight: 600, textDecoration: "none", boxShadow: `0 4px 16px rgba(59,130,246,0.25)` }}>
                <Send size={15} /> Send Message
              </motion.a>
            </motion.div>
          </FloatCard>
        </div>

        <div style={{ marginTop: 80, paddingTop: 32, borderTop: "1px solid rgba(255,255,255,0.05)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ ...inter, color: "#374151", fontSize: 13 }}>© {new Date().getFullYear()} Primetron Tech. All rights reserved.</p>
          <p style={{ ...inter, color: "#374151", fontSize: 11, fontFamily: "monospace" }}>Built by Marto · Nairobi, KE</p>
        </div>
      </div>
    </section>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Whole-page scroll — the video drifts very slowly the entire way down
  // (parallax), but never fades: it stays visible from hero to footer.
  const { scrollYProgress: pageScroll } = useScroll();
  const videoY = useTransform(pageScroll, [0, 1], ["0%", "18%"]);

  return (
    <>
      <CustomCursor />
      <ScrollProgress />

      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        <motion.video
          ref={videoRef}
          src="/videos/primetron-code.mp4"
          autoPlay
          muted
          loop
          playsInline
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            y: videoY,
            opacity: 0.4,
          }}
        />
        {/* Dark overlay — lighter now so the video reads clearly all the way down */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(2, 4, 10, 0.55)",
          }}
        />
      </div>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Process />
        <TechStack />
        <Contact />
      </main>
      <WhatsAppButton />
    </>
  );
}