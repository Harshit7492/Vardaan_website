"use client";

import TrainMarquee from "@/src/components/products/TrainMarquee";
import { useState, useEffect, useRef, useCallback } from "react";

// ─── Types ────────────────────────────────────────────────────────────────

interface Hotspot {
  id: string;
  x: number;    // % from left of blueprint container
  y: number;    // % from top of blueprint container
  label: string;
  title: string;
  subtitle: string;
  items: string[];
  products: string[];
  tipSide: "left" | "right"; // which side the tooltip opens
}

// ─── Data ─────────────────────────────────────────────────────────────────

const HOTSPOTS: Hotspot[] = [
  {
    id: "driver-cab",
    x: 87, y: 37,
    label: "Driver Cab",
    title: "Driver Cab Integration",
    subtitle: "Command & Control Node",
    items: [
      "PA Control Panel (zone-wise control)",
      "Driver Advisory System Display",
      "IPIS Main Processing Unit",
      "Emergency PA Override Unit",
    ],
    products: ["PA Control Panel", "Driver Advisory Display", "Main Processing Unit"],
    tipSide: "left",
  },
  {
    id: "forward-coach",
    x: 69, y: 24,
    label: "Forward Coach",
    title: "Forward Passenger Coach",
    subtitle: "Passenger Information Node",
    items: [
      "Overhead LCD Displays (10-inch ceiling)",
      "In-Coach Wi-Fi 6 Router",
      "CCTV Dome Camera (120° wide)",
      "Zone Amplifier Module",
    ],
    products: ["Overhead LCD Display", "In-Coach Wi-Fi Router", "Compact Dome Camera"],
    tipSide: "left",
  },
  {
    id: "mid-coach",
    x: 50, y: 22,
    label: "Mid Coach",
    title: "Central Coach Systems",
    subtitle: "PIS & Surveillance Core",
    items: [
      "Passenger Display Unit – Interior",
      "Digital Route Map Display",
      "CCTV IP Camera Wide-Angle",
      "Multizone Speaker Panel",
    ],
    products: ["Passenger Display Unit", "Route Map Display", "CCTV IP Camera"],
    tipSide: "right",
  },
  {
    id: "rear-coach",
    x: 31, y: 24,
    label: "Rear Coach",
    title: "Rear Passenger Coach",
    subtitle: "Announcement & Monitoring",
    items: [
      "Onboard Server Unit (GPS + TIMS)",
      "Speaker Horn Unit (100dB)",
      "PTZ Surveillance Camera",
      "Passenger Information Controller",
    ],
    products: ["Onboard Server Unit", "Speaker Horn", "PTZ Camera"],
    tipSide: "right",
  },
  {
    id: "end-coach",
    x: 10, y: 36,
    label: "End of Train",
    title: "End-of-Train Systems",
    subtitle: "Exterior Display Node",
    items: [
      "End-of-Train Display Panel (IP65)",
      "Coach Number Display (3000cd/m²)",
      "NVR Recording Unit (32-channel)",
      "Emergency Talk-Back Unit",
    ],
    products: ["End-of-Train Display", "Coach Number Display", "NVR Unit"],
    tipSide: "right",
  },
];

const CUSTOMERS = [
  {
    id: "01",
    name: "Rail Coach Factory",
    shortName: "RCF",
    image: "/resources/Customers/Rail_coach_factory.png",
    location: "Kapurthala, Punjab",
    desc: "Premier coach manufacturing unit deploying Vardaan Electronics Industries Pvt. Ltd. PA & PIS systems across new-generation passenger coaches.",
    founded: "1986",
    specialty: "Passenger Coach Systems",
    tag: "PA · PIS",
  },
  {
    id: "02",
    name: "Integral Coach Factory",
    shortName: "ICF",
    image: "/resources/Customers/Integral_cach__factory.png",
    location: "Chennai, Tamil Nadu",
    desc: "A premier railway coach manufacturing facility associated with Vardaan's onboard passenger information and electronic system projects.",
    founded: "1955",
    specialty: "High-Speed Trainsets",
    tag: "IPIS · Infotainment",
  },
  {
    id: "03",
    name: "Indian Railways",
    shortName: "IR",
    image: "/resources/Customers/Indian_railways.png",
    location: "National Network",
    desc: "National carrier deploying Vardaan Electronics Industries Pvt. Ltd. CCTV, PA and PIS solutions across rolling stock and stations nationwide.",
    founded: "1853",
    specialty: "Nationwide Transit Network",
    tag: "CCTV · PA · PIS",
  },
  {
    id: "04",
    name: "Modern Coach Factory",
    shortName: "MCF",
    image: "/resources/Customers/Modern_Coach__factory.png",
    location: "Raebareli, Uttar Pradesh",
    desc: "State-of-the-art manufacturing facility incorporating Vardaan's full integrated electronics stack into modern rolling stock.",
    founded: "2008",
    specialty: "Modern Rolling Stock",
    tag: "Full Integration",
  },
];

const RAILWAY_ZONES = [
  "Northern Railway", "Western Railway", "Southern Railway", "Eastern Railway",
  "Central Railway", "North Western Railway", "South Central Railway",
  "Rail Coach Factory", "Integral Coach Factory", "Modern Coach Factory",
  "RDSO Approved", "ISO 9001:2015", "Vande Bharat Express", "Make in India",
];

const TRUST = [
  {
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />,
    title: "RDSO Approved",
    text: "All products cleared by Research Designs & Standards Organisation",
  },
  {
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />,
    title: "ISO 9001:2015",
    text: "Certified quality management system for all manufacturing processes",
  },
  {
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4" />,
    title: "Make in India",
    text: "100% indigenously designed and manufactured in India",
  },
  {
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />,
    title: "24 / 7 Support",
    text: "Dedicated nationwide technical support network for all deployments",
  },
];

// ─── Hotspot Dot ──────────────────────────────────────────────────────────

function HotspotDot({ spot, isActive, onEnter, onLeave, onTap }: {
  spot: Hotspot;
  isActive: boolean;
  onEnter: () => void;
  onLeave: () => void;
  onTap: () => void;
}) {
  return (
    <div
      className="absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onClick={onTap}
    >
      {/* Outer pulse ring */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          width: 36, height: 36, marginLeft: -8, marginTop: -8,
          border: "2px solid rgba(239,68,68,0.5)",
          borderRadius: "50%",
          animation: "hotspot-ring 2s ease-out infinite",
        }}
      />
      {/* Second ring */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          width: 28, height: 28, marginLeft: -4, marginTop: -4,
          border: "1.5px solid rgba(239,68,68,0.35)",
          borderRadius: "50%",
          animation: "hotspot-ring 2s ease-out 0.5s infinite",
        }}
      />
      {/* Core dot */}
      <div
        className="relative z-10 transition-all duration-200"
        style={{
          width: 20, height: 20,
          borderRadius: "50%",
          background: isActive
            ? "radial-gradient(circle, #fff 0%, #ef4444 40%, #b91c1c 100%)"
            : "radial-gradient(circle, #fca5a5 0%, #ef4444 45%, #b91c1c 100%)",
          boxShadow: isActive
            ? "0 0 0 3px rgba(239,68,68,0.3), 0 0 20px rgba(239,68,68,0.8), 0 0 40px rgba(239,68,68,0.4)"
            : "0 0 0 2px rgba(239,68,68,0.2), 0 0 12px rgba(239,68,68,0.6)",
          transform: isActive ? "scale(1.3)" : "scale(1)",
        }}
      />
      {/* Label tag — shown when active */}
      <div
        className="absolute whitespace-nowrap text-[10px] font-bold uppercase tracking-widest text-white transition-all duration-200 pointer-events-none"
        style={{
          top: -22, left: "50%", transform: "translateX(-50%)",
          background: "#ef4444",
          padding: "2px 8px",
          borderRadius: 4,
          opacity: isActive ? 1 : 0,
          boxShadow: "0 2px 8px rgba(239,68,68,0.5)",
        }}
      >
        {spot.label}
      </div>
    </div>
  );
}

// ─── Tooltip Card ─────────────────────────────────────────────────────────

function TooltipCard({ spot, onClose }: { spot: Hotspot; onClose: () => void }) {
  const isRight = spot.tipSide === "right";
  return (
    <div
      className="absolute z-30 w-[280px] sm:w-[300px]"
      style={{
        left: isRight ? `${spot.x + 2.5}%` : undefined,
        right: isRight ? undefined : `${100 - spot.x + 2.5}%`,
        top: `${Math.max(4, spot.y - 20)}%`,
        animation: "tooltip-in 0.22s cubic-bezier(0.34,1.56,0.64,1) both",
      }}
    >
      {/* Glassmorphism card */}
      <div
        className="relative overflow-hidden rounded-2xl border border-white/20"
        style={{
          background: "rgba(8, 18, 40, 0.88)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          boxShadow: "0 24px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(239,68,68,0.2), inset 0 1px 0 rgba(255,255,255,0.05)",
        }}
      >
        {/* Red top accent */}
        <div className="h-[2px]" style={{ background: "linear-gradient(to right, #ef4444, #f97316, #ef4444)" }} />

        {/* Header */}
        <div className="px-4 pt-4 pb-3 border-b border-white/10">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse flex-shrink-0" />
                <span className="text-red-400 text-[10px] font-bold tracking-[0.12em] uppercase">{spot.subtitle}</span>
              </div>
              <h4 className="text-white font-bold" style={{ fontSize: 14 }}>{spot.title}</h4>
            </div>
            <button
              onClick={onClose}
              className="text-white/30 hover:text-white/70 transition-colors flex-shrink-0 mt-0.5"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Systems list */}
        <div className="px-4 py-3">
          <p className="text-white/40 text-[10px] uppercase tracking-[0.1em] font-semibold mb-2">Integrated Systems</p>
          <ul className="space-y-1.5">
            {spot.items.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="w-1 h-1 rounded-full bg-red-500 flex-shrink-0 mt-1.5" />
                <span className="text-white/75 leading-relaxed" style={{ fontSize: 12 }}>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Product tags */}
        <div className="px-4 pb-4">
          <div className="flex flex-wrap gap-1.5">
            {spot.products.map((p) => (
              <span
                key={p}
                className="text-[10px] font-semibold px-2 py-0.5 rounded-md"
                style={{ background: "rgba(239,68,68,0.15)", color: "#fca5a5", border: "1px solid rgba(239,68,68,0.2)" }}
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Arrow pointing to dot */}
      <div
        className="absolute top-8 w-3 h-3"
        style={{
          [isRight ? "left" : "right"]: -5,
          background: "rgba(8,18,40,0.88)",
          clipPath: isRight
            ? "polygon(100% 0, 100% 100%, 0 50%)"
            : "polygon(0 0, 0 100%, 100% 50%)",
        }}
      />
    </div>
  );
}

// ─── Intersection Observer Hook ────────────────────────────────────────────

function useInView(threshold = 0.15): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ─── Main Component ────────────────────────────────────────────────────────

export default function CustomersSection() {
  const [activeSpot, setActiveSpot] = useState<string | null>(null);
  const [mobileActiveSpot, setMobileActiveSpot] = useState<string | null>(null);
  const [blueprintRef, blueprintInView] = useInView(0.2);
  const [customersRef, customersInView] = useInView(0.1);
  const [trustRef, trustInView] = useInView(0.1);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleEnter = useCallback((id: string) => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    setActiveSpot(id);
  }, []);

  const handleLeave = useCallback(() => {
    leaveTimer.current = setTimeout(() => setActiveSpot(null), 200);
  }, []);

  const handleTap = useCallback((id: string) => {
    setMobileActiveSpot((prev) => (prev === id ? null : id));
  }, []);

  // current tooltip spot (desktop hover or mobile tap)
  const displaySpot = HOTSPOTS.find((h) => h.id === (activeSpot ?? mobileActiveSpot));

  return (
    <div id="customers" className="bg-white overflow-x-hidden">

      <style>{`
        @keyframes hotspot-ring {
          0%   { transform: scale(0.8); opacity: 0.8; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes tooltip-in {
          from { opacity: 0; transform: scale(0.92) translateY(8px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes zones-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes blueprint-reveal {
          from { clip-path: inset(0 100% 0 0); }
          to   { clip-path: inset(0 0% 0 0); }
        }
        .blueprint-reveal {
          animation: blueprint-reveal 1.4s cubic-bezier(0.77, 0, 0.18, 1) both;
        }
      `}</style>

      {/* ── Hero Section ────────────────────────────────────────────────── */}
    <section className="relative bg-[#faf9f6] pt-24 pb-20 overflow-hidden px-4 sm:px-6 lg:px-8 antialiased border-b border-[#e5e0d3]">
      {/* Structural Engineering Blueprint Lines */}
      <div 
        className="absolute inset-0 opacity-[0.035] pointer-events-none" 
        style={{ 
          backgroundImage: "linear-gradient(#1a1e24 1px, transparent 1px), linear-gradient(90deg, #1a1e24 1px, transparent 1px)", 
          backgroundSize: "40px 40px" 
        }} 
      />

      {/* Subtle Structural Ambient Lighting Filter */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#00b0b9]/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative  mx-auto">
        <div className=" space-y-5 text-left">
          
          {/* Institutional Blueprint Tag */}
          <div className="flex justify-start">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#faf9f6] border border-[#e5e0d3] rounded-md text-[10px] font-bold tracking-widest uppercase text-gray-500">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00b0b9]" />
              Strategic Deployments
            </span>
          </div>

          {/* Clean Industrial Stark Header */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#1a1e24] tracking-tight leading-[1.1]">
            Our Valued{" "}
            <span className="text-[#00b0b9] relative inline-block">
              Partners
            </span>
          </h1>

          {/* Balanced B2B Narrative Copy */}
          <p className="text-sm sm:text-base md:text-lg text-gray-500 leading-relaxed font-medium max-w-2xl">
              Vardaan Electronics Industries Pvt. Ltd. collaborates directly with India’s elite railway manufacturing units and regional networks, engineering high-integrity communications infrastructure for critical transport systems.
          </p>

        </div>
      </div>
    </section>

      {/* ── Introduction Section ────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className=" mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#212261] mb-4">
              Building India's Railway Legacy
            </h2>
            <div className="w-20 h-1 bg-[#0da89e] mx-auto rounded-full"></div>
          </div>
          <p className="text-gray-600 text-lg leading-relaxed text-center  mx-auto">
            At <span className="font-semibold text-[#212261]">Vardaan Electronics Industries Pvt. Ltd.</span>, we take immense pride in our 
            enduring partnerships with the premier production units of Indian Railways. Our 
            advanced systems are actively deployed across hundreds of passenger trains, 
            suburban networks, and railway stations nationwide — ensuring clear communication, 
            enhanced safety, and seamless travel experiences for millions of passengers daily.
          </p>
        </div>
      </section>

      {/* ── Section Header (Blueprint) ───────────────────────────────────── */}
      <div className=" mx-auto px-6 sm:px-8 lg:px-16 pt-10 pb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#00b0b9]" />
              <span className="text-[#00b0b9] font-bold tracking-[0.14em] uppercase" style={{ fontSize: 11 }}>
                Our Customers
              </span>
            </div>
            <h2 className="text-[#0f2a4e] leading-tight tracking-tight" style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900 }}>
              Trusted by India's<br />
              <span className="text-[#00b0b9]">Premier Railway Network</span>
            </h2>
          </div>
          <p className="text-gray-400  leading-relaxed" style={{ fontSize: 13.5 }}>
            Hover the <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" style={{ boxShadow: "0 0 6px rgba(239,68,68,0.8)" }} />
              red hotspots
            </span> on the blueprint to explore our integrated systems deployed across rolling stock.
          </p>
        </div>
      </div>

      {/* ── Interactive Blueprint ─────────────────────────────────────────── */}
      <div
        ref={blueprintRef}
        className="relative mx-4 sm:mx-6 lg:mx-10 rounded-3xl overflow-hidden border border-[#1a3a6b]/10 shadow-[0_24px_80px_rgba(15,42,78,0.12)]"
        style={{ background: "#e8f0fa" }}
      >
        <div className={`relative ${blueprintInView ? "blueprint-reveal" : "opacity-0"}`}>
          <img
            src="/customer.jpg"
            alt="High-Speed Intercity Carriage Technical Blueprint — Vardaan Electronics Industries Pvt. Ltd. Systems Integration"
            className="w-full h-auto object-contain select-none"
            draggable={false}
          />

          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "linear-gradient(180deg, rgba(15,42,78,0.04) 0%, rgba(15,42,78,0.12) 100%)" }}
          />

          <div
            className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#1a3a6b]/15"
            style={{ background: "rgba(255,255,255,0.9)", backdropFilter: "blur(8px)" }}
          >
            <svg className="w-3.5 h-3.5 text-[#0f2a4e]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0H3" />
            </svg>
            <span className="text-[#0f2a4e] font-bold tracking-[0.08em] uppercase" style={{ fontSize: 10 }}>
              Systems Integration Map · Series 700X
            </span>
          </div>

          <div
            className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-lg"
            style={{ background: "rgba(15,42,78,0.88)", backdropFilter: "blur(8px)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#00b0b9] animate-pulse" />
            <span className="text-white font-bold" style={{ fontSize: 10 }}>
              {HOTSPOTS.length} Integration Nodes Active
            </span>
          </div>

          {blueprintInView && HOTSPOTS.map((spot) => (
            <HotspotDot
              key={spot.id}
              spot={spot}
              isActive={activeSpot === spot.id || mobileActiveSpot === spot.id}
              onEnter={() => handleEnter(spot.id)}
              onLeave={handleLeave}
              onTap={() => handleTap(spot.id)}
            />
          ))}

          {displaySpot && (
            <div
              onMouseEnter={() => { if (leaveTimer.current) clearTimeout(leaveTimer.current); }}
              onMouseLeave={handleLeave}
            >
              <TooltipCard spot={displaySpot} onClose={() => { setActiveSpot(null); setMobileActiveSpot(null); }} />
            </div>
          )}
        </div>

        <div
          className="px-6 py-3 flex items-center justify-between flex-wrap gap-3 border-t border-[#1a3a6b]/10"
          style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(8px)" }}
        >
          <div className="flex items-center gap-4 flex-wrap">
            {[
              { color: "#ef4444", label: "Integration Node" },
              { color: "#00b0b9", label: "PA System" },
              { color: "#3b82f6", label: "PIS Display" },
              { color: "#6366f1", label: "IPIS Platform" },
            ].map((leg) => (
              <div key={leg.label} className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: leg.color }} />
                <span className="text-gray-500 font-medium" style={{ fontSize: 11 }}>{leg.label}</span>
              </div>
            ))}
          </div>
          <span className="text-gray-300 text-[10px] font-mono tracking-wide">
            HIGH-SPEED INTERCITY CARRIAGE — 10445-B
          </span>
        </div>
      </div>

      {/* ── Mobile Tooltip Panel ─────────────────────────────────────────── */}
      {mobileActiveSpot && !activeSpot && (
        <div className="mx-4 sm:mx-6 mt-4 rounded-2xl overflow-hidden border border-[#0f2a4e]/10 shadow-lg md:hidden">
          {(() => {
            const spot = HOTSPOTS.find((h) => h.id === mobileActiveSpot)!;
            return (
              <div className="bg-[#0f2a4e] p-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-red-400 text-[10px] font-bold tracking-widest uppercase block mb-0.5">{spot.subtitle}</span>
                    <h4 className="text-white font-bold text-sm">{spot.title}</h4>
                  </div>
                  <button onClick={() => setMobileActiveSpot(null)} className="text-white/40 hover:text-white">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <ul className="space-y-1.5 mb-3">
                  {spot.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-red-500 flex-shrink-0 mt-1.5" />
                      <span className="text-white/70 text-[12px] leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5">
                  {spot.products.map((p) => (
                    <span key={p} className="text-[10px] font-semibold px-2 py-0.5 rounded-md" style={{ background: "rgba(239,68,68,0.2)", color: "#fca5a5" }}>{p}</span>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ── Customer Partners ────────────────────────────────────────────── */}
      <div
        ref={customersRef}
        className=" mx-auto px-6 sm:px-8 lg:px-16 py-20"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="h-px w-8 bg-[#00b0b9]" />
          <span className="text-[#00b0b9] font-bold tracking-[0.14em] uppercase" style={{ fontSize: 11 }}>Railway Infrastructure Projects</span>
        </div>
        <h3 className="text-[#0f2a4e] mb-10 tracking-tight" style={{ fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 900 }}>
          Our Valued Partners
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CUSTOMERS.map((c, i) => (
            <div
              key={c.id}
              className={`group relative bg-white border border-gray-100 rounded-2xl p-6 overflow-hidden hover:border-[#00b0b9]/30 hover:shadow-[0_16px_48px_rgba(15,42,78,0.08)] transition-all duration-400 hover:-translate-y-1 ${customersInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transition: "opacity 0.5s, transform 0.5s, border-color 0.3s, box-shadow 0.3s", transitionDelay: `${i * 80}ms` }}
            >
              <div className="absolute left-0 top-6 bottom-6 w-[3px] rounded-r-full bg-[#00b0b9] scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center" />

              <div className="flex items-start gap-5">
                <div className="w-16 h-16 rounded-xl border border-gray-100 bg-gray-50 flex items-center justify-center flex-shrink-0 group-hover:border-[#00b0b9]/20 group-hover:bg-[#edfcfd] transition-all duration-300">
                  <img
                    src={c.image}
                    alt={c.name}
                    className="w-12 h-12 object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      const fb = e.currentTarget.nextElementSibling as HTMLElement;
                      if (fb) fb.style.display = "flex";
                    }}
                  />
                  <div className="hidden w-full h-full items-center justify-center text-[#0f2a4e] font-bold text-sm">{c.shortName}</div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <div className="text-gray-400 text-[10px] font-bold tracking-wide uppercase mb-0.5">Est. {c.founded}</div>
                      <h4 className="text-[#0f2a4e] font-bold group-hover:text-[#00b0b9] transition-colors duration-200" style={{ fontSize: 16 }}>{c.name}</h4>
                    </div>
                    <span className="flex-shrink-0 text-[10.5px] font-bold px-2.5 py-1 rounded-lg bg-[#edfcfd] text-[#007a82] border border-[#b6eef1]">
                      {c.tag}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-gray-400 text-xs mb-3">
                    <svg className="w-3 h-3 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                    {c.location}
                  </div>

                  <p className="text-gray-500 leading-relaxed" style={{ fontSize: 13 }}>{c.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Railway Zones Marquee ────────────────────────────────────────── */}
      {/* <div className="relative overflow-hidden border-y border-gray-100 py-5 bg-[#f8fafc]">
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, #f8fafc, transparent)" }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(to left, #f8fafc, transparent)" }} />

        <div className="flex" style={{ animation: "zones-scroll 22s linear infinite", width: "max-content" }}>
          {[...RAILWAY_ZONES, ...RAILWAY_ZONES].map((zone, i) => (
            <div key={i} className="flex items-center gap-3 px-8 whitespace-nowrap">
              <span className="w-1 h-1 rounded-full bg-[#00b0b9]" />
              <span className="text-gray-400 font-semibold tracking-[0.08em]" style={{ fontSize: 12 }}>{zone}</span>
            </div>
          ))}
        </div>
      </div> */}
<TrainMarquee />
      {/* ── Trust / Why Vardaan ──────────────────────────────────────────── */}
      <div ref={trustRef} className=" mx-auto px-6 sm:px-8 lg:px-16 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className={`transition-all duration-700 ${trustInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#00b0b9]" />
              <span className="text-[#00b0b9] font-bold tracking-[0.14em] uppercase" style={{ fontSize: 11 }}>Why Vardaan Electronics Industries Pvt. Ltd.</span>
            </div>
            <h3 className="text-[#0f2a4e] leading-tight tracking-tight mb-5" style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 900 }}>
              Built for India's<br /><span className="text-[#00b0b9]">Railway Demands</span>
            </h3>
            <p className="text-gray-500 leading-relaxed mb-8" style={{ fontSize: 14.5 }}>
              Our products are engineered for the real-world conditions of Indian Railways — extreme temperatures, vibration, 24×7 operations, and multi-language requirements across diverse geographies.
            </p>

            {[
              "Compatible with LHB, ICF and new-generation coaches",
              "Multi-language passenger announcements (8 languages)",
              "Ruggedised for -40°C to +70°C operating range",
              "Deployed on Vande Bharat, Rajdhani & suburban networks",
              "RDSO approved — compliant with all IR technical standards",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 mb-3 last:mb-0">
                <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "linear-gradient(135deg, #00b0b9, #0097a7)" }}>
                  <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5l2.5 2.5L8 3" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-gray-600" style={{ fontSize: 14 }}>{item}</span>
              </div>
            ))}
          </div>

          <div className={`grid grid-cols-2 gap-4 transition-all duration-700 ${trustInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`} style={{ transitionDelay: "120ms" }}>
            {TRUST.map((item, i) => (
              <div
                key={item.title}
                className="bg-white border border-gray-100 rounded-2xl p-6 hover:border-[#00b0b9]/30 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,176,185,0.08)] transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#edfcfd] flex items-center justify-center mb-4 group-hover:bg-[#00b0b9] transition-colors duration-300">
                  <svg className="w-5 h-5 text-[#00b0b9] group-hover:text-white transition-colors duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                    {item.icon}
                  </svg>
                </div>
                <div className="text-[#0f2a4e] font-bold mb-1.5" style={{ fontSize: 14 }}>{item.title}</div>
                <div className="text-gray-400 leading-relaxed" style={{ fontSize: 12.5 }}>{item.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Impact Section (Left Content, Right Image) ─────────────────────── */}
      <section className="py-10 bg-white">
        <div className=" mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
            
            {/* Left Content */}
            <div className="text-center md:text-left">
              <span className="text-[#0da89e] font-semibold tracking-wide uppercase text-xs sm:text-sm">
                Our Impact
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#212261] mt-2 mb-4 sm:mb-6 leading-tight">
                Transforming Indian Railways
              </h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6 sm:mb-8">
                With decades of expertise in railway electronics, Vardaan Electronics Industries Pvt. Ltd. has been at
                the forefront of India's railway modernization journey. Our
                comprehensive range of products—from Passenger Information Systems to
                advanced CCTV surveillance—are engineered to meet the rigorous demands
                of Indian railway operations.
              </p>
              <div className="space-y-3 sm:space-y-4">
                {[
                  "100% indigenous manufacturing",
                  "ISO 9001:2015 certified facilities",
                  "RDSO approved products",
                  "24/7 technical support network",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-[#0da89e] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                      </svg>
                    </div>
                    <span className="text-sm sm:text-base text-gray-700 leading-relaxed">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="absolute -inset-2 sm:-inset-4 bg-gradient-to-r from-[#0da89e]/20 to-[#212261]/20 rounded-2xl blur-xl" />
              <div className="relative bg-gray-100 rounded-xl sm:rounded-2xl overflow-hidden">
                <div className="aspect-[16/10] sm:aspect-video w-full">
                  <img
                    src="/resources/Customers/customer.jpg"
                    alt="Technology Impact"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── CTA Strip with customer.jpg ──────────────────────────────────── */}
      {/* <div className="relative overflow-hidden mx-4  mb-10 rounded-2xl" >
        <img src="/resources/Customers/customer.jpg" alt="Indian Railways" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(10,20,48,0.92) 0%, rgba(10,20,48,0.75) 60%, rgba(0,176,185,0.3) 100%)" }} />
        
        <div className="absolute top-0 left-0 right-0 h-[3px] flex">
          <div className="flex-1" style={{ background: "#FF9933" }} />
          <div className="flex-1 bg-white opacity-60" />
          <div className="flex-1" style={{ background: "#138808" }} />
        </div>

        <div className="absolute inset-0 opacity-[0.06]" style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }} />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 px-10 md:px-16 py-14">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00b0b9] animate-pulse" />
              <span className="text-[#00b0b9] font-bold tracking-[0.14em] uppercase" style={{ fontSize: 10 }}>Partnership Enquiry</span>
            </div>
            <h3 className="text-white leading-tight tracking-tight mb-3" style={{ fontSize: "clamp(22px, 3.5vw, 38px)", fontWeight: 900 }}>
              Ready to integrate<br />Vardaan into your fleet?
            </h3>
            <p className="text-white/55 leading-relaxed" style={{ fontSize: 14.5 }}>
              Speak to our railway systems engineers — from specification to deployment.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 flex-shrink-0">
            <a href="/contact-us" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-[#0f2a4e] font-bold text-sm bg-white hover:bg-[#edfcfd] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] whitespace-nowrap">
              Get in Touch
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
           
          </div>
        </div>
      </div> */}

    </div>
  );
}