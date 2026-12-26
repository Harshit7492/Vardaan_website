"use client";

import React, { useEffect, useState } from "react";
import { Wifi, Server, Cpu, Film, HardDrive, ShieldCheck, Users, BarChart3, Radio, RefreshCw } from "lucide-react";

const PRODUCTS = [
  {
    name: "Wi-Fi Access Point (Interior)",
    image: "/resources/IOB/IOB1.png",
    desc: "High-throughput on-board Wi-Fi transmitter optimized for highly reflective, metallic rolling stock interiors. Engineered to maintain seamless concurrent passenger connections to localized intranet assets without dead zones.",
    features: ["802.11ac standard", "Metallic shell penetration", "Multiple SSID support", "Secure encryption"],
    type: "Connectivity Hardware"
  },
  {
    name: "IOB Infotainment Content Server",
    image: "/resources/IOB/IOB2.png",
    desc: "Centralized content architecture server hosting multi-terabyte solid-state storage arrays. Safely stores high-definition media libraries, offline route databases, and interactive travel maps optimized to endure violent rolling track shocks.",
    features: ["Multi-terabyte storage", "SSD shock protection", "Real-time updates", "Content management system"],
    type: "Content Server"
  },
];

const FEATURES = [
  {
    title: "Seamless Connectivity",
    description: "High-density onboard access points optimized for signal retention across harsh metallic cabins.",
    icon: <Wifi className="w-5 h-5 text-[#0da89e]" />
  },
  {
    title: "Rich Content Library",
    description: "Local media matrices serving hours of films, music, audiobooks, and localized travel tools.",
    icon: <Film className="w-5 h-5 text-[#0da89e]" />
  },
  {
    title: "Real-Time Telemetry",
    description: "Instant dynamic syncing for live train vectors, next-station intervals, and urgent schedule alerts.",
    icon: <RefreshCw className="w-5 h-5 text-[#0da89e]" />
  },
  {
    title: "Rugged Intranet Core",
    description: "Anti-shock physical storage blocks designed to withstand continuous structural railway vibration.",
    icon: <HardDrive className="w-5 h-5 text-[#0da89e]" />
  },
];

const BENEFITS = [
  {
    title: "For Passenger Experience",
    items: ["Zero-buffer offline media streaming", "Interactive digital journey tracking", "Localized city & terminal guidebooks", "Dynamic multi-language adaptation"]
  },
  {
    title: "For Operator Intelligence",
    items: ["Anonymized passenger behavioral metrics", "Aggregated content engagement trends", "Centralized remote asset scheduling", "Low-overhead solid state maintenance"]
  }
];

export default function IobPage() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#1a1e24] font-sans antialiased overflow-x-hidden selection:bg-neutral-200">
      
      {/* ─── Premium Cream Minimalist Hero Section ─── */}
      <section className="relative bg-white pt-24 sm:pt-32 pb-16 sm:pb-24 overflow-hidden border-b border-[#e5e0d3]">
        {/* Subtle Geometric Matrix Wire */}
        <div 
          className="absolute inset-0 opacity-[0.035] pointer-events-none" 
          style={{ 
            backgroundImage: "linear-gradient(#1a1e24 1px, transparent 1px), linear-gradient(90deg, #1a1e24 1px, transparent 1px)", 
            backgroundSize: "40px 40px" 
          }} 
        />

        <div className=" 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
            
            {/* Left Column Framework: Headlines */}
            <div className={`lg:col-span-7 space-y-6 text-left transition-all cubic-bezier(0.16, 1, 0.3, 1) duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <div className="flex justify-start">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#faf9f6] border border-[#e5e0d3] rounded-md text-[10px] font-bold tracking-widest uppercase text-gray-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0da89e]" />
                  Vardaan Electronics Industries Pvt. Ltd. • Infotainment Infrastructure
                </span>
              </div>
              
              <h1 className="text-3xl sm:text-5xl lg:text-6xl 2xl:text-7xl font-black tracking-tight leading-[1.1] text-[#1a1e24]">
                Information On Board{" "}
                <span className="text-[#0da89e] block lg:inline">(IOB) Ecosystems</span>
              </h1>
              
              <p className="text-gray-500 text-sm sm:text-base lg:text-lg font-medium leading-relaxed max-w-2xl">
                Transform standard passenger cabins into deeply engaging digital environments. Deliver high-definition media matrices and real-time offline route synchronization without external network strain.
              </p>
            </div>

            {/* Right Column Framework: Performance Metric Matrix */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {[
                { label: "Hardware Core", val: "802.11ac", icon: <Wifi className="w-5 h-5 text-[#0da89e]" /> },
                { label: "Shock Protection", val: "Anti-Shock", icon: <Cpu className="w-5 h-5 text-[#0da89e]" /> },
                { label: "Concurrent Pools", val: "200+ Users", icon: <Users className="w-5 h-5 text-[#0da89e]" /> },
                { label: "Data Integrity", val: "SSD Array", icon: <Server className="w-5 h-5 text-[#0da89e]" /> }
              ].map((metric, i) => (
                <div key={i} className="bg-[#faf9f6] border border-[#e5e0d3] rounded-2xl p-5 hover:border-[#0da89e]/40 hover:bg-[#edfcfd]/30 transition-all duration-300 shadow-sm text-left">
                  <div className="bg-white w-10 h-10 rounded-xl flex items-center justify-center border border-[#e8e4d9] mb-4">
                    {metric.icon}
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-[#1a1e24] tracking-tight">{metric.val}</div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">{metric.label}</div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ─── Architectural Overview Section ─── */}
      <section className="bg-white py-16 sm:py-24 border-b border-[#e5e0d3]">
        <div className=" 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-4 pt-4 border-t-2 border-[#0da89e]">
              <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400 block mb-2">Platform Integration</span>
              <h2 className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">
                Modern Wireless Infrastructure
              </h2>
            </div>
            <div className="lg:col-span-8 pt-2 lg:pt-4 lg:border-t lg:border-[#e5e0d3]">
              <p className="text-gray-500 text-sm sm:text-base 2xl:text-lg font-medium leading-relaxed">
                Vardaan Electronics Industries Pvt. Ltd.'s IOB systems bridge lineside data architectures directly to commuter smart devices. Utilizing decentralized, local high-capacity solid-state storage elements, passengers enjoy rich high-fidelity entertainment streams without continuous reliance on cellular transit arrays.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Engineering Value Grid ─── */}
      <section className="py-16 sm:py-24 bg-[#faf9f6] border-b border-[#e5e0d3]">
        <div className=" 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
          
          <div className="mb-12 pt-4 border-t-2 border-[#0da89e] max-w-xs sm:max-w-sm">
            <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400 block mb-1.5">Technical Capabilities</span>
            <h2 className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">Intelligent Features</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feature, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#e5e0d3] p-6 sm:p-8 rounded-2xl shadow-sm hover:border-[#0da89e]/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-[#faf9f6] border border-[#e8e4d9] rounded-xl flex items-center justify-center mb-5">
                    {feature.icon}
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-[#1a1e24] mb-2 tracking-tight">{feature.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-400 font-medium leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ─── Left-Right Premium Alternating Product Portfolio ─── */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#e5e0d3]">
        <div className=" 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
          
          <div className="mb-16 sm:mb-24 pt-4 border-t-2 border-[#1a1e24] max-w-xs sm:max-w-sm">
            <span className="text-[10px] font-bold tracking-widest uppercase text-[#0da89e] block mb-1.5">Product Portfolio</span>
            <h2 className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">Hardware Blueprint</h2>
          </div>

          <div className="space-y-20 sm:space-y-28 lg:space-y-36 2xl:space-y-44">
            {PRODUCTS.map((prod, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={prod.name}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 xl:gap-20 items-center"
                >
                  {/* Image Mounting Bracket Container */}
                  <div className={`lg:col-span-6 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                    <div className="bg-[#faf9f6] border border-[#e5e0d3] p-6 sm:p-12 rounded-2xl aspect-video lg:aspect-[4/3] flex items-center justify-center shadow-sm relative group overflow-hidden">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="max-w-[75%] max-h-[85%] object-contain opacity-90 transition-transform cubic-bezier(0.16, 1, 0.3, 1) duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <span className="absolute bottom-4 left-4 bg-white text-[#0da89e] text-[9px] sm:text-[10px] font-bold tracking-wider uppercase border border-[#e5e0d3] px-2.5 py-1 rounded-md shadow-sm">
                        {prod.type}
                      </span>
                    </div>
                  </div>

                  {/* Text Description Block */}
                  <div className={`lg:col-span-6 space-y-6 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="space-y-2">
                      <div className="w-8 h-0.5 bg-[#0da89e]" />
                      <h3 className="text-xl sm:text-2xl lg:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">
                        {prod.name}
                      </h3>
                    </div>
                    
                    <p className="text-gray-500 text-sm sm:text-base font-medium leading-relaxed max-w-xl">
                      {prod.desc}
                    </p>

                    {/* Specification Badges List */}
                    <div className="pt-5 border-t border-[#f4f1ea] max-w-xl">
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-3">System Key Configurations</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {prod.features.map((feat, idx) => (
                          <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-gray-500">
                            <span className="w-1.5 h-1.5 bg-[#0da89e] rounded-full flex-shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ─── Strategic Value Propositions ─── */}
      <section className="py-16 sm:py-24 bg-[#faf9f6] border-b border-[#e5e0d3]">
        <div className=" 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
          
          <div className="mb-12 pt-4 border-t-2 border-[#0da89e] max-w-xs sm:max-w-sm">
            <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400 block mb-1.5">Value Vectors</span>
            <h2 className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">Operational Advantages</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {BENEFITS.map((benefit, idx) => (
              <div key={idx} className="bg-white border border-[#e5e0d3] rounded-2xl p-6 sm:p-10 shadow-sm">
                <h3 className="text-lg sm:text-xl font-black text-[#1a1e24] mb-6 flex items-center gap-2.5">
                  <span className="w-1.5 h-6 bg-[#0da89e] rounded-full" />
                  {benefit.title}
                </h3>
                <ul className="space-y-4">
                  {benefit.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-3 text-xs sm:text-sm 2xl:text-base text-gray-500 font-medium leading-relaxed">
                      <ShieldCheck className="w-4 h-4 sm:w-5 winter-icon h-5 text-[#0da89e] flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ─── Industrial Engineering Specifications Grid ─── */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#e5e0d3]">
        <div className=" 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
          
          <div className="mb-12 pt-4 border-t-2 border-[#1a1e24] max-w-xs sm:max-w-md">
            <span className="text-[10px] font-bold tracking-widest uppercase text-[#0da89e] block mb-1.5">Engineering Metrics</span>
            <h2 className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">Compliance & Capacity Scales</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Hardware Durability",
                icon: <Radio className="w-4 h-4 text-[#0da89e]" />,
                specs: ["Solid-State Anti-Shock Memory Architecture", "-25°C to +70°C Operating Thermal Matrix", "IP54 Environmental Index Access Points", "Structural Train-Vibration Defiance"],
              },
              {
                title: "Network Capabilities",
                icon: <Wifi className="w-4 h-4 text-[#0da89e]" />,
                specs: ["802.11ac Wave 2 Wireless Transmissions", "Synchronized Dual-Band 2.4/5 GHz Links", "Up to 200 Dense Concurrent Active Pools", "Encrypted IPSec VPN Safe Telemetry Data"],
              },
              {
                title: "Asset Management",
                icon: <BarChart3 className="w-4 h-4 text-[#0da89e]" />,
                specs: ["Unified Centralized CMS Infrastructure", "Automated Content Incremental Syncing", "Granular Consumption Analytics Engine", "Remote Line Diagnostic Testing Protocols"],
              },
            ].map((category, idx) => (
              <div key={idx} className="bg-[#faf9f6] border border-[#e5e0d3] rounded-2xl p-6 sm:p-8 shadow-sm hover:border-[#0da89e]/40 transition-all duration-300">
                <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-[#e8e4d9]">
                  {category.icon}
                  <h3 className="font-black text-[#1a1e24] text-base sm:text-lg tracking-tight">{category.title}</h3>
                </div>
                <ul className="space-y-3">
                  {category.specs.map((spec, specIdx) => (
                    <li key={specIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-500 font-medium leading-tight">
                      <span className="w-1.5 h-1.5 bg-[#0da89e] rounded-full mt-1.5 flex-shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ─── Compliance Quality Strip ─── */}
      <section className="py-16 bg-[#1a1e24] text-[#faf9f6]">
        <div className=" 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 pt-4 border-t border-white/10">
              <span className="text-[9px] font-bold tracking-widest uppercase text-[#0da89e] block mb-1.5">Quality Directives</span>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#faf9f6]">
                Certified Rolling Stock Deployment
              </h2>
            </div>
            
            <div className="lg:col-span-7">
              <div className="flex flex-wrap gap-2 lg:justify-start">
                {["ISO 9001:2015", "RDSO Approved", "IRIS Certified", "Make in India", "Railway Board Compliant"].map((cert, idx) => (
                  <span 
                    key={idx} 
                    className="px-3.5 py-2 border border-white/10 bg-white/[0.02] text-gray-300 text-[10px] sm:text-xs tracking-wide rounded-md font-bold uppercase transition-colors duration-200 hover:border-[#0da89e]/40 hover:bg-white/[0.04]"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}