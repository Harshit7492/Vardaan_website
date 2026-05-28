// "use client";

// import { useState, useEffect } from "react";
// import Image from "next/image";
// import Link from "next/link";

// // ─── Constants & Assets ──────────────────────────────────────────────────────


// // ─── Main Component ──────────────────────────────────────────────────────────

// export default function Home() {
//  

//   return (
//     <div className="w-full flex flex-col font-sans bg-gray-50 text-gray-900 pb-16">
      
//       {/* ─── IMAGE SLIDER (CAROUSEL) ────────────────────────────────────────── */}
//      
//       {/* ─── ABOUT & SCROLLING TEXT SECTION ───────────────────────────────────── */}
//      <section className="max-w-[75rem] mx-auto w-full px-3 sm:px-4 lg:px-6 mt-6 sm:mt-8 lg:mt-10">
//   <div className="bg-[#00b0b9] rounded-xl sm:rounded-2xl shadow-lg overflow-hidden text-white">
    
//     <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4 sm:gap-6 lg:gap-8 p-4 sm:p-6 lg:p-8">
      
//       {/* IMAGE SECTION */}
//       <div className="col-span-1 lg:col-span-5 flex justify-center lg:justify-start">
//         <img
//           src="/resources/company.png"
//           alt="Vardaan Electronics Building"
//           className="
//             w-full 
//             max-w-[240px] sm:max-w-[280px] md:max-w-[320px] lg:max-w-[360px]
//             rounded-xl shadow-md border border-white/10 object-cover
//           "
//         />
//       </div>

//       {/* CONTENT SECTION */}
//       <div className="col-span-1 lg:col-span-7 flex flex-col justify-center">

//         <div className="scroll-box overflow-hidden max-h-[320px] sm:max-h-[360px] lg:max-h-[420px]">
          
//           <div className="scroll-content flex flex-col gap-6 sm:gap-7 lg:gap-8">

//             {/* ABOUT */}
//             <div className="flex flex-col gap-2">
//               <h3 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
//                 <span>🏢</span> About Us
//               </h3>

//               <p className="text-xs sm:text-sm md:text-base leading-relaxed text-white/90">
//                 Vardaan Electronics Industries Pvt. Ltd. is an
//                 <strong> ISO 9001 certified </strong> company established in 2021.
//                 We specialize in IPIS, PA, PIS, infotainment systems, and CCTV solutions
//                 for Rolling Stock applications.
//               </p>
//             </div>

//             {/* VISION */}
//             <div className="flex flex-col gap-2">
//               <h3 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
//                 <span>🎯</span> Our Vision
//               </h3>

//               <p className="text-xs sm:text-sm md:text-base leading-relaxed text-white/90">
//                 To become a leading provider of integrated railway electronic systems
//                 with innovation, reliability, and customer satisfaction.
//               </p>
//             </div>

//             {/* EXPERTISE */}
//             <div className="flex flex-col gap-2">
//               <h3 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
//                 <span>🛠️</span> Our Expertise
//               </h3>

//               <ul className="text-xs sm:text-sm md:text-base space-y-1 text-white/90 list-disc list-inside">
//                 <li><strong>PA Systems:</strong> Real-time announcements.</li>
//                 <li><strong>PIS Displays:</strong> Passenger information systems.</li>
//                 <li><strong>IPIS Displays:</strong> Live train updates.</li>
//                 <li><strong>CCTV Solutions:</strong> Surveillance systems.</li>
//               </ul>
//             </div>

//             {/* DUPLICATE CONTENT FOR LOOP */}
//             <div className="flex flex-col gap-2">
//               <h3 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
//                 <span>🏢</span> About Us
//               </h3>
//               <p className="text-xs sm:text-sm md:text-base leading-relaxed text-white/90">
//                 ISO 9001 certified company specializing in railway electronic systems.
//               </p>
//             </div>

//             <div className="flex flex-col gap-2">
//               <h3 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
//                 <span>🎯</span> Our Vision
//               </h3>
//               <p className="text-xs sm:text-sm md:text-base text-white/90">
//                 Deliver smart and reliable railway communication systems.
//               </p>
//             </div>

//             <div className="flex flex-col gap-2">
//               <h3 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
//                 <span>🛠️</span> Our Expertise
//               </h3>
//               <ul className="text-xs sm:text-sm md:text-base space-y-1 text-white/90 list-disc list-inside">
//                 <li>PA Systems</li>
//                 <li>PIS Displays</li>
//                 <li>IPIS Displays</li>
//                 <li>CCTV Systems</li>
//               </ul>
//             </div>

//           </div>
//         </div>

//       </div>
//     </div>
//   </div>
// </section>

//       {/* ─── PRODUCTS STRIP (INFINITE MARQUEE) ────────────────────────────────── */}
//       <section className="w-full mt-16">
//         <div className="max-w-6xl mx-auto px-4 mb-4">
//           <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a3a6b] tracking-tight">
//             Products Showcase
//           </h2>
//         </div>

//         <div className="product-strip shadow-md">
//           <div className="scroll-track flex gap-8 items-center py-2">
//             {/* Loop through list of curated product image paths */}
//             {productMarqueeImages.map((src, i) => (
//               <img
//                 key={`p-${i}`}
//                 src={src}
//                 alt={`Product Thumbnail ${i + 1}`}
//                 className="h-28 sm:h-36 w-auto object-contain bg-white p-2 rounded-lg border border-gray-100 hover:scale-110 transition-transform duration-300"
//               />
//             ))}
//             {/* Duplicate same images to create a seamless infinite loop */}
//             {productMarqueeImages.map((src, i) => (
//               <img
//                 key={`p-dup-${i}`}
//                 src={src}
//                 alt={`Product Thumbnail Duplicate ${i + 1}`}
//                 className="h-28 sm:h-36 w-auto object-contain bg-white p-2 rounded-lg border border-gray-100 hover:scale-110 transition-transform duration-300"
//               />
//             ))}
//           </div>
//         </div>
//       </section>

//     </div>
//   );
// }

"use client";

import { useState, useEffect, useRef } from "react";

// ─── Animated Counter Hook ─────────────────────────────────────────────────
function useCounter(target, duration = 1200, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease-out cubic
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
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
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
function StatCard({ value, suffix = "", label, delay = 0, animate }) {
  const count = useCounter(value, 1200, animate);
  return (
    <div
      className="stat-card"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="stat-number">
        {count}
        <span className="stat-suffix">{suffix}</span>
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

// ─── Expertise Card ────────────────────────────────────────────────────────
function ExpertiseCard({ icon, title, description, tags, delay, animate }) {
  return (
    <div
      className={`exp-card ${animate ? "exp-card--visible" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="exp-icon-wrap">
        <svg className="exp-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          {icon}
        </svg>
      </div>
      <h4 className="exp-title">{title}</h4>
      <p className="exp-desc">{description}</p>
      <div className="exp-tags">
        {tags.map((tag) => (
          <span key={tag} className="exp-tag">{tag}</span>
        ))}
      </div>
      <div className="exp-card-line" />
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
  // "/resources/home_slide/7.jpg",
];

// Curate marquee images (handling specific filenames like "2 (1).png" and "17 (2).png")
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

 const [currentSlide, setCurrentSlide] = useState(0);

//   // Auto-advance slide carousel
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
      {/* ── Global Styles ── */}
      <style>{`
        /* ── Section Wrapper ── */
        .about-section {
          background: #ffffff;
          padding: 96px 0 104px;
          position: relative;
          overflow: hidden;
        }
        .about-section::before {
          content: '';
          position: absolute;
          top: -120px;
          right: -120px;
          width: 480px;
          height: 480px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0,176,185,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .about-section::after {
          content: '';
          position: absolute;
          bottom: -80px;
          left: -80px;
          width: 320px;
          height: 320px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(15,42,78,0.04) 0%, transparent 70%);
          pointer-events: none;
        }

        .about-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        /* ── Eyebrow ── */
        .eyebrow-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #edfcfd;
          color: #007a82;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 7px 16px;
          border-radius: 100px;
          border: 1px solid #b6eef1;
          margin-bottom: 22px;
        }
        .eyebrow-pulse {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #00b0b9;
          animation: pulse-dot 2s ease-in-out infinite;
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.35; transform: scale(1.5); }
        }

        /* ── Hero Grid ── */
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 72px;
          align-items: center;
          margin-bottom: 80px;
        }
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 48px;
          }
        }

        /* ── Image Column ── */
        .image-column {
          position: relative;
        }
        .image-frame-outer {
          position: relative;
          border-radius: 24px;
          overflow: visible;
        }
        .image-frame-inner {
          width: 100%;
          aspect-ratio: 4/3;
          border-radius: 20px;
          overflow: hidden;
          background: linear-gradient(145deg, #0d2444 0%, #163966 50%, #00b0b9 120%);
          position: relative;
        }
        .image-frame-inner img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 20px;
        }
        .image-overlay-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom right,
            rgba(15, 42, 78, 0.12),
            transparent 60%
          );
          border-radius: 20px;
          pointer-events: none;
        }

        /* decorative corner accent */
        .image-accent-tl {
          position: absolute;
          top: -12px;
          left: -12px;
          width: 64px;
          height: 64px;
          border-top: 3px solid #00b0b9;
          border-left: 3px solid #00b0b9;
          border-radius: 4px 0 0 0;
          pointer-events: none;
        }
        .image-accent-br {
          position: absolute;
          bottom: -12px;
          right: -12px;
          width: 64px;
          height: 64px;
          border-bottom: 3px solid #0f2a4e;
          border-right: 3px solid #0f2a4e;
          border-radius: 0 0 4px 0;
          pointer-events: none;
        }

        /* floating badges */
        .badge-est {
          position: absolute;
          top: 20px;
          left: -20px;
          background: #0f2a4e;
          color: #fff;
          border-radius: 14px;
          padding: 12px 18px;
          box-shadow: 0 8px 24px rgba(15,42,78,0.3);
          z-index: 10;
        }
        .badge-est .badge-label {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.6);
          display: block;
          margin-bottom: 2px;
        }
        .badge-est .badge-value {
          font-size: 22px;
          font-weight: 800;
          color: #00b0b9;
          line-height: 1;
          display: block;
        }

        .badge-iso {
          position: absolute;
          bottom: 20px;
          right: -20px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 12px 18px;
          display: flex;
          align-items: center;
          gap: 12px;
          box-shadow: 0 12px 32px rgba(0,176,185,0.12);
          z-index: 10;
        }
        .badge-iso-icon {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #00b0b9, #0097a7);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .badge-iso-icon svg {
          width: 22px;
          height: 22px;
          color: #fff;
        }
        .badge-iso-text strong {
          display: block;
          font-size: 13px;
          font-weight: 700;
          color: #0f2a4e;
          line-height: 1.2;
        }
        .badge-iso-text span {
          font-size: 11px;
          color: #6b7280;
        }

        /* ── Content Column ── */
        .content-column h2 {
          font-size: clamp(28px, 3.5vw, 38px);
          font-weight: 800;
          color: #0f2a4e;
          line-height: 1.18;
          margin-bottom: 18px;
          letter-spacing: -0.02em;
        }
        .content-column h2 .accent {
          color: #00b0b9;
          position: relative;
          display: inline-block;
        }
        .content-column h2 .accent::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 100%;
          height: 2px;
          background: #00b0b9;
          opacity: 0.3;
          border-radius: 1px;
        }
        .content-column .lead {
          font-size: 15.5px;
          color: #4b5563;
          line-height: 1.78;
          margin-bottom: 36px;
          max-width: 480px;
        }

        /* ── Stats ── */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
          margin-bottom: 38px;
        }
        @media (max-width: 480px) {
          .stats-grid { grid-template-columns: 1fr 1fr; }
        }

        .stat-card {
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 16px;
          padding: 20px 16px;
          text-align: center;
          transition: border-color 0.22s ease, transform 0.22s ease, background 0.22s ease;
          cursor: default;
        }
        .stat-card:hover {
          border-color: #00b0b9;
          background: #f0fdfd;
          transform: translateY(-3px);
        }
        .stat-number {
          font-size: 30px;
          font-weight: 800;
          color: #0f2a4e;
          line-height: 1;
          margin-bottom: 5px;
          letter-spacing: -0.03em;
        }
        .stat-suffix {
          color: #00b0b9;
          font-size: 22px;
        }
        .stat-label {
          font-size: 11px;
          color: #9ca3af;
          text-transform: uppercase;
          letter-spacing: 0.07em;
          font-weight: 600;
        }

        /* ── CTA Button ── */
        .cta-row {
          display: flex;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
        }
        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #00b0b9;
          color: #fff;
          font-size: 14.5px;
          font-weight: 600;
          padding: 14px 30px;
          border-radius: 100px;
          border: none;
          cursor: pointer;
          text-decoration: none;
          transition: background 0.2s, transform 0.18s;
          letter-spacing: 0.01em;
        }
        .btn-primary:hover { background: #009aa2; transform: translateY(-2px); }
        .btn-primary svg { width: 16px; height: 16px; transition: transform 0.2s; }
        .btn-primary:hover svg { transform: translateX(3px); }

        .btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #0f2a4e;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          opacity: 0.7;
          transition: opacity 0.2s;
        }
        .btn-ghost:hover { opacity: 1; }

        /* ── Section Divider ── */
        .pillar-header {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 40px;
        }
        .pillar-header h3 {
          font-size: 13px;
          font-weight: 700;
          color: #9ca3af;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          white-space: nowrap;
        }
        .pillar-line {
          flex: 1;
          height: 1px;
          background: linear-gradient(to right, #e5e7eb, transparent);
        }

        /* ── Expertise Cards ── */
        .expertise-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }
        @media (max-width: 860px) {
          .expertise-grid { grid-template-columns: 1fr; }
        }
        @media (min-width: 480px) and (max-width: 860px) {
          .expertise-grid { grid-template-columns: 1fr 1fr; }
        }

        .exp-card {
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 22px;
          padding: 30px 26px;
          position: relative;
          overflow: hidden;
          transition:
            border-color 0.28s ease,
            transform 0.28s ease,
            box-shadow 0.28s ease;
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 0.5s ease,
            transform 0.5s ease,
            border-color 0.28s ease,
            box-shadow 0.28s ease;
        }
        .exp-card--visible {
          opacity: 1;
          transform: translateY(0);
        }
        .exp-card:hover {
          border-color: rgba(0,176,185,0.4);
          transform: translateY(-5px);
          box-shadow: 0 20px 48px rgba(0,176,185,0.08);
        }

        /* top accent bar */
        .exp-card-line {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(to right, #00b0b9, #0097a7);
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
          border-radius: 22px 22px 0 0;
        }
        .exp-card:hover .exp-card-line {
          transform: scaleX(1);
        }

        /* subtle dot pattern bg on card */
        .exp-card::before {
          content: '';
          position: absolute;
          top: 0; right: 0;
          width: 160px; height: 160px;
          background-image: radial-gradient(#00b0b9 1px, transparent 1px);
          background-size: 16px 16px;
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
          mask-image: radial-gradient(circle at top right, black 30%, transparent 70%);
          -webkit-mask-image: radial-gradient(circle at top right, black 30%, transparent 70%);
        }
        .exp-card:hover::before { opacity: 0.05; }

        .exp-icon-wrap {
          width: 54px;
          height: 54px;
          background: #edfcfd;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          transition: background 0.25s, transform 0.25s;
        }
        .exp-card:hover .exp-icon-wrap {
          background: #00b0b9;
          transform: scale(1.08);
        }
        .exp-icon {
          width: 26px;
          height: 26px;
          color: #00b0b9;
          transition: color 0.25s;
        }
        .exp-card:hover .exp-icon { color: #fff; }

        .exp-title {
          font-size: 17px;
          font-weight: 700;
          color: #0f2a4e;
          margin-bottom: 10px;
          letter-spacing: -0.01em;
        }
        .exp-desc {
          font-size: 14px;
          color: #6b7280;
          line-height: 1.7;
          margin-bottom: 18px;
        }
        .exp-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
        }
        .exp-tag {
          background: #f3f4f6;
          color: #374151;
          font-size: 11px;
          font-weight: 600;
          padding: 4px 11px;
          border-radius: 100px;
          letter-spacing: 0.04em;
          transition: background 0.2s, color 0.2s;
        }
        .exp-card:hover .exp-tag {
          background: #edfcfd;
          color: #007a82;
        }

        /* ── Fade-in animations ── */
        .fade-up {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .fade-up--visible {
          opacity: 1;
          transform: translateY(0);
        }
        .fade-left {
          opacity: 0;
          transform: translateX(-28px);
          transition: opacity 0.65s ease, transform 0.65s ease;
        }
        .fade-left--visible {
          opacity: 1;
          transform: translateX(0);
        }
        .fade-right {
          opacity: 0;
          transform: translateX(28px);
          transition: opacity 0.65s ease, transform 0.65s ease;
        }
        .fade-right--visible {
          opacity: 1;
          transform: translateX(0);
        }
      `}</style>
 <section className="relative w-full  mx-auto px-4  h-[300px] sm:h-[400px] md:h-[480px] overflow-hidden  group">
        {SLIDE_IMAGES.map((src, index) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <img
              src={src}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover select-none"
            />
            {/* Elegant overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </div>
        ))}

        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-[#00b0b9] text-white p-2 sm:p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md"
          aria-label="Previous Slide"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-[#00b0b9] text-white p-2 sm:p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md"
          aria-label="Next Slide"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Indicators Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {SLIDE_IMAGES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-[#00b0b9] w-6" : "bg-white/50 hover:bg-white"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>
   
      <section className="about-section">
        <div className="about-container">

          {/* ── HERO GRID ───────────────────────────────────────────────── */}
          <div className="hero-grid" ref={heroRef}>

            {/* Image Column */}
            <div className={`image-column fade-left ${heroInView ? "fade-left--visible" : ""}`}>
              <div className="image-frame-outer">
                <div className="image-accent-tl" />
                <div className="image-accent-br" />

                {/* Est. Badge */}
                <div className="badge-est" aria-label="Established in 2021">
                  <span className="badge-label">Established</span>
                  <span className="badge-value">2021</span>
                </div>

                {/* Image */}
                <div className="image-frame-inner">
                  <img
                    src="/resources/company.png"
                    alt="Vardaan Electronics Industries building"
                    loading="lazy"
                  />
                  <div className="image-overlay-gradient" />
                </div>

                {/* ISO Badge */}
                <div className="badge-iso" aria-label="ISO 9001 Certified">
                  <div className="badge-iso-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <div className="badge-iso-text">
                    <strong>ISO 9001 Certified</strong>
                    <span>Quality Management</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className={`content-column fade-right ${heroInView ? "fade-right--visible" : ""}`}>

              <div className="eyebrow-pill">
                <span className="eyebrow-pulse" aria-hidden="true" />
                About Vardaan Electronics
              </div>

              <h2>
                Railway Electronics{" "}
                <span className="accent">Reimagined</span>
                <br />
                for the Modern Era
              </h2>

              <p className="lead">
                Vardaan Electronics Industries Pvt. Ltd. is an ISO&nbsp;9001 certified
                company established in 2021. We specialize in IPIS, PA, PIS,
                infotainment systems, and CCTV solutions for Rolling Stock applications
                — built for precision, engineered for reliability.
              </p>

              {/* Stats */}
              <div className="stats-grid" ref={statsRef}>
                <StatCard value={3}  suffix="+"  label="Years Active"   delay={0}   animate={statsInView} />
                <StatCard value={58} suffix="+"  label="Products"        delay={100} animate={statsInView} />
                <StatCard value={4}  suffix=""   label="Core Systems"    delay={200} animate={statsInView} />
              </div>

              {/* CTA */}
              <div className="cta-row">
                <a href="/products" className="btn-primary">
                  Explore Products
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
                <a href="/about" className="btn-ghost">
                  Learn more about us →
                </a>
              </div>
            </div>

          </div>

          {/* ── EXPERTISE PILLARS ────────────────────────────────────────── */}
          

          <div className="expertise-grid" ref={cardsRef}>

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
    
            <section className="w-full mt-16">
         <div className="max-w-6xl mx-auto px-4 mb-4">
            {/* <div className="pillar-header">
            <h3>What We Deliver</h3>
            <div className="pillar-line" />
          </div> */}
           <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a3a6b] tracking-tight">
             Products Showcase
           </h2>
         </div>

         <div className="product-strip shadow-md">
           <div className="scroll-track flex gap-8 items-center py-2">
            {productMarqueeImages.map((src, i) => (
              <img
                key={`p-${i}`}
                src={src}
                alt={`Product Thumbnail ${i + 1}`}
                className="h-28 sm:h-36 w-auto object-contain bg-white p-2 rounded-lg border border-gray-100 hover:scale-110 transition-transform duration-300"
              />
            ))}
            {/* Duplicate same images to create a seamless infinite loop */}
            {productMarqueeImages.map((src, i) => (
              <img
                key={`p-dup-${i}`}
                src={src}
                alt={`Product Thumbnail Duplicate ${i + 1}`}
                className="h-28 sm:h-36 w-auto object-contain bg-white p-2 rounded-lg border border-gray-100 hover:scale-110 transition-transform duration-300"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}