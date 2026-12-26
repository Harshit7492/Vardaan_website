"use client";

import Image from "next/image";
import Link from "next/link";

const SITEMAP_CATEGORIES = [
  {
    title: "Company",
    icon: "🏢",
    links: [
      { name: "About Us", href: "/about", description: "Our story, mission, and values" },
      { name: "Leadership", href: "/leadership", description: "Meet our executive team" },
      { name: "Careers", href: "/careers", description: "Join our growing team" },
      { name: "Contact Us", href: "/contact", description: "Get in touch with us" },
      { name: "Investor Relations", href: "/investors", description: "Financial information and reports" },
    ],
  },
  {
    title: "Products",
    icon: "⚡",
    links: [
      { name: "All Products", href: "/products", description: "Browse our complete catalog" },
      { name: "Semiconductors", href: "/products/semiconductors", description: "ICs, transistors, and diodes" },
      { name: "Passive Components", href: "/products/passive", description: "Resistors, capacitors, inductors" },
      { name: "Connectors", href: "/products/connectors", description: "Board-to-board, wire-to-board" },
      { name: "Sensors", href: "/products/sensors", description: "Temperature, pressure, motion sensors" },
    ],
  },
  {
    title: "Solutions",
    icon: "🔧",
    links: [
      { name: "Industrial Automation", href: "/solutions/industrial", description: "Factory and process automation" },
      { name: "Consumer Electronics", href: "/solutions/consumer", description: "Components for consumer devices" },
      { name: "Automotive", href: "/solutions/automotive", description: "Automotive-grade components" },
      { name: "Medical Devices", href: "/solutions/medical", description: "Healthcare technology solutions" },
      { name: "Renewable Energy", href: "/solutions/renewable", description: "Solar and energy storage" },
    ],
  },
  {
    title: "Resources",
    icon: "📚",
    links: [
      { name: "Technical Library", href: "/resources/tech-library", description: "Datasheets and technical docs" },
      { name: "Blog", href: "/blog", description: "Industry insights and updates" },
      { name: "Case Studies", href: "/resources/case-studies", description: "Success stories" },
      { name: "FAQs", href: "/faq", description: "Frequently asked questions" },
      { name: "Support Center", href: "/support", description: "Get technical support" },
    ],
  },
  {
    title: "Legal",
    icon: "⚖️",
    links: [
      { name: "Terms & Conditions", href: "/terms", description: "Terms of use" },
      { name: "Privacy Policy", href: "/privacy", description: "How we handle your data" },
      { name: "Cookie Policy", href: "/cookie-policy", description: "Cookie usage information" },
      { name: "Disclaimer", href: "/disclaimer", description: "Legal disclaimers" },
      { name: "GDPR Compliance", href: "/gdpr", description: "EU data protection" },
    ],
  },
  {
    title: "Quick Links",
    icon: "🔗",
    links: [
      { name: "Request a Quote", href: "/quote", description: "Get pricing for bulk orders" },
      { name: "Sample Request", href: "/samples", description: "Request product samples" },
      { name: "Order Status", href: "/order-status", description: "Track your orders" },
      { name: "Distributor Portal", href: "/distributors", description: "For authorized distributors" },
      { name: "Newsletter", href: "/newsletter", description: "Subscribe to updates" },
    ],
  },
];

const STATIC_PAGES = [
  "/",
  "/about",
  "/products",
  "/solutions",
  "/resources",
  "/blog",
  "/contact",
  "/faq",
  "/careers",
  "/investors",
  "/quote",
  "/samples",
  "/order-status",
  "/distributors",
  "/newsletter",
  "/support",
  "/terms",
  "/privacy",
  "/cookie-policy",
  "/disclaimer",
  "/gdpr",
  "/sitemap",
];

function CategoryCard({ category, index }: { category: typeof SITEMAP_CATEGORIES[0]; index: number }) {
  return (
    <div
      className="bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      style={{
        opacity: 1,
        transform: "none",
        transition: `all 0.4s ease ${index * 50}ms`,
      }}
    >
      <div
        className="px-6 py-5 border-b border-slate-100"
        style={{
          background: "linear-gradient(135deg, #f8faff 0%, #f0fafb 100%)",
        }}
      >
        <div className="flex items-center gap-3">
          <span className="text-3xl">{category.icon}</span>
          <h3
            className="text-xl font-semibold"
            style={{
              fontFamily: "'Fraunces', Georgia, serif",
              color: "#1a3a6b",
            }}
          >
            {category.title}
          </h3>
        </div>
      </div>
      <div className="p-6">
        <ul className="space-y-4">
          {category.links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group block transition-all duration-200"
              >
                <span
                  className="font-medium text-[15px] transition-colors group-hover:text-[#00b0b9]"
                  style={{ color: "#2d3a5e" }}
                >
                  {link.name}
                </span>
                <p
                  className="text-[12px] mt-1 transition-colors group-hover:text-slate-500"
                  style={{ color: "#94a3b8" }}
                >
                  {link.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Sitemap() {
  return (
    <main className="w-full bg-white min-h-screen" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Hero Section */}
      <section className="relative h-[220px] md:h-[280px] lg:h-[320px] overflow-hidden w-full">
        <Image
          src="/images/sitemap-banner.jpg"
          alt="Sitemap"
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
          🗺️
        </div>

        <div className="relative z-10 h-full flex flex-col justify-end px-6 sm:px-10 md:px-16 lg:px-20 pb-10 md:pb-14">
          <p
            className="text-[11px] font-bold tracking-[0.25em] uppercase mb-3"
            style={{ color: "#00b0b9" }}
          >
            Navigation · Vardaan Electronics Industries Pvt. Ltd.
          </p>
          <h1
            className="text-white text-4xl sm:text-5xl md:text-6xl leading-[1.1]"
            style={{ fontFamily: "'Fraunces', Georgia, serif", fontWeight: 600 }}
          >
            Site
            <br />
            <em style={{ fontStyle: "italic", fontWeight: 300 }}>Map</em>
          </h1>
          <p className="text-white/40 text-xs mt-4 tracking-wide">
            Complete website navigation structure
          </p>
        </div>
      </section>

      {/* Introduction */}
      <div
        className="w-full px-6 sm:px-10 md:px-16 py-12 border-b border-slate-100"
        style={{ background: "linear-gradient(90deg, #f0fafb, #f8faff)" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <p
            className="text-base md:text-lg leading-[1.8] text-slate-600"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Welcome to the sitemap of{" "}
            <strong className="text-[#1a3a6b] font-semibold">
              Vardaan Electronics Industries Pvt. Ltd.
            </strong>{" "}
            Use this page to quickly navigate to any section of our website. All major pages and resources are organized by category for your convenience.
          </p>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="w-full px-6 sm:px-10 md:px-16 lg:px-20 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SITEMAP_CATEGORIES.map((category, i) => (
            <CategoryCard key={category.title} category={category} index={i} />
          ))}
        </div>
      </div>

      {/* XML Sitemap Notice */}
      <div
        className="w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-16 lg:px-20 pb-16"
      >
        <div
          className="rounded-2xl p-8 text-center"
          style={{
            background: "linear-gradient(135deg, #f8faff, #f0fafb)",
            border: "1px solid rgba(0,176,185,0.1)",
          }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4" style={{ background: "rgba(0,176,185,0.1)" }}>
            <span className="text-[#00b0b9] text-sm">🤖</span>
            <span className="text-xs font-mono" style={{ color: "#1a3a6b" }}>XML Sitemap</span>
          </div>
          <h3
            className="text-xl font-semibold mb-3"
            style={{ fontFamily: "'Fraunces', Georgia, serif", color: "#1a3a6b" }}
          >
            For Search Engines
          </h3>
          <p className="text-slate-500 text-sm mb-4 max-w-md mx-auto">
            An XML version of this sitemap is available for search engines and crawlers.
          </p>
          <Link
            href="/sitemap.xml"
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:gap-3"
            style={{ color: "#00b0b9" }}
          >
            View XML Sitemap
            <span>→</span>
          </Link>
        </div>
      </div>

      {/* All Pages List (Compact) */}
      <div
        className="w-full px-6 sm:px-10 md:px-16 py-12 border-t border-slate-100"
        style={{ background: "#f8fafc" }}
      >
        <div className="max-w-6xl mx-auto">
          <h4
            className="text-sm font-semibold mb-6 text-center tracking-wide"
            style={{ color: "#94a3b8", letterSpacing: "0.1em" }}
          >
            COMPLETE PAGE INDEX
          </h4>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {STATIC_PAGES.map((page) => (
              <Link
                key={page}
                href={page}
                className="text-[13px] transition-colors hover:text-[#00b0b9]"
                style={{ color: "#4a5568" }}
              >
                {page === "/" ? "Home" : page.slice(1).replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase())}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        className="w-full px-6 sm:px-10 md:px-16 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-slate-100"
        style={{ background: "#ffffff" }}
      >
        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} Vardaan Electronics Industries Pvt. Ltd. · All rights reserved.
        </p>
        <div className="flex gap-6">
          <Link href="/terms" className="text-xs text-slate-400 hover:text-[#00b0b9] transition-colors">
            Terms
          </Link>
          <Link href="/privacy" className="text-xs text-slate-400 hover:text-[#00b0b9] transition-colors">
            Privacy
          </Link>
          <Link href="/cookie-policy" className="text-xs text-slate-400 hover:text-[#00b0b9] transition-colors">
            Cookies
          </Link>
        </div>
      </div>
    </main>
  );
}