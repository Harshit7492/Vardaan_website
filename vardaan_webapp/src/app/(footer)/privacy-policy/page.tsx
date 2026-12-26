"use client";

// Add to layout.tsx or _document.tsx:
// <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,600;0,9..144,700;1,9..144,300&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

// ─── Section data (no IP/visitor tracking) ───────────────────────────────────

const SECTIONS = [
  {
    id: "information-we-collect",
    title: "Information We Collect",
    lead: "Only what you choose to share.",
    content: [
      "We collect personal information that you voluntarily provide when contacting us, submitting an inquiry, requesting product information, applying for a job, or communicating with us via email, phone, or our website forms.",
      "This may include your name, company name, designation, email address, phone number, and mailing address. We do not collect any information passively from your device or browser session.",
    ],
  },
  {
    id: "how-we-use",
    title: "How We Use Your Information",
    lead: "Purposeful. Transparent. Never sold.",
    items: [
      "Responding to your inquiries and support requests",
      "Sharing product and service information relevant to your query",
      "Processing employment applications",
      "Communicating for business and record-keeping purposes",
      "Meeting our legal and regulatory obligations",
    ],
  },
  {
    id: "information-security",
    title: "Information Security",
    lead: "Your data is handled with care.",
    content: [
      "Vardaan Electronics Industries Pvt. Ltd. applies appropriate technical and organizational safeguards to protect your information from unauthorized access, misuse, modification, or disclosure.",
      "While we take every reasonable precaution, no method of electronic transmission or storage is entirely infallible.",
    ],
  },
  {
    id: "sharing-of-information",
    title: "Sharing of Information",
    lead: "We don't trade your data.",
    content: [
      "We do not sell, rent, trade, or distribute your personal information to any third party. Information is shared only when required by law or with trusted service providers who support our operations — and always under strict confidentiality obligations.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies",
    lead: "Basic functionality only.",
    content: [
      "Our website may use cookies and similar technologies to maintain site performance and improve your experience. You can manage or disable cookies at any time through your browser settings.",
    ],
  },
  {
    id: "third-party-websites",
    title: "Third-Party Websites",
    lead: "Beyond our door, beyond our responsibility.",
    content: [
      "Our site may include links to external websites. We are not responsible for the privacy practices, content, or security of those sites. We recommend reviewing their privacy policies before sharing any personal information.",
    ],
  },
  {
    id: "data-retention",
    title: "Data Retention",
    lead: "Kept only as long as necessary.",
    content: [
      "Personal information is retained only for as long as required to fulfill the business, legal, regulatory, or operational purpose for which it was collected.",
    ],
  },
  {
    id: "policy-updates",
    title: "Policy Updates",
    lead: "We'll keep you informed.",
    content: [
      "Vardaan Electronics Industries Pvt. Ltd. reserves the right to update this Privacy Policy at any time. Any changes will be reflected on this page and take effect immediately upon publication.",
    ],
  },
];

// ─── Active section tracker ───────────────────────────────────────────────────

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
  }, []);
  return active;
}

// ─── Reveal on scroll ─────────────────────────────────────────────────────────

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); o.disconnect(); } },
      { threshold: 0.08 }
    );
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return { ref, visible };
}

// ─── Section row ──────────────────────────────────────────────────────────────

function SectionRow({ section, index }: { section: typeof SECTIONS[0]; index: number }) {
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
      {/* Left: number + title + lead */}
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

      {/* Right: content */}
      <div className="py-10 px-8 md:px-12 bg-white flex flex-col justify-center">
        {section.items ? (
          <ul className="space-y-3">
            {section.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-[15px] leading-relaxed"
                style={{ color: "#4a5568", fontFamily: "'DM Sans', sans-serif" }}
              >
                <span
                  className="mt-2 w-1 h-1 rounded-full flex-shrink-0"
                  style={{ background: "#00b0b9" }}
                />
                {item}
              </li>
            ))}
          </ul>
        ) : (
          <div className="space-y-4">
            {section.content?.map((para, i) => (
              <p
                key={i}
                className="text-[15px] leading-[1.85]"
                style={{ color: "#4a5568", fontFamily: "'DM Sans', sans-serif" }}
              >
                {para}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────

export default function PrivacyPolicy() {
  const ids = SECTIONS.map((s) => s.id);
  const active = useActiveSection(ids);

  return (
    <main className="w-full bg-white min-h-screen" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative h-[220px] md:h-[300px] lg:h-[340px] overflow-hidden w-full">
        <Image
          src="/images/privacy-banner.jpg"
          alt="Privacy Policy"
          fill
          priority
          className="object-cover"
        />
        {/* Dark wash + teal tint */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(120deg, rgba(15,32,70,0.92) 0%, rgba(0,140,150,0.6) 100%)",
          }}
        />
        {/* Grid dots */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Large watermark number */}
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
          §
        </div>

        <div className="relative z-10 h-full flex flex-col justify-end px-6 sm:px-10 md:px-16 lg:px-20 pb-10 md:pb-14">
          <p
            className="text-[11px] font-bold tracking-[0.25em] uppercase mb-3"
            style={{ color: "#00b0b9" }}
          >
            Legal · Vardaan Electronics Industries Pvt. Ltd.
          </p>
          <h1
            className="text-white text-4xl sm:text-5xl md:text-6xl leading-[1.1]"
            style={{ fontFamily: "'Fraunces', Georgia, serif", fontWeight: 600 }}
          >
            Privacy
            <br />
            <em style={{ fontStyle: "italic", fontWeight: 300 }}>Policy</em>
          </h1>
          <p className="text-white/40 text-xs mt-4 tracking-wide">
            Effective June 2025
          </p>
        </div>
      </section>

      {/* ── PAGE WRAPPER: full width ───────────────────────────────────────── */}
      <div className="w-full flex flex-col lg:flex-row items-start">

        {/* ── STICKY SIDEBAR ──────────────────────────────────────────────── */}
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

          {/* Progress line */}
          <div className="relative">
            <div
              className="absolute left-[7px] top-0 bottom-0 w-px"
              style={{ background: "#e2e8f0" }}
            />
            <nav className="space-y-1 relative">
              {SECTIONS.map((s) => {
                const isActive = active === s.id;
                return (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="flex items-center gap-3 py-1.5 text-[12.5px] transition-all duration-200 group"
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

          {/* Bottom badge */}
          <div className="mt-auto">
            <div
              className="rounded-xl p-4 text-[11px] leading-relaxed"
              style={{ background: "linear-gradient(135deg, #e8f4ff, #d9f5f6)", color: "#1a3a6b" }}
            >
              <p className="font-semibold mb-1">Your data is safe with us.</p>
              <p style={{ color: "#4a7c9e" }}>
                We collect only what you voluntarily share — nothing more.
              </p>
            </div>
          </div>
        </aside>

        {/* ── MAIN CONTENT ────────────────────────────────────────────────── */}
        <div className="flex-1 min-w-0">

          {/* Intro banner — full width strip */}
          <div
            className="w-full px-6 sm:px-10 md:px-16 py-10 md:py-14 border-b border-slate-100"
            style={{ background: "linear-gradient(90deg, #f0fafb, #f8faff)" }}
          >
            <p
              className="text-base md:text-lg leading-[1.9] text-slate-600"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              At{" "}
              <strong className="text-[#1a3a6b] font-semibold">
                Vardaan Electronics Industries Pvt. Ltd.
              </strong>
              , we are committed to protecting the privacy and security of our
              website visitors, customers, business partners, and job applicants.
              This Privacy Policy explains how we collect, use, store, and protect
              information that you share with us — and what we never collect without your knowledge.
            </p>
          </div>

          {/* Section rows */}
          <div className="w-full">
            {SECTIONS.map((section, i) => (
              <SectionRow key={section.id} section={section} index={i} />
            ))}
          </div>

          {/* Footer strip */}
          <div
            className="w-full px-6 sm:px-10 md:px-16 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-slate-100"
            style={{ background: "#f8fafc" }}
          >
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} Vardaan Electronics Industries Pvt. Ltd. · All rights reserved.
            </p>
            <p className="text-xs" style={{ color: "#00b0b9" }}>
              Last reviewed: June 2025
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}