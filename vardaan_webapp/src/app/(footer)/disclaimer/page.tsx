"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

const DISCLAIMER_SECTIONS = [
  {
    id: "general-information",
    title: "General Information",
    lead: "For informational purposes only.",
    content: [
      "The information provided on the website of Vardaan Electronics Industries Pvt. Ltd. is for general informational purposes only. While we strive to keep the information up to date and accurate, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the information contained on this website.",
      "Any reliance you place on such information is strictly at your own risk. We reserve the right to modify, update, or remove content without prior notice.",
    ],
  },
  {
    id: "product-specifications",
    title: "Product Specifications",
    lead: "Subject to change without notice.",
    content: [
      "All product specifications, descriptions, and images on this website are subject to change without prior notice. While we make every effort to ensure accuracy, actual products may vary from images shown.",
      "For critical applications, please contact our sales team directly to verify current specifications and availability before making purchasing decisions.",
    ],
    items: [
      "Product images are for illustration only - actual products may differ",
      "Specifications may be updated as products evolve",
      "Lead times and availability are estimates and may change",
    ],
  },
  {
    id: "technical-advice",
    title: "Technical Advice",
    lead: "Not a substitute for engineering judgment.",
    content: [
      "Any technical information, application notes, or design advice provided on this website is offered in good faith and based on our experience. However, it is your responsibility to ensure that any product is suitable for your specific application.",
      "We strongly recommend thorough testing and validation before integrating our products into safety-critical or life-support systems.",
    ],
  },
  {
    id: "third-party-content",
    title: "Third-Party Content",
    lead: "We don't control external sites.",
    content: [
      "Our website may contain links to third-party websites, reference materials, or resources. These are provided for convenience only and do not constitute endorsement.",
      "Vardaan Electronics Industries Pvt. Ltd. has no control over the content, accuracy, or availability of third-party sites and assumes no responsibility for any loss or damage arising from their use.",
    ],
  },
  {
    id: "liability",
    title: "Limitation of Liability",
    lead: "Use at your own risk.",
    content: [
      "To the fullest extent permitted by law, Vardaan Electronics Industries Pvt. Ltd. disclaims all liability for any direct, indirect, incidental, consequential, or punitive damages arising from:",
    ],
    items: [
      "Use or inability to use this website",
      "Reliance on any information provided on this website",
      "Errors, omissions, or inaccuracies in website content",
      "Unauthorized access to or alteration of your transmissions or data",
      "Statements or conduct of any third party on the website",
    ],
  },
  {
    id: "no-warranty",
    title: "No Warranty",
    lead: "As-is, where-is.",
    content: [
      "This website and all content, products, and services provided through it are provided on an 'as is' and 'as available' basis without any warranties of any kind, either express or implied.",
      "We do not warrant that the website will be uninterrupted, error-free, or free from viruses or other harmful components. You assume all responsibility for your use of this website and any linked resources.",
    ],
  },
  {
    id: "forward-looking",
    title: "Forward-Looking Statements",
    lead: "Predictions aren't promises.",
    content: [
      "Some content on this website may contain forward-looking statements regarding future products, performance, or market trends. These statements are based on current expectations and involve risks and uncertainties.",
      "Actual results may differ materially from those expressed or implied. We undertake no obligation to update forward-looking statements to reflect new information or future events.",
    ],
  },
  {
    id: "jurisdiction",
    title: "Jurisdiction",
    lead: "Governed by Indian law.",
    content: [
      "This disclaimer and your use of this website shall be governed by and construed in accordance with the laws of India. Any dispute arising from or relating to this disclaimer or your use of this website shall be subject to the exclusive jurisdiction of the courts in Noida, Uttar Pradesh, India.",
    ],
  },
];

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const obs: IntersectionObserver[] = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const o = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setActive(id); },
        { rootMargin: "-35% 0px -60% 0px" }
      );
      o.observe(el);
      obs.push(o);
    });
    return () => obs.forEach((o) => o.disconnect());
  }, [ids]);
  return active;
}

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) { setVisible(true); o.disconnect(); }
      },
      { threshold: 0.08 }
    );
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return { ref, visible };
}

function SectionRow({ section, index }: { section: typeof DISCLAIMER_SECTIONS[0]; index: number }) {
  const { ref, visible } = useReveal();
  const isEven = index % 2 === 0;

  return (
    <div
      id={section.id}
      ref={ref}
      className="scroll-mt-28 grid md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr] border-b border-slate-100 last:border-0"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(32px)",
        transition: `opacity 0.6s ease ${index * 70}ms, transform 0.6s ease ${index * 70}ms`,
      }}
    >
      <div
        className="py-10 px-8 md:px-10 flex flex-col justify-start border-b md:border-b-0 md:border-r border-slate-100"
        style={{
          background: isEven
            ? "linear-gradient(160deg, #f8faff 0%, #f0fafb 100%)"
            : "#fff",
        }}
      >
        <span
          className="text-[11px] font-bold tracking-[0.2em] uppercase mb-4 block"
          style={{ color: "#00b0b9" }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <h2
          className="text-2xl lg:text-3xl leading-snug mb-3"
          style={{
            fontFamily: "'Fraunces', Georgia, serif",
            fontWeight: 600,
            color: "#1a3a6b",
          }}
        >
          {section.title}
        </h2>
        <p
          className="text-[13px] leading-relaxed"
          style={{ color: "#00b0b9", fontWeight: 500 }}
        >
          {section.lead}
        </p>
      </div>

      <div className="py-10 px-8 md:px-12 bg-white flex flex-col justify-center">
        {section.content?.map((para, i) => (
          <p
            key={i}
            className="text-[15px] leading-[1.85] mb-4"
            style={{ color: "#4a5568", fontFamily: "'DM Sans', sans-serif" }}
          >
            {para}
          </p>
        ))}
        {section.items && (
          <ul className="space-y-3">
            {section.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-[15px] leading-relaxed"
                style={{ color: "#4a5568", fontFamily: "'DM Sans', sans-serif" }}
              >
                <span
                  className="mt-[9px] w-1 h-1 rounded-full flex-shrink-0"
                  style={{ background: "#00b0b9" }}
                />
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function Disclaimer() {
  const ids = DISCLAIMER_SECTIONS.map((s) => s.id);
  const active = useActiveSection(ids);

  return (
    <main className="w-full bg-white min-h-screen" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <section className="relative h-[220px] md:h-[300px] lg:h-[340px] overflow-hidden w-full">
        <Image
          src="/images/disclaimer-banner.jpg"
          alt="Disclaimer"
          fill
          priority
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(120deg, rgba(15,32,70,0.92) 0%, rgba(0,100,120,0.65) 100%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div
          className="absolute right-8 bottom-0 leading-none select-none pointer-events-none"
          style={{
            fontFamily: "'Fraunces', Georgia, serif",
            fontSize: "clamp(80px, 18vw, 220px)",
            fontWeight: 700,
            color: "rgba(255,255,255,0.04)",
            lineHeight: 1,
          }}
        >
          ⚠️
        </div>

        <div className="relative z-10 h-full flex flex-col justify-end px-6 sm:px-10 md:px-16 lg:px-20 pb-10 md:pb-14">
          <p
            className="text-[11px] font-bold tracking-[0.25em] uppercase mb-3"
            style={{ color: "#00b0b9" }}
          >
            Legal Notice · Vardaan Electronics Industries Pvt. Ltd.
          </p>
          <h1
            className="text-white text-4xl sm:text-5xl md:text-6xl leading-[1.1]"
            style={{ fontFamily: "'Fraunces', Georgia, serif", fontWeight: 600 }}
          >
            Disclaimer
            <br />
            <em style={{ fontStyle: "italic", fontWeight: 300 }}>& Legal Notice</em>
          </h1>
          <p className="text-white/40 text-xs mt-4 tracking-wide">
            Effective: June 2025
          </p>
        </div>
      </section>

      <div className="w-full flex flex-col lg:flex-row items-start">
        <aside
          className="hidden lg:flex flex-col w-64 xl:w-72 flex-shrink-0 sticky top-0 h-screen border-r border-slate-100 pt-12 pb-8 px-8"
          style={{ background: "#f8fafc" }}
        >
          <p
            className="text-[10px] font-bold tracking-[0.22em] uppercase mb-6"
            style={{ color: "#94a3b8" }}
          >
            Contents
          </p>

          <div className="relative">
            <div
              className="absolute left-[7px] top-0 bottom-0 w-px"
              style={{ background: "#e2e8f0" }}
            />
            <nav className="space-y-1 relative">
              {DISCLAIMER_SECTIONS.map((s) => {
                const isActive = active === s.id;
                return (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="flex items-center gap-3 py-1.5 text-[12.5px] transition-all duration-200"
                    style={{
                      color: isActive ? "#1a3a6b" : "#94a3b8",
                      fontWeight: isActive ? 600 : 400,
                    }}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border-2 flex-shrink-0 transition-all duration-200 z-10"
                      style={{
                        borderColor: isActive ? "#00b0b9" : "#e2e8f0",
                        background: isActive ? "#00b0b9" : "#f8fafc",
                        boxShadow: isActive ? "0 0 0 3px rgba(0,176,185,0.15)" : "none",
                      }}
                    />
                    <span className="leading-snug">{s.title}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="mt-auto">
            <div
              className="rounded-xl p-4 text-[11px] leading-relaxed border"
              style={{ background: "#fff8e7", borderColor: "#ffe5b4", color: "#8b6914" }}
            >
              <p className="font-semibold mb-1">⚠️ Important Notice</p>
              <p style={{ color: "#a07828" }}>
                This disclaimer contains important legal information. Please read carefully.
              </p>
            </div>
          </div>
        </aside>

        <div className="flex-1 min-w-0">
          <div
            className="w-full px-6 sm:px-10 md:px-16 py-10 md:py-14 border-b border-slate-100"
            style={{ background: "linear-gradient(90deg, #f0fafb, #f8faff)" }}
          >
            <p
              className="text-base md:text-lg leading-[1.9] text-slate-600"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Please read this disclaimer carefully before using the website of{" "}
              <strong className="text-[#1a3a6b] font-semibold">
                Vardaan Electronics Industries Pvt. Ltd.
              </strong>{" "}
              By accessing or using any part of this website, you acknowledge and agree to the terms of this disclaimer. If you do not agree, please discontinue use immediately.
            </p>
          </div>

          <div className="w-full">
            {DISCLAIMER_SECTIONS.map((section, i) => (
              <SectionRow key={section.id} section={section} index={i} />
            ))}
          </div>

          <div
            className="w-full px-6 sm:px-10 md:px-16 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-slate-100"
            style={{ background: "#f8fafc" }}
          >
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} Vardaan Electronics Industries Pvt. Ltd. · All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="/terms" className="text-xs hover:text-[#00b0b9] transition-colors" style={{ color: "#94a3b8" }}>
                Terms
              </a>
              <a href="/privacy" className="text-xs hover:text-[#00b0b9] transition-colors" style={{ color: "#94a3b8" }}>
                Privacy
              </a>
              <a href="/cookie-policy" className="text-xs hover:text-[#00b0b9] transition-colors" style={{ color: "#94a3b8" }}>
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}