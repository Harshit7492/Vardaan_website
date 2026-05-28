"use client";

import { useState, useEffect, useRef } from "react";
import ProductShowCase from "../components/products/ProductShowCase";
import SliderHomePage from "../components/products/SliderHomePage";

// ─── Animated Counter Hook ─────────────────────────────────────────────────
function useCounter(target: number, duration = 1200, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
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
function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ─── Stat Card ─────────────────────────────────────────────────────────────
function StatCard({ value, suffix = "", label, delay = 0, animate }: any) {
  const count = useCounter(value, 1200, animate);
  return (
    <div
      className="stat-card bg-[#f9fafb] border border-[#e5e7eb] rounded-2xl p-5 text-center hover:border-[#00b0b9] hover:bg-[#f0fdfd] transition-all"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="stat-number text-4xl font-extrabold text-[#0f2a4e]">
        {count}
        <span className="stat-suffix text-[#00b0b9] text-3xl">{suffix}</span>
      </div>
      <div className="stat-label text-xs uppercase tracking-widest text-[#9ca3af] font-semibold mt-1">
        {label}
      </div>
    </div>
  );
}

// ─── Expertise Card ────────────────────────────────────────────────────────
function ExpertiseCard({ icon, title, description, tags, delay, animate }: any) {
  return (
    <div
      className={`exp-card bg-white border border-[#e5e7eb] rounded-3xl p-8 relative overflow-hidden transition-all duration-300 hover:border-[#00b0b9]/40 hover:shadow-2xl ${animate ? "exp-card--visible" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="exp-icon-wrap w-14 h-14 bg-[#edfcfd] rounded-2xl flex items-center justify-center mb-6 transition-all">
        <svg className="exp-icon w-7 h-7 text-[#00b0b9]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          {icon}
        </svg>
      </div>
      <h4 className="exp-title text-xl font-bold text-[#0f2a4e] mb-3">{title}</h4>
      <p className="exp-desc text-[#6b7280] leading-relaxed mb-6">{description}</p>
      <div className="exp-tags flex flex-wrap gap-2">
        {tags.map((tag: string) => (
          <span key={tag} className="exp-tag text-xs font-semibold px-4 py-1.5 bg-[#f3f4f6] text-[#374151] rounded-full transition-colors">
            {tag}
          </span>
        ))}
      </div>
      <div className="exp-card-line absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00b0b9] to-[#0097a7] scale-x-0 transition-transform origin-left" />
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

  const productMarqueeImages = [
    ...Array.from({ length: 58 }, (_, i) => {
      const num = i + 1;
      if (num === 2) return "/resources/product_images/2 (1).png";
      if (num === 17) return "/resources/product_images/17 (2).png";
      return `/resources/product_images/${num}.png`;
    }),
    "/resources/pa/Emergency_Push_Button.png",
    "/resources/pa/Driver_Desk.png",
    "/resources/pa/Main_Processing_unit.png",
    "/resources/pa/Emergency_talk_back_unit.png",
  ];

  return (
    <>
      {/* ── Global Styles + Tailwind Enhancements ── */}
      <style>{`
        /* Keep your complex animations & pseudo elements */
        .about-section {
          background: #ffffff;
          padding: 96px 0 104px;
          position: relative;
          overflow: hidden;
        }
        .about-section::before, .about-section::after {
          content: '';
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }
        .about-section::before {
          top: -120px; right: -120px; width: 480px; height: 480px;
          background: radial-gradient(circle, rgba(0,176,185,0.06) 0%, transparent 70%);
        }
        .about-section::after {
          bottom: -80px; left: -80px; width: 320px; height: 320px;
          background: radial-gradient(circle, rgba(15,42,78,0.04) 0%, transparent 70%);
        }

        /* Existing complex styles remain */
        .image-frame-inner { background: linear-gradient(145deg, #0d2444 0%, #163966 50%, #00b0b9 120%); }
        .exp-card-line { transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1); }
        .exp-card:hover .exp-card-line { transform: scaleX(1); }
        /* ... keep all your other custom styles (fade animations, badges, etc.) ... */
      `}</style>

      {/* ─── SLIDER ───────────────────────────────────── */}
      <SliderHomePage slides={SLIDE_IMAGES} />

      {/* ─── ABOUT SECTION ───────────────────────────────────── */}
      <section className="about-section">
        <div className="about-container max-w-[1200px] mx-auto px-6">

          {/* Hero Grid */}
          <div className="hero-grid grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center mb-20" ref={heroRef}>
            
            {/* Image Column */}
            <div className={`image-column ${heroInView ? "fade-left--visible" : "fade-left"}`}>
              {/* Your existing image column content with Tailwind + custom classes */}
              <div className="image-frame-outer relative">
                <div className="image-accent-tl absolute -top-3 -left-3 w-16 h-16 border-t-4 border-l-4 border-[#00b0b9] rounded-tl-xl" />
                <div className="image-accent-br absolute -bottom-3 -right-3 w-16 h-16 border-b-4 border-r-4 border-[#0f2a4e] rounded-br-xl" />

                <div className="badge-est absolute -top-4 -left-6 bg-[#0f2a4e] text-white px-6 py-4 rounded-2xl shadow-xl z-10">
                  <span className="badge-label text-xs tracking-widest opacity-75">ESTABLISHED</span>
                  <span className="badge-value text-4xl font-bold text-[#00b0b9]">2021</span>
                </div>

                <div className="image-frame-inner rounded-3xl overflow-hidden shadow-2xl relative">
                  <img src="/resources/company.png" alt="Vardaan Electronics" className="w-full h-full object-cover" />
                  <div className="image-overlay-gradient absolute inset-0" />
                </div>

                <div className="badge-iso absolute -bottom-6 -right-6 bg-white border border-[#e2e8f0] rounded-2xl p-5 flex items-center gap-4 shadow-xl">
                  {/* ISO content */}
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className={`content-column ${heroInView ? "fade-right--visible" : "fade-right"}`}>
              <div className="eyebrow-pill inline-flex items-center gap-2 bg-[#edfcfd] text-[#007a82] text-xs font-bold tracking-widest px-6 py-3 rounded-full border border-[#b6eef1] mb-6">
                <span className="eyebrow-pulse w-2 h-2 bg-[#00b0b9] rounded-full animate-pulse" />
                ABOUT VARDAAN ELECTRONICS
              </div>

              <h2 className="text-4xl md:text-5xl font-bold leading-tight text-[#0f2a4e] mb-6">
                Railway Electronics <span className="text-[#00b0b9]">Reimagined</span> for the Modern Era
              </h2>

              <p className="lead text-[#4b5563] text-[15.5px] leading-relaxed max-w-lg mb-10">
                Vardaan Electronics Industries Pvt. Ltd. is an ISO 9001 certified company established in 2021...
              </p>

              <div className="stats-grid grid grid-cols-1 sm:grid-cols-3 gap-6" ref={statsRef}>
                <StatCard value={3} suffix="+" label="Years Active" delay={0} animate={statsInView} />
                <StatCard value={58} suffix="+" label="Products" delay={100} animate={statsInView} />
                <StatCard value={4} label="Core Systems" delay={200} animate={statsInView} />
              </div>

              <div className="cta-row flex flex-wrap gap-4 mt-10">
                <a href="/products" className="btn-primary bg-[#00b0b9] hover:bg-[#0097a2] text-white font-semibold px-8 py-4 rounded-full flex items-center gap-2 transition">
                  Explore Products →
                </a>
                <a href="/about" className="btn-ghost text-[#0f2a4e] font-semibold hover:text-black transition">
                  Learn more about us →
                </a>
              </div>
            </div>
          </div>

          {/* Expertise Section */}
          <div className="pillar-header flex items-center gap-6 mb-10">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#9ca3af]">What We Deliver</h3>
            <div className="pillar-line flex-1 h-px bg-gradient-to-r from-[#e5e7eb] to-transparent" />
          </div>

          <div className="expertise-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" ref={cardsRef}>
            <ExpertiseCard
              icon={icons.building}
              title="About Us"
              description="An ISO 9001 certified company delivering world-class railway electronic systems..."
              tags={["ISO 9001", "Est. 2021", "Rolling Stock"]}
              delay={0}
              animate={cardsInView}
            />
            <ExpertiseCard
              icon={icons.target}
              title="Our Vision"
              description="To become a leading provider of integrated railway electronic systems..."
              tags={["Innovation", "Reliability", "Customer First"]}
              delay={120}
              animate={cardsInView}
            />
            <ExpertiseCard
              icon={icons.circuit}
              title="Our Expertise"
              description="Real-time PA announcements, live passenger information displays..."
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