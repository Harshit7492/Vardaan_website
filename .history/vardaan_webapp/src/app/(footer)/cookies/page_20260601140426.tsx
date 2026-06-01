"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

const COOKIE_SECTIONS = [
  {
    id: "what-are-cookies",
    title: "What Are Cookies",
    lead: "Small data, big functionality.",
    content: [
      "Cookies are small text files that websites place on your device (computer, smartphone, or tablet) when you visit them. They are widely used to make websites work more efficiently, enhance user experience, and provide valuable information to site owners.",
      "Cookies do not harm your device and cannot access your personal files or other data stored on your device. They simply help us understand how you interact with our website and enable certain features.",
    ],
  },
  {
    id: "how-we-use-cookies",
    title: "How We Use Cookies",
    lead: "To serve you better.",
    content: [
      "Vardaan Electronics Industries Pvt. Ltd. uses cookies for several important purposes:",
    ],
    items: [
      "Essential cookies that keep the website functioning properly",
      "Performance cookies that help us understand how visitors use our site",
      "Functional cookies that remember your preferences and settings",
      "Analytics cookies that help us improve our content and services",
    ],
  },
  {
    id: "types-of-cookies",
    title: "Types of Cookies We Use",
    lead: "Know what we store.",
    items: [
      "Session cookies: Temporary cookies that expire when you close your browser",
      "Persistent cookies: Remain on your device until they expire or you delete them",
      "First-party cookies: Set directly by our website",
      "Third-party cookies: Set by our trusted partners (e.g., analytics providers)",
    ],
  },
  {
    id: "managing-cookies",
    title: "Managing Your Cookie Preferences",
    lead: "You're in control.",
    content: [
      "Most web browsers allow you to control cookies through their settings. You can choose to:",
    ],
    items: [
      "Accept all cookies automatically",
      "Be notified before a cookie is set",
      "Block all cookies completely",
      "Delete existing cookies from your device",
    ],
    footnote: "Please note that blocking certain types of cookies may impact your experience on our website and may prevent access to some features.",
  },
  {
    id: "third-party-cookies",
    title: "Third-Party Cookies",
    lead: "Partners with purpose.",
    content: [
      "We may allow trusted third-party service providers to place cookies on your device for analytics, performance monitoring, and advertising purposes. These third parties include:",
    ],
    items: [
      "Google Analytics – to understand visitor traffic and behavior",
      "Social media platforms – to enable sharing functionality",
      "Payment processors – for secure transaction verification",
    ],
  },
  {
    id: "consent-and-control",
    title: "Your Consent",
    lead: "Choice matters.",
    content: [
      "When you first visit our website, you will see a cookie banner that allows you to accept or manage your cookie preferences. By continuing to use our website after being informed about our use of cookies, you consent to our cookie practices as described in this policy.",
      "You can withdraw your consent at any time by adjusting your browser settings or by clearing cookies from your device.",
    ],
  },
  {
    id: "updates-to-policy",
    title: "Updates to This Policy",
    lead: "Staying transparent.",
    content: [
      "We may update this Cookie Policy from time to time to reflect changes in technology, legal requirements, or our business practices. Any changes will be posted on this page with an updated effective date.",
      "We encourage you to review this policy periodically to stay informed about how we use cookies and similar technologies.",
    ],
  },
  {
    id: "contact-us",
    title: "Contact Us",
    lead: "Questions? Reach out.",
    content: [
      "If you have any questions about our use of cookies or this Cookie Policy, please contact us at:",
    ],
    contactInfo: {
      email: "privacy@vardaan-electronics.com",
      phone: "+91-120-1234567",
      address: "Vardaan Electronics Industries Pvt. Ltd., Noida, Uttar Pradesh, India",
    },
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
  }, []);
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

function SectionRow({ section, index }: { section: typeof COOKIE_SECTIONS[0]; index: number }) {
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
        {section.items && (
          <ul className="space-y-3 mb-4">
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
        {section.content?.map((para, i) => (
          <p
            key={i}
            className="text-[15px] leading-[1.85] mb-4"
            style={{ color: "#4a5568", fontFamily: "'DM Sans', sans-serif" }}
          >
            {para}
          </p>
        ))}
        {section.footnote && (
          <p
            className="text-[13px] italic mt-4 pt-3 border-t border-slate-100"
            style={{ color: "#94a3b8" }}
          >
            {section.footnote}
          </p>
        )}
        {section.contactInfo && (
          <div className="mt-4 space-y-1 text-[14px]" style={{ color: "#4a5568" }}>
            <p>📧 {section.contactInfo.email}</p>
            <p>📞 {section.contactInfo.phone}</p>
            <p>📍 {section.contactInfo.address}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CookiePolicy() {
  const ids = COOKIE_SECTIONS.map((s) => s.id);
  const active = useActiveSection(ids);

  return (
    <main className="w-full bg-white min-h-screen" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <section className="relative h-[220px] md:h-[300px] lg:h-[340px] overflow-hidden w-full">
        <Image
          src="/images/cookie-policy-banner.jpg"
          alt="Cookie Policy"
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
          🍪
        </div>

        <div className="relative z-10 h-full flex flex-col justify-end px-6 sm:px-10 md:px-16 lg:px-20 pb-10 md:pb-14">
          <p
            className="text-[11px] font-bold tracking-[0.25em] uppercase mb-3"
            style={{ color: "#00b0b9" }}
          >
            Privacy · Vardaan Electronics Industries Pvt. Ltd.
          </p>
          <h1
            className="text-white text-4xl sm:text-5xl md:text-6xl leading-[1.1]"
            style={{ fontFamily: "'Fraunces', Georgia, serif", fontWeight: 600 }}
          >
            Cookie
            <br />
            <em style={{ fontStyle: "italic", fontWeight: 300 }}>Policy</em>
          </h1>
          <p className="text-white/40 text-xs mt-4 tracking-wide">
            Last updated: June 2025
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
              {COOKIE_SECTIONS.map((s) => {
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
              This Cookie Policy explains how{" "}
              <strong className="text-[#1a3a6b] font-semibold">
                Vardaan Electronics Industries Pvt. Ltd.
              </strong>{" "}
              uses cookies and similar technologies on our website. By continuing to use our site, you consent to our use of cookies as described in this policy.
            </p>
          </div>

          <div className="w-full">
            {COOKIE_SECTIONS.map((section, i) => (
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
            <p className="text-xs" style={{ color: "#00b0b9" }}>
              Cookie Policy v2.0
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}