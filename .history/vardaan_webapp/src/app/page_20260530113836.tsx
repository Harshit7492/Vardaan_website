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
      className={`bg-white border border-gray-200 rounded-2xl p-7 relative overflow-hidden transition-all duration-500 hover:border-[#00b0b9]/40 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(0,176,185,0.08)] ${
        animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7"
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
  
  const SLIDE_IMAGES = [
    "/resources/home_slide/1.jpg",
    "/resources/home_slide/2.jpg",
    "/resources/home_slide/3.jpg",
    "/resources/home_slide/4.jpg",
    "/resources/home_slide/5.jpg",
    "/resources/home_slide/6.jpg",
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDE_IMAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDE_IMAGES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDE_IMAGES.length) % SLIDE_IMAGES.length);
  };

  return (
    <>
      <SliderHomePage slides={SLIDE_IMAGES} />
      
      <section className="bg-white py-10 relative overflow-hidden">
        {/* Background decorative circles */}
        <div className="absolute -top-[120px] -right-[120px] w-[480px] h-[480px] rounded-full bg-gradient-radial from-[#00b0b9]/10 to-transparent pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-gradient-radial from-[#0f2a4e]/5 to-transparent pointer-events-none" />
        
        <div className="max-w-6xl mx-auto px-6">
          {/* HERO GRID */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-[72px] items-center mb-20" ref={heroRef}>
            
            {/* Image Column - Left */}
            <div className={`transition-all duration-700 delay-100 ${
              heroInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-7"
            }`}>
              <div className="relative">
                {/* Corner accents */}
                <div className="absolute -top-3 -left-3 w-16 h-16 border-t-3 border-l-3 border-[#00b0b9] rounded-tl-md pointer-events-none" />
                <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b-3 border-r-3 border-[#0f2a4e] rounded-br-md pointer-events-none" />
                
                {/* Est. Badge */}
                <div className="absolute top-5 -left-5 bg-[#0f2a4e] text-white rounded-xl px-5 py-3 shadow-lg z-10">
                  <div className="text-[10px] font-semibold tracking-wider uppercase text-white/60 mb-0.5">Established</div>
                  <div className="text-2xl font-extrabold text-[#00b0b9] leading-none">2021</div>
                </div>
                
                {/* Main Image */}
                <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-[#0d2444] via-[#163966] to-[#00b0b9] relative">
                  <img
                    src="/resources/company.png"
                    alt="Vardaan Electronics Industries building"
                    className="w-full aspect-[4/3] object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0f2a4e]/20 to-transparent pointer-events-none" />
                </div>
                
                {/* ISO Badge */}
                <div className="absolute bottom-5 -right-5 bg-white border border-gray-200 rounded-xl px-4 py-3 flex items-center gap-3 shadow-lg z-10">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#00b0b9] to-[#0097a7] rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-5.5 h-5.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <div>
                    <strong className="block text-sm font-bold text-[#0f2a4e] leading-tight">ISO 9001 Certified</strong>
                    <span className="text-[11px] text-gray-500">Quality Management</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Content Column - Right */}
            <div className={`transition-all duration-700 delay-150 ${
              heroInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-7"
            }`}>
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 bg-[#edfcfd] text-[#007a82] text-[11.5px] font-bold tracking-[0.1em] uppercase px-4 py-1.5 rounded-full border border-[#b6eef1] mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00b0b9] animate-pulse" />
                About Vardaan Electronics
              </div>
              
              {/* Heading */}
              <h2 className="text-[clamp(28px,3.5vw,38px)] font-extrabold text-[#0f2a4e] leading-tight tracking-tight mb-4">
                Railway Electronics{" "}
                <span className="text-[#00b0b9] relative inline-block after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#00b0b9]/30 after:rounded-sm">
                  Reimagined
                </span>
                <br />
                for the Modern Era
              </h2>
              
              {/* Description */}
              <p className="text-[15.5px] text-gray-500 leading-relaxed mb-9 max-w-md">
                Vardaan Electronics Industries Pvt. Ltd. is an ISO&nbsp;9001 certified
                company established in 2021. We specialize in IPIS, PA, PIS,
                infotainment systems, and CCTV solutions for Rolling Stock applications
                — built for precision, engineered for reliability.
              </p>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-3.5 mb-9" ref={statsRef}>
                <StatCard value={3} suffix="+" label="Years Active" delay={0} animate={statsInView} />
                <StatCard value={58} suffix="+" label="Products" delay={100} animate={statsInView} />
                <StatCard value={4} suffix="" label="Core Systems" delay={200} animate={statsInView} />
              </div>
            </div>
          </div>
          
          {/* EXPERTISE CARDS */}
          <div className="grid md:grid-cols-3 gap-5" ref={cardsRef}>
            <ExpertiseCard
              icon={icons.building}
              title="About Us"
              description="An ISO 9001 certified company delivering world-class railway electronic systems with a commitment to quality and innovation since 2021."
              tags={["ISO 9001", "Est. 2021", "Rolling Stock"]}
              delay={0}
              animate={cardsInView}
            />
            
            <ExpertiseCard
              icon={icons.target}
              title="Our Vision"
              description="To become a leading provider of integrated railway electronic systems — driving innovation, reliability, and complete customer satisfaction."
              tags={["Innovation", "Reliability", "Customer First"]}
              delay={120}
              animate={cardsInView}
            />
            
            <ExpertiseCard
              icon={icons.circuit}
              title="Our Expertise"
              description="Real-time PA announcements, live passenger information displays, IPIS train updates, and advanced CCTV surveillance — all in one ecosystem."
              tags={["PA Systems", "PIS", "IPIS", "CCTV"]}
              delay={240}
              animate={cardsInView}
            />
          </div>
        </div>
      </section>
      
      <ProductShowCase />
    </>
  );
}