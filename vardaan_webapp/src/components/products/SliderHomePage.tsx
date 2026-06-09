"use client";

import { useState, useEffect, useCallback } from "react";

interface Slide {
  src: string;
  title: string;
  subtitle: string;
  tag: string;
}

const SLIDES: Slide[] = [
  {
    src: "https://images.unsplash.com/photo-1753060151787-4b170f2c6251?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    title: "Powering India's Railway Future",
    subtitle: "Advanced PA, PIS & IPIS systems engineered for precision and reliability across Rolling Stock applications.",
    tag: "Innovation in Motion",
  },
  {
    src: "https://images.unsplash.com/photo-1713456957972-b6c68db791ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    title: "Passenger Information Redefined",
    subtitle: "Real-time display systems and smart announcements that keep millions of passengers informed — every journey, every station.",
    tag: "PIS · PA Systems",
  },
  {
    src: "https://images.unsplash.com/photo-1625362798521-ae5433177cb2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    title: "Seamless Station Intelligence",
    subtitle: "Integrated surveillance, dynamic signage and onboard infotainment — all from one ISO 9001 certified ecosystem.",
    tag: "CCTV · IOB · IPIS",
  },
  {
    src: "https://images.unsplash.com/photo-1713918308760-5c9a02a8ca46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    title: "Engineering at Full Speed",
    subtitle: "Made in India. Built for the world. Delivering cutting-edge electronics to India's most demanding rail projects.",
    tag: "Make in India",
  },
  {
    src: "https://images.unsplash.com/photo-1759085134728-8a2a2584ea61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    title: "Smart Interiors, Smarter Journeys",
    subtitle: "Next-generation onboard displays and passenger comfort systems transforming every ride into a premium experience.",
    tag: "Onboard Excellence",
  },
  {
    src: "https://images.unsplash.com/photo-1555124618-81b95d0e5892?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    title: "Trusted by India's Rail Network",
    subtitle: "Proven technology. Reliable delivery. Over 58+ products deployed across India's growing rail infrastructure.",
    tag: "58+ Products",
  },
];

export default function SliderHomePage() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [animating, setAnimating] = useState(false);
  const [textVisible, setTextVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  const INTERVAL = 5000;

  const goTo = useCallback((index: number) => {
    if (animating || index === current) return;
    setAnimating(true);
    setTextVisible(false);
    setPrev(current);
    setProgress(0);

    setTimeout(() => {
      setCurrent(index);
      setAnimating(false);
      setTimeout(() => setTextVisible(true), 100);
    }, 700);
  }, [animating, current]);

  const next = useCallback(() => goTo((current + 1) % SLIDES.length), [current, goTo]);
  const prev_ = useCallback(() => goTo((current - 1 + SLIDES.length) % SLIDES.length), [current, goTo]);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(next, INTERVAL);
    return () => clearInterval(timer);
  }, [next]);

  // Progress bar
  useEffect(() => {
    setProgress(0);
    const start = Date.now();
    const raf = requestAnimationFrame(function tick() {
      const elapsed = Date.now() - start;
      setProgress(Math.min((elapsed / INTERVAL) * 100, 100));
      if (elapsed < INTERVAL) requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [current]);

  return (
    <section className="relative w-full overflow-hidden" style={{ height: "100svh", minHeight: 480, maxHeight: 900 }}>

      {/* Slides */}
      {SLIDES.map((slide, i) => (
        <div
          key={slide.src}
          className="absolute inset-0"
          style={{
            zIndex: i === current ? 2 : i === prev ? 1 : 0,
            pointerEvents: i === current ? "auto" : "none",
          }}
        >
          {/* Image with Ken Burns */}
          <div
            className="absolute inset-0 transition-transform duration-[8000ms] ease-out will-change-transform"
            style={{
              transform: i === current ? "scale(1.06)" : "scale(1)",
              transitionTimingFunction: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            }}
          >
            <img
              src={slide.src}
              alt={slide.title}
              className="w-full h-full object-cover select-none"
              draggable={false}
            />
          </div>

          {/* Multi-layer gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

          {/* Fade transition overlay */}
          <div
            className="absolute inset-0 bg-[#0a1929] transition-opacity duration-700 z-10"
            style={{ opacity: i === current && animating ? 1 : i === current ? 0 : i === prev && animating ? 0 : 1 }}
          />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-20 h-full flex items-center">
        <div className="max-w-screen-xl mx-auto px-6 sm:px-10 lg:px-16 w-full">
          <div className="max-w-2xl">

            {/* Tag pill */}
            <div
              className="transition-all duration-500"
              style={{
                opacity: textVisible ? 1 : 0,
                transform: textVisible ? "translateY(0)" : "translateY(16px)",
                transitionDelay: "0ms",
              }}
            >
              <span className="inline-flex items-center gap-2 bg-[#00b0b9]/20 backdrop-blur-sm border border-[#00b0b9]/30 text-[#4dd9e0] text-xs font-bold tracking-[0.15em] uppercase px-4 py-1.5 rounded-full mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00b0b9] animate-pulse" />
                {SLIDES[current].tag}
              </span>
            </div>

            {/* Heading */}
            <div
              className="transition-all duration-600"
              style={{
                opacity: textVisible ? 1 : 0,
                transform: textVisible ? "translateY(0)" : "translateY(24px)",
                transitionDelay: "80ms",
              }}
            >
              <h1 className="text-white mb-5 leading-tight" style={{ fontSize: "clamp(28px, 5vw, 60px)", fontWeight: 800, letterSpacing: "-0.02em" }}>
                {SLIDES[current].title.split(" ").map((word, i, arr) =>
                  i >= arr.length - 2 ? (
                    <span key={i} className="text-[#00b0b9]">{word}{i < arr.length - 1 ? " " : ""}</span>
                  ) : (
                    <span key={i}>{word} </span>
                  )
                )}
              </h1>
            </div>

            {/* Subtitle */}
            <div
              className="transition-all duration-600"
              style={{
                opacity: textVisible ? 1 : 0,
                transform: textVisible ? "translateY(0)" : "translateY(24px)",
                transitionDelay: "160ms",
              }}
            >
              <p className="text-white/70 mb-8 leading-relaxed max-w-xl" style={{ fontSize: "clamp(14px, 1.8vw, 17px)" }}>
                {SLIDES[current].subtitle}
              </p>
            </div>

            {/* CTAs */}
            <div
              className="flex flex-wrap gap-3 transition-all duration-600"
              style={{
                opacity: textVisible ? 1 : 0,
                transform: textVisible ? "translateY(0)" : "translateY(24px)",
                transitionDelay: "240ms",
              }}
            >
              <a
                href="/products"
                className="inline-flex items-center gap-2 bg-[#00b0b9] hover:bg-[#009aa3] text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,176,185,0.4)] active:translate-y-0"
              >
                Explore Products
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/20 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Slide counter */}
      <div className="absolute top-1/2 right-6 sm:right-10 -translate-y-1/2 z-20 hidden lg:flex flex-col items-center gap-3">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className="relative group"
            aria-label={`Go to slide ${i + 1}`}
          >
            <div
              className="transition-all duration-300 rounded-full"
              style={{
                width: i === current ? 3 : 3,
                height: i === current ? 32 : 16,
                background: i === current ? "#00b0b9" : "rgba(255,255,255,0.3)",
              }}
            />
          </button>
        ))}
      </div>

      {/* Nav arrows */}
      <button
        onClick={prev_}
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-[#00b0b9] hover:border-[#00b0b9] transition-all duration-200 flex items-center justify-center hover:-translate-x-0.5 hover:-translate-y-1/2 group"
        aria-label="Previous"
      >
        <svg className="w-5 h-5 transition-transform duration-200 group-hover:-translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={next}
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-[#00b0b9] hover:border-[#00b0b9] transition-all duration-200 flex items-center justify-center hover:translate-x-0.5 hover:-translate-y-1/2 group"
        aria-label="Next"
      >
        <svg className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Bottom bar — dots + progress */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        {/* Progress bar */}
        <div className="h-[2px] bg-white/10">
          <div
            className="h-full bg-[#00b0b9] transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Dot indicators */}
        <div className="flex items-center justify-center gap-2 py-4">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className="transition-all duration-300 rounded-full"
              style={{
                width: i === current ? 28 : 8,
                height: 8,
                background: i === current ? "#00b0b9" : "rgba(255,255,255,0.35)",
              }}
            />
          ))}
        </div>
      </div>

      {/* Slide number */}
      <div className="absolute bottom-16 right-6 sm:right-10 z-20 hidden sm:flex items-center gap-2 text-white/40 text-xs font-mono">
        <span className="text-white font-bold text-sm">{String(current + 1).padStart(2, "0")}</span>
        <span>/</span>
        <span>{String(SLIDES.length).padStart(2, "0")}</span>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-1.5 text-white/40">
        <span className="text-[10px] uppercase tracking-widest font-semibold">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent animate-bounce" />
      </div>
    </section>
  );
}