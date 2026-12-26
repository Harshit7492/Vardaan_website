"use client";

// Add to layout.tsx or _document.tsx:
// <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,600;0,9..144,700;1,9..144,300&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

// ─── Section data ─────────────────────────────────────────────────────────────

const SECTIONS = [
  {
    id: "acceptance-of-terms",
    title: "Acceptance of Terms",
    lead: "By visiting, you agree.",
    content: [
      "By accessing or using the website of Vardaan Electronics Industries Pvt. Ltd., you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please discontinue use of this website immediately.",
      "These Terms apply to all visitors, customers, partners, and any other party who accesses or uses our website or related services.",
    ],
  },
  {
    id: "use-of-website",
    title: "Use of Website",
    lead: "Lawful, respectful, and in good faith.",
    items: [
      "You agree to use this website only for lawful purposes and in a manner that does not infringe the rights of others",
      "You must not use the site to transmit any harmful, offensive, or unlawful content",
      "Unauthorized use of this website may give rise to a claim for damages and may be a criminal offence",
      "We reserve the right to restrict access to certain areas of the website at our discretion",
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    lead: "Our work. Our rights.",
    content: [
      "All content on this website — including text, graphics, logos, images, product designs, and software — is the intellectual property of Vardaan Electronics Industries Pvt. Ltd. and is protected under applicable copyright and trademark laws.",
      "No content may be reproduced, distributed, modified, or used for commercial purposes without prior written permission from Vardaan Electronics Industries Pvt. Ltd.",
    ],
  },
  {
    id: "product-information",
    title: "Product Information",
    lead: "Accurate, but subject to change.",
    content: [
      "We strive to ensure that all product descriptions, specifications, and information on this website are accurate and up to date. However, we reserve the right to modify or discontinue products without prior notice.",
      "Product images are for illustrative purposes only. Actual product appearance, features, or specifications may differ. Please contact us directly for confirmed product details before making procurement decisions.",
    ],
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    lead: "We act in good faith — always.",
    content: [
      "Vardaan Electronics Industries Pvt. Ltd. shall not be liable for any direct, indirect, incidental, or consequential damages arising from the use or inability to use this website or its content.",
      "We do not warrant that the website will be uninterrupted, error-free, or free from viruses or other harmful components. Use of this site is at your own risk.",
    ],
  },
  {
    id: "third-party-links",
    title: "Third-Party Links",
    lead: "We link out. We don't vouch.",
    content: [
      "This website may contain links to third-party websites for your convenience and reference. Vardaan Electronics Industries Pvt. Ltd. has no control over the content, privacy practices, or availability of those external sites.",
      "The inclusion of any link does not imply endorsement or recommendation. We encourage users to review the terms and privacy policies of any third-party site they visit.",
    ],
  },
  {
    id: "governing-law",
    title: "Governing Law",
    lead: "Jurisdiction: India.",
    content: [
      "These Terms and Conditions are governed by and construed in accordance with the laws of India. Any disputes arising from or related to the use of this website shall be subject to the exclusive jurisdiction of the courts in Noida, Uttar Pradesh, India.",
    ],
  },
  {
    id: "changes-to-terms",
    title: "Changes to Terms",
    lead: "We'll update. You'll know.",
    content: [
      "Vardaan Electronics Industries Pvt. Ltd. reserves the right to revise these Terms and Conditions at any time without prior notice. Updated terms will be posted on this page and will take effect immediately upon publication.",
      "We encourage you to review this page periodically to stay informed of any changes.",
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
                  className="mt-[9px] w-1 h-1 rounded-full flex-shrink-0"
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

export default function TermsAndConditions() {
  const ids = SECTIONS.map((s) => s.id);
  const active = useActiveSection(ids);

  return (
    <main className="w-full bg-white min-h-screen" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative h-[220px] md:h-[300px] lg:h-[340px] overflow-hidden w-full">
        <Image
          src="/images/terms-banner.jpg"
          alt="Terms and Conditions"
          fill
          priority
          className="object-cover"
        />
        {/* Dark overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(120deg, rgba(15,32,70,0.92) 0%, rgba(0,100,120,0.65) 100%)",
          }}
        />
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Watermark glyph */}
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
          ¶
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
            Terms &amp;
            <br />
            <em style={{ fontStyle: "italic", fontWeight: 300 }}>Conditions</em>
          </h1>
          <p className="text-white/40 text-xs mt-4 tracking-wide">
            Effective June 2025
          </p>
        </div>
      </section>

      {/* ── PAGE WRAPPER ──────────────────────────────────────────────────── */}
      <div className="w-full flex flex-col lg:flex-row items-start">

        {/* ── STICKY SIDEBAR ────────────────────────────────────────────── */}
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
              {SECTIONS.map((s) => {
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

          {/* Bottom note */}
          <div className="mt-auto">
            <div
              className="rounded-xl p-4 text-[11px] leading-relaxed"
              style={{ background: "linear-gradient(135deg, #e8f4ff, #d9f5f6)", color: "#1a3a6b" }}
            >
              <p className="font-semibold mb-1">Questions about these terms?</p>
              <p style={{ color: "#4a7c9e" }}>
                Contact us directly and we'll be happy to clarify.
              </p>
            </div>
          </div>
        </aside>

        {/* ── MAIN CONTENT ──────────────────────────────────────────────── */}
        <div className="flex-1 min-w-0">

          {/* Intro strip */}
          <div
            className="w-full px-6 sm:px-10 md:px-16 py-10 md:py-14 border-b border-slate-100"
            style={{ background: "linear-gradient(90deg, #f0fafb, #f8faff)" }}
          >
            <p
              className="text-base md:text-lg leading-[1.9] text-slate-600"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Please read these Terms and Conditions carefully before using the website of{" "}
              <strong className="text-[#1a3a6b] font-semibold">
                Vardaan Electronics Industries Pvt. Ltd.
              </strong>{" "}
              By accessing any part of this site, you confirm that you have read, understood, and agreed to be bound by these terms. These terms are subject to change, and continued use of the site constitutes acceptance of any revisions.
            </p>
          </div>

          {/* Sections */}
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