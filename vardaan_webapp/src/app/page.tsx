"use client";

import { useState, useEffect, useRef } from "react";
import ProductShowCase from "../components/products/ProductShowCase";
import SliderHomePage from "../components/products/SliderHomePage";

// ─── Types and Interfaces ──────────────────────────────────────────────────
interface StatCardProps {
  value: number;
  suffix?: string;
  label: string;
  delay?: number;
  animate: boolean;
}

// ─── Animated Counter Hook ─────────────────────────────────────────────────
function useCounter(target: number, duration: number = 1200, start: boolean = false): number {
  const [value, setValue] = useState<number>(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number): void => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return value;
}

// ─── Intersection Observer Hook ────────────────────────────────────────────
function useInView(threshold: number = 0.2): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState<boolean>(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ─── Stat Card ─────────────────────────────────────────────────────────────
function StatCard({ value, suffix = "", label, delay = 0, animate }: StatCardProps): React.ReactElement {
  const count = useCounter(value, 1200, animate);
  return (
    <div
      className="bg-gray-50 border border-gray-200 rounded-2xl p-5 text-center transition-all duration-200 hover:border-[#00b0b9] hover:bg-[#f0fdfd] hover:-translate-y-1 cursor-default"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-3xl font-extrabold text-[#0f2a4e] leading-none mb-1 tracking-tight">
        {count}
        <span className="text-[#00b0b9] text-2xl">{suffix}</span>
      </div>
      <div className="text-[11px] text-gray-400 uppercase tracking-wide font-semibold">{label}</div>
    </div>
  );
}

// ─── Expertise Card ────────────────────────────────────────────────────────
function ExpertiseCard({
  icon,
  title,
  description,
  tags,
  delay = 0,
  animate
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  tags: string[];
  delay?: number;
  animate: boolean
}) {
  return (
    <div
      className={`bg-white border border-gray-200 rounded-2xl p-7 relative overflow-hidden transition-all duration-500 hover:border-[#00b0b9]/40 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(0,176,185,0.08)] ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7"
        }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#00b0b9] to-[#0097a7] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-t-2xl" />

      {/* Dot pattern background */}
      <div className="absolute top-0 right-0 w-40 h-40 opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(#00b0b9 1px, transparent 1px)", backgroundSize: "16px 16px" }} />

      {/* Icon */}
      <div className="w-14 h-14 bg-[#edfcfd] rounded-2xl flex items-center justify-center mb-5 transition-all duration-250 group-hover:bg-[#00b0b9] group-hover:scale-105">
        <svg className="w-7 h-7 text-[#00b0b9] group-hover:text-white transition-colors duration-250" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          {icon}
        </svg>
      </div>

      {/* Title */}
      <h4 className="text-lg font-bold text-[#0f2a4e] mb-2.5 tracking-tight">{title}</h4>

      {/* Description */}
      <p className="text-sm text-gray-500 leading-relaxed mb-4">{description}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span key={tag} className="bg-gray-100 text-gray-600 text-[11px] font-semibold px-3 py-1 rounded-full transition-all duration-200 group-hover:bg-[#edfcfd] group-hover:text-[#007a82]">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── SVG Icons ─────────────────────────────────────────────────────────────
const icons = {
  building: (
    <>
      <path d="M3 21h18M9 21V7l6-4v18M9 11h6M9 15h6M9 7h.01" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2" />
    </>
  ),
  circuit: (
    <>
      <rect x="2" y="8" width="4" height="8" rx="1" />
      <rect x="18" y="8" width="4" height="8" rx="1" />
      <path d="M6 12h3M15 12h3M9 8V6a1 1 0 011-1h4a1 1 0 011 1v2M9 16v2a1 1 0 001 1h4a1 1 0 001-1v-2M9 10h6v4H9z" />
    </>
  ),
};

// ─── Main About Section ────────────────────────────────────────────────────
export default function AboutSection() {
  const [heroRef, heroInView] = useInView(0.1);
  const [statsRef, statsInView] = useInView(0.3);
  const [cardsRef, cardsInView] = useInView(0.15);


  return (
    <>
      <SliderHomePage />

     <section className="bg-[#faf9f6] py-24 relative overflow-hidden px-4 border-b border-[#e8e4d9] antialiased">
  {/* High-end Minimal Decorative Background Blur Gradients */}
  <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#00b0b9]/5 rounded-full blur-[120px] pointer-events-none" />
  <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1a1e24]/4 rounded-full blur-[90px] pointer-events-none" />
  
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* ─── HERO GRID ──────────────────────────────────────────────────────── */}
    <div 
      className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24" 
      ref={heroRef}
    >
      {/* Image Column - Left */}
      <div
        className={`lg:col-span-5 transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) ${
          heroInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="relative mx-auto max-w-md lg:max-w-none">
          {/* Sharper, Premium Architectural Corner Accents */}
          <div className="absolute -top-3 -left-3 w-16 h-16 border-t-2 border-l-2 border-[#00b0b9] pointer-events-none rounded-tl" />
          <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b-2 border-r-2 border-[#1a1e24] pointer-events-none rounded-br" />

          {/* Stark Institutional Est. Badge */}
          <div className="absolute top-6 -left-4 bg-[#1a1e24] text-[#faf9f6] rounded-xl px-4 py-2.5 shadow-xl z-10 border border-white/10">
            <div className="text-[9px] font-bold tracking-widest uppercase text-gray-400 mb-0.5">Established</div>
            <div className="text-xl font-black text-[#00b0b9] leading-none tracking-tight">2021</div>
          </div>

          {/* Main Showcase Image Container with Shadow Mask */}
          <div className="rounded-2xl overflow-hidden border border-[#e5e0d3] bg-white p-2 shadow-sm">
            <div className="rounded-xl overflow-hidden relative aspect-[4/3]">
              <img
                src="/resources/company.png"
                alt="Vardaan Electronics Industries Corporate Facility"
                className="w-full h-full object-cover grayscale-[15%] hover:grayscale-0 transition-all duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1e24]/10 to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Premium Compliance Badge */}
          <div className="absolute bottom-6 -right-4 bg-white border border-[#e5e0d3] rounded-xl px-4 py-2.5 flex items-center gap-3 shadow-xl z-10">
            <div className="w-9 h-9 bg-[#00b0b9]/10 rounded-lg flex items-center justify-center flex-shrink-0 border border-[#00b0b9]/20">
              <svg className="w-5 h-5 text-[#00b0b9]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
            <div>
              <strong className="block text-xs font-black text-[#1a1e24] leading-tight">ISO 9001 Certified</strong>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Quality System</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content Column - Right */}
      <div
        className={`lg:col-span-7 space-y-6 text-center lg:text-left transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) delay-150 ${
          heroInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Architectural Micro-Eyebrow */}
        <div>
          <div className="inline-flex items-center gap-2 bg-[#f4f1ea] text-gray-600 text-[11px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full border border-[#e2ddd0]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00b0b9] animate-pulse" />
            Corporate Identity
          </div>
        </div>

        {/* Dynamic Bold Editorial Typography */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1a1e24] tracking-tight leading-[1.12]">
          Railway Electronics{" "}
          <span className="text-[#00b0b9] relative inline-block">
            Engineered
          </span>
          <br />
          for the Modern Era
        </h2>

        {/* Clean, Balanced Corporate Description */}
        <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
          Vardaan Electronics Industries Pvt. Ltd. is an ISO 9001 certified company specialized in manufacturing critical integrated communication fabrics. We engineer advanced IPIS networks, high-reliability PA setups, custom infotainment matrices, and CCTV surveillance frameworks for rigorous Rolling Stock applications.
        </p>

        {/* Minimal Analytics Dashboard Component Layout */}
        <div 
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 max-w-md sm:max-w-xl mx-auto lg:mx-0" 
          ref={statsRef}
        >
          <StatCard
            value={3}
            suffix="+"
            label="Years Active"
            delay={0}
            animate={statsInView}
          />
          <StatCard
            value={58}
            suffix="+"
            label="Products"
            delay={75}
            animate={statsInView}
          />
          <StatCard
            value={4}
            suffix=""
            label="Core Ecosystems"
            delay={150}
            animate={statsInView}
          />
        </div>
      </div>
    </div>

    {/* ─── EXPERTISE CARDS GRID ─────────────────────────────────────────────── */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6" ref={cardsRef}>
      <ExpertiseCard
        icon={icons.building}
        title="About Us"
        description="Operating under strict global compliance protocols to distribute high-lifecycle, durable hardware units across mass transit frameworks."
        tags={["ISO 9001:2015", "Est. 2021", "Rolling Stock"]}
        delay={0}
        animate={cardsInView}
      />

      <ExpertiseCard
        icon={icons.target}
        title="Our Vision"
        description="Unifying isolated train tech modules into centralized, fail-safe infrastructure networks that maximize structural safety thresholds."
        tags={["System Integration", "Fail-Safe", "Innovation"]}
        delay={100}
        animate={cardsInView}
      />

      <ExpertiseCard
        icon={icons.circuit}
        title="Our Expertise"
        description="Configuring live high-integrity audio arrays, synchronized display matrices, station data feeds, and security layers on a singular backbone."
        tags={["PA Systems", "Dynamic PIS", "IPIS Sync", "NVR CCTV"]}
        delay={200}
        animate={cardsInView}
      />
    </div>
  </div>
</section>

      <ProductShowCase />
    </>
  );
}