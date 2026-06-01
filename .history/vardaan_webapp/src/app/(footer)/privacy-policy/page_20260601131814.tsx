"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

// ─── Font import ─────────────────────────────────────────────────────────────
// Add to your layout or _document: 
// <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet" />

// ─── Data ────────────────────────────────────────────────────────────────────

const SECTIONS = [
  {
    id: "information-we-collect",
    title: "Information We Collect",
    icon: "📋",
    content: (
      <>
        <p>
          We may collect personal information that you voluntarily provide when
          contacting us, submitting an inquiry, requesting product information,
          applying for employment, downloading resources, or communicating with
          us through email, telephone, or website forms.
        </p>
        <p className="mt-4">
          This information may include your name, company name, designation,
          email address, phone number, address, and any additional information
          you choose to provide.
        </p>
      </>
    ),
  },
  {
    id: "technical-information",
    title: "Technical Information",
    icon: "🖥️",
    content: (
      <>
        <p>We may automatically collect certain technical information, including:</p>
        <ul className="mt-4 space-y-2">
          {[
            "IP Address",
            "Browser Type and Version",
            "Operating System",
            "Device Information",
            "Website Pages Visited",
            "Date and Time of Access",
            "Referring Website Information",
          ].map((item) => (
            <li key={item} className="flex items-center gap-3">
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: "#00b0b9" }}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How We Use Your Information",
    icon: "⚙️",
    content: (
      <>
        <p>Information collected may be used for:</p>
        <ul className="mt-4 space-y-2">
          {[
            "Responding to inquiries and support requests",
            "Providing product and service information",
            "Processing recruitment applications",
            "Improving website functionality",
            "Enhancing customer experience",
            "Business communication and record keeping",
            "Meeting legal and regulatory obligations",
          ].map((item) => (
            <li key={item} className="flex items-center gap-3">
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: "#00b0b9" }}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "information-security",
    title: "Information Security",
    icon: "🔒",
    content: (
      <>
        <p>
          Vardaan Electronics Industries Pvt. Ltd. employs appropriate technical
          and organizational measures to protect personal information against
          unauthorized access, misuse, modification, disclosure, or destruction.
        </p>
        <p className="mt-4">
          While we strive to protect your information, no electronic transmission
          or storage method can be guaranteed to be completely secure.
        </p>
      </>
    ),
  },
  {
    id: "sharing-of-information",
    title: "Sharing of Information",
    icon: "🤝",
    content: (
      <p>
        We do not sell, rent, trade, or distribute personal information to third
        parties. Information may be shared only when required by law, government
        authorities, or trusted service providers supporting our business
        operations under appropriate confidentiality obligations.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    icon: "🍪",
    content: (
      <p>
        Our website may use cookies and similar technologies to improve website
        performance, analyze traffic, and enhance the user experience. Users can
        manage cookie preferences through their browser settings.
      </p>
    ),
  },
  {
    id: "third-party-websites",
    title: "Third-Party Websites",
    icon: "🔗",
    content: (
      <p>
        Our website may contain links to external websites. We are not responsible
        for the privacy practices, content, or security of third-party websites.
        Users should review their privacy policies independently.
      </p>
    ),
  },
  {
    id: "data-retention",
    title: "Data Retention",
    icon: "🗄️",
    content: (
      <p>
        Personal information is retained only as long as necessary for business,
        legal, regulatory, and operational purposes.
      </p>
    ),
  },
  {
    id: "policy-updates",
    title: "Policy Updates",
    icon: "🔄",
    content: (
      <p>
        Vardaan Electronics Industries Pvt. Ltd. reserves the right to update this
        Privacy Policy at any time. Changes will be posted on this page and become
        effective immediately upon publication.
      </p>
    ),
  },
];

// ─── Hook: track active section ──────────────────────────────────────────────

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [ids]);

  return active;
}

// ─── Section Card ─────────────────────────────────────────────────────────────

function SectionCard({
  section,
  index,
}: {
  section: (typeof SECTIONS)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      id={section.id}
      ref={ref}
      className="scroll-mt-8 transition-all duration-700"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transitionDelay: `${index * 60}ms`,
      }}
    >
      <div
        className="group relative bg-white rounded-2xl p-7 md:p-9 border border-slate-100 hover:border-[#00b0b9]/30 transition-all duration-300 hover:shadow-lg"
        style={{ boxShadow: "0 2px 16px rgba(26,58,107,0.04)" }}
      >
        {/* Left accent bar */}
        <div
          className="absolute left-0 top-6 bottom-6 w-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: "linear-gradient(180deg, #00b0b9, #1a3a6b)" }}
        />

        {/* Header */}
        <div className="flex items-start gap-4 mb-5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #e8f8f9, #d0f0f2)" }}
          >
            {section.icon}
          </div>
          <div>
            <span
              className="text-xs font-semibold tracking-widest uppercase"
              style={{ color: "#00b0b9" }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <h2
              className="text-lg md:text-xl font-semibold mt-0.5"
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                color: "#1a3a6b",
              }}
            >
              {section.title}
            </h2>
          </div>
        </div>

        {/* Content */}
        <div
          className="text-slate-500 leading-relaxed text-[15px]"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {section.content}
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function PrivacyPolicy() {
  const sectionIds = SECTIONS.map((s) => s.id);
  const active = useActiveSection(sectionIds);

  return (
    <main
      className="w-full bg-[#f5f7fa] min-h-screen"
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative h-[200px] md:h-[280px] overflow-hidden">
        <Image
          src="/images/privacy-banner.jpg"
          alt="Privacy Policy"
          fill
          priority
          className="object-cover scale-105"
        />
        {/* Layered overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(26,58,107,0.88) 0%, rgba(0,176,185,0.55) 100%)",
          }}
        />

        {/* Geometric accent */}
        <div
          className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10"
          style={{
            background:
              "repeating-linear-gradient(-45deg, transparent, transparent 12px, rgba(255,255,255,0.5) 12px, rgba(255,255,255,0.5) 13px)",
          }}
        />

        <div className="relative z-10 flex flex-col justify-center h-full px-6 sm:px-8 md:px-16 lg:px-24">
          <div
            className="text-xs font-semibold tracking-widest uppercase mb-3 opacity-80"
            style={{ color: "#00b0b9", fontFamily: "'Outfit', sans-serif" }}
          >
            Legal
          </div>
          <h1
            className="text-white text-3xl sm:text-4xl md:text-5xl leading-tight"
            style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
          >
            Privacy Policy
          </h1>
          <p className="text-white/60 text-sm mt-2">
            Last updated: June 2025 &nbsp;·&nbsp; Vardaan Electronics Industries Pvt. Ltd.
          </p>
        </div>
      </section>

      {/* ── BODY ─────────────────────────────────────────────────────── */}
      <section className="py-12 md:py-20">
        <div className="mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 max-w-7xl">

          {/* Intro card */}
          <div
            className="mb-10 rounded-2xl p-7 md:p-10 border-l-4"
            style={{
              background: "linear-gradient(135deg, #e8f4ff, #e0f8f9)",
              borderColor: "#00b0b9",
            }}
          >
            <p className="text-[#1a3a6b] text-[15px] leading-relaxed">
              At{" "}
              <strong className="font-semibold">
                Vardaan Electronics Industries Pvt. Ltd.
              </strong>
              , we are committed to protecting the privacy and security of our
              website visitors, customers, business partners, and job applicants.
              This Privacy Policy explains how we collect, use, store, and protect
              information provided through our website and related communication
              channels.
            </p>
          </div>

          <div className="flex gap-8 lg:gap-12 items-start">

            {/* ── STICKY SIDEBAR ─────────────────────────────────────── */}
            <aside className="hidden lg:block w-60 xl:w-64 flex-shrink-0 sticky top-24">
              <div
                className="rounded-2xl p-5 border border-slate-100"
                style={{
                  background: "rgba(255,255,255,0.8)",
                  backdropFilter: "blur(12px)",
                  boxShadow: "0 4px 24px rgba(26,58,107,0.06)",
                }}
              >
                <p
                  className="text-[10px] font-bold tracking-widest uppercase mb-4"
                  style={{ color: "#00b0b9" }}
                >
                  On This Page
                </p>
                <nav className="space-y-0.5">
                  {SECTIONS.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="flex items-center gap-2.5 py-2 px-3 rounded-lg text-[13px] transition-all duration-200 group"
                      style={{
                        color: active === s.id ? "#1a3a6b" : "#94a3b8",
                        background:
                          active === s.id
                            ? "linear-gradient(90deg, #e8f8f9, #f0fafb)"
                            : "transparent",
                        fontWeight: active === s.id ? 600 : 400,
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-all duration-200"
                        style={{
                          background:
                            active === s.id ? "#00b0b9" : "transparent",
                          border:
                            active === s.id
                              ? "none"
                              : "1.5px solid #cbd5e1",
                        }}
                      />
                      {s.title}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* ── CONTENT SECTIONS ──────────────────────────────────── */}
            <div className="flex-1 space-y-5 min-w-0">
              {SECTIONS.map((section, i) => (
                <SectionCard key={section.id} section={section} index={i} />
              ))}

              {/* ── CONTACT CARD ──────────────────────────────────── */}
              <div
                id="contact-us"
                className="rounded-2xl overflow-hidden"
                style={{ boxShadow: "0 8px 40px rgba(26,58,107,0.12)" }}
              >
                {/* Header strip */}
                <div
                  className="px-8 py-5"
                  style={{
                    background:
                      "linear-gradient(135deg, #1a3a6b 0%, #0f2a4e 100%)",
                  }}
                >
                  <span className="text-xs font-semibold tracking-widest uppercase text-[#00b0b9]">
                    09 &nbsp;/&nbsp; Contact
                  </span>
                  <h2
                    className="text-xl md:text-2xl text-white mt-1"
                    style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
                  >
                    Contact Us
                  </h2>
                </div>

                {/* Details */}
                <div
                  className="bg-white px-8 py-7 grid sm:grid-cols-2 gap-6"
                >
                  <div>
                    <p className="text-xs font-semibold tracking-widest uppercase text-slate-400 mb-2">
                      Address
                    </p>
                    <p className="text-[#1a3a6b] font-semibold text-sm">
                      Vardaan Electronics Industries Pvt. Ltd.
                    </p>
                    <p className="text-slate-500 text-sm mt-1 leading-relaxed">
                      A-184, A Block, Sector 63,
                      <br />
                      Noida, Uttar Pradesh – 201301, India
                    </p>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-semibold tracking-widest uppercase text-slate-400 mb-2">
                        Get In Touch
                      </p>
                      <a
                        href="mailto:info@vardaanindustries.in"
                        className="flex items-center gap-2 text-sm text-slate-600 hover:text-[#00b0b9] transition-colors"
                      >
                        <span
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-xs flex-shrink-0"
                          style={{ background: "#e8f8f9", color: "#00b0b9" }}
                        >
                          ✉
                        </span>
                        info@vardaanindustries.in
                      </a>
                    </div>
                    <a
                      href="tel:+919971598932"
                      className="flex items-center gap-2 text-sm text-slate-600 hover:text-[#00b0b9] transition-colors"
                    >
                      <span
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-xs flex-shrink-0"
                        style={{ background: "#e8f8f9", color: "#00b0b9" }}
                      >
                        📞
                      </span>
                      +91-9971598932
                    </a>
                    <a
                      href="https://www.vardaanindustries.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-slate-600 hover:text-[#00b0b9] transition-colors"
                    >
                      <span
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-xs flex-shrink-0"
                        style={{ background: "#e8f8f9", color: "#00b0b9" }}
                      >
                        🌐
                      </span>
                      www.vardaanindustries.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}