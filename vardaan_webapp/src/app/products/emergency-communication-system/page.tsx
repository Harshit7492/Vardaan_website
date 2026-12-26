"use client";

import React, { useEffect, useState } from "react";

import { Monitor, Server, LayoutGrid, ListTree, Eye, Settings, ShieldCheck, Radio, Zap, Clock, Users, ArrowRight, Mic, Bell, ShieldAlert, PhoneCall, AlarmClock, Handshake, TrainFront, VenetianMask, Lock, Volume2, Battery, Wifi, Database } from "lucide-react";

const EMERGENCY_PRODUCTS = [
  {
    id: 1,
    name: "Master Emergency Talk Back Unit (Driver)",
    image: "/resources/ipis/emmergency.jpeg",
    desc: "Primary communication unit installed in locomotive cabs providing direct emergency talk-back, audible alarms, and visual notification systems for train operators.",
    type: "Driver Communication Hub",
    features: ["Push-to-talk emergency channel", "High-decibel alarm speaker", "Visual alert indicators", "Hands-free operation mode", "Emergency brake integration"],
  },
  {
    id: 2,
    name: "Master Emergency Talk Back Unit (Guard)",
    image: "/resources/ipis/emmergency.jpeg",
    desc: "Guard compartment unit enabling two-way emergency communication, passenger alert management, and coordinated emergency response with driver.",
    type: "Guard Communication Hub",
    features: ["Dual-channel communication", "Train-wide announcement capability", "Emergency response logging", "Battery backup (8+ hours)", "Weather-resistant build"],
  },
  {
    id: 3,
    name: "Women Safety Emergency Talk Back Unit",
    image: "/resources/ipis/emmergencybutton.jpeg",
    desc: "Dedicated emergency response unit placed in women's coach compartments with discreet activation, direct control room connectivity, and rapid response triggers.",
    type: "Women Safety System",
    features: ["Discreet panic button", "Two-way voice communication", "Silent alarm option", "Real-time location tracking", "Priority emergency routing"],
  },
 
 
];

const EMERGENCY_FEATURES = [
  {
    title: "Instant Emergency Notification",
    description: "One-touch activation triggers immediate alerts to driver, guard, and control room with automatic priority escalation.",
    icon: <Bell className="w-5 h-5 text-[#e63946]" />
  },
  {
    title: "Two-Way Voice Communication",
    description: "Full-duplex emergency talk-back with noise cancellation ensures clear communication in noisy train environments.",
    icon: <Mic className="w-5 h-5 text-[#e63946]" />
  },
  {
    title: "Women Safety Priority Protocol",
    description: "Dedicated units with silent alarm mode and direct routing to women's safety response teams for rapid intervention.",
    icon: <ShieldAlert className="w-5 h-5 text-[#e63946]" />
  },
  {
    title: "Redundant Power & Network",
    description: "Dual power sources and mesh network architecture ensure 100% uptime during emergencies and power failures.",
    icon: <Battery className="w-5 h-5 text-[#e63946]" />
  },
];

const SAFETY_SPECS = [
  {
    title: "Driver Master Unit",
    icon: <TrainFront className="w-4 h-4 text-[#e63946]" />,
    specs: [
      "Emergency priority override",
      "100dB+ alarm siren",
      "Tactile & voice alerts",
      "Integration with train braking",
      "Vibration-resistant mounting",
      "Glove-friendly controls",
    ],
  },
  {
    title: "Guard Master Unit",
    icon: <Handshake className="w-4 h-4 text-[#e63946]" />,
    specs: [
      "Coach-wise alert mapping",
      "Emergency announcement system",
      "Dual-network connectivity",
    ],
  },
  {
    title: "Women Safety Unit",
    icon: <VenetianMask className="w-4 h-4 text-[#e63946]" />,
    specs: [
      "Discreet activation button",
      "Silent alert mode available",
      "GPS/GNSS location tagging",
      "Direct control room routing",
      "Anti-vandalism design",
      "Privacy-focused operation",
    ],
  },
];

export default function EmergencyCommunicationSystem() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#1a1e24] font-sans antialiased overflow-x-hidden selection:bg-neutral-200">
      
      {/* ─── Premium Hero Section with Emergency Theme ─── */}
      <section className="relative bg-white pt-24 sm:pt-32 pb-16 sm:pb-24 overflow-hidden border-b border-[#e5e0d3]">
        <div 
          className="absolute inset-0 opacity-[0.035] pointer-events-none" 
          style={{ 
            backgroundImage: "linear-gradient(#1a1e24 1px, transparent 1px), linear-gradient(90deg, #1a1e24 1px, transparent 1px)", 
            backgroundSize: "40px 40px" 
          }} 
        />
        <div className="3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
            
            {/* Left Frame Content Area */}
            <div className={`lg:col-span-7 space-y-6 text-left transition-all cubic-bezier(0.16, 1, 0.3, 1) duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <div className="flex justify-start">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#faf9f6] border border-[#e5e0d3] rounded-md text-[10px] font-bold tracking-widest uppercase text-gray-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e63946]" />
                  Vardaan Electronics Industries Pvt. Ltd. • Emergency Communication
                </span>
              </div>
              
              <h1 className="text-3xl sm:text-5xl lg:text-6xl 2xl:text-7xl font-black tracking-tight leading-[1.1] text-[#1a1e24]">
                Emergency Talk Back{" "}
                <span className="text-[#e63946] block lg:inline">System</span>
              </h1>
              
              <p className="text-gray-500 text-sm sm:text-base lg:text-lg font-medium leading-relaxed max-w-2xl">
                Mission-critical emergency communication infrastructure connecting drivers, guards, passengers, and control rooms with instant, reliable two-way talk-back capability — featuring dedicated women safety units.
              </p>
            </div>

            {/* Right Frame Structural Matrices */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {[
                { label: "Emergency Response", val: "< 3 Seconds", icon: <AlarmClock className="w-5 h-5 text-[#e63946]" /> },
                { label: "System Redundancy", val: "Dual Path Failover", icon: <ShieldCheck className="w-5 h-5 text-[#e63946]" /> },
                { label: "Women Safety Units", val: "Dedicated Coaches", icon: <ShieldAlert className="w-5 h-5 text-[#e63946]" /> },
                { label: "Communication", val: "Full-Duplex", icon: <PhoneCall className="w-5 h-5 text-[#e63946]" /> }
              ].map((metric, i) => (
                <div key={i} className="bg-[#faf9f6] border border-[#e5e0d3] rounded-2xl p-5 hover:border-[#e63946]/40 hover:bg-[#ffe8ea]/30 transition-all duration-300 shadow-sm text-left">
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

      {/* ─── System Narrative Section ─── */}
      <section className="bg-white py-16 sm:py-24 border-b border-[#e5e0d3]">
        <div className="3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-4 pt-4 border-t-2 border-[#e63946]">
              <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400 block mb-2">System Overview</span>
              <h2 className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">
                Mission-Critical Emergency Infrastructure
              </h2>
            </div>
            <div className="lg:col-span-8 pt-2 lg:pt-4 lg:border-t lg:border-[#e5e0d3]">
              <p className="text-gray-500 text-sm sm:text-base 2xl:text-lg font-medium leading-relaxed">
                Vardaan Electronics Industries Pvt. Ltd.'s Emergency Talk Back System provides a comprehensive, fail-safe communication network across trains and stations. With dedicated Master Units for drivers and guards plus specialized Women Safety Emergency Talk Back Units, the system ensures every emergency call reaches the right responder instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Core Emergency Features ─── */}
      <section className="py-16 sm:py-24 bg-[#faf9f6] border-b border-[#e5e0d3]">
        <div className="3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
          
          <div className="mb-12 pt-4 border-t-2 border-[#e63946] max-w-xs sm:max-w-sm">
            <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400 block mb-1.5">Emergency Capabilities</span>
            <h2 className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">Critical Response Features</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EMERGENCY_FEATURES.map((feature, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#e5e0d3] p-6 sm:p-8 rounded-2xl shadow-sm hover:border-[#e63946]/30 transition-all duration-300 flex flex-col justify-between"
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

      {/* ─── Product Portfolio with Master Units & Women Safety Focus ─── */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#e5e0d3]">
        <div className="max-w-7xl 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
          
          <div className="mb-16 sm:mb-24 pt-4 border-t-2 border-[#1a1e24] max-w-xs sm:max-w-sm">
            <span className="text-[10px] font-bold tracking-widest uppercase text-[#e63946] block mb-1.5">Product Catalog</span>
            <h2 className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">Complete Emergency Ecosystem</h2>
          </div>
          <div className="space-y-20 sm:space-y-28 lg:space-y-36 2xl:space-y-44">
            {EMERGENCY_PRODUCTS.map((prod, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={prod.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 xl:gap-20 items-center"
                >
                  {/* Image Mounting Bracket */}
                  <div className={`lg:col-span-6 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                    <div className="bg-[#faf9f6] border border-[#e5e0d3] sm:p-6 flex items-center justify-center shadow-sm relative group overflow-hidden rounded-2xl">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="object-contain max-h-[420px] opacity-90 transition-transform cubic-bezier(0.16, 1, 0.3, 1) duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <span className="absolute bottom-4 left-4 bg-white text-[#e63946] text-[9px] sm:text-[10px] font-bold tracking-wider uppercase border border-[#e5e0d3] px-2.5 py-1 rounded-md shadow-sm">
                        {prod.type}
                      </span>
                    </div>
                  </div>
                  {/* Contextual Description Module */}
                  <div className={`lg:col-span-6 space-y-6 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="space-y-2">
                      <div className="w-8 h-0.5 bg-[#e63946]" />
                      <h3 className="text-xl sm:text-2xl lg:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">
                        {prod.name}
                      </h3>
                    </div>
                    
                    <p className="text-gray-500 text-sm sm:text-base font-medium leading-relaxed max-w-xl">
                      {prod.desc}
                    </p>
                    {/* Operational Vectors Matrix */}
                    <div className="pt-5 border-t border-[#f4f1ea] max-w-xl">
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-3">Key Features</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {prod.features.map((feat, idx) => (
                          <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-gray-500">
                            <span className="w-1.5 h-1.5 bg-[#e63946] rounded-full flex-shrink-0" />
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

      {/* ─── Technical Specifications for Master & Women Safety Units ─── */}
      <section className="py-16 sm:py-24 bg-[#faf9f6] border-b border-[#e5e0d3]">
        <div className="3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
          
          <div className="mb-12 pt-4 border-t-2 border-[#e63946] max-w-xs sm:max-w-md">
            <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400 block mb-1.5">Engineering Specifications</span>
            <h2 className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">Unit-Specific Technical Data</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SAFETY_SPECS.map((category, idx) => (
              <div key={idx} className="bg-white border border-[#e5e0d3] rounded-2xl p-6 sm:p-8 shadow-sm hover:border-[#e63946]/40 transition-all duration-300">
                <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-[#f4f1ea]">
                  {category.icon}
                  <h3 className="font-black text-[#1a1e24] text-base sm:text-lg tracking-tight">{category.title}</h3>
                </div>
                <ul className="space-y-3">
                  {category.specs.map((spec, specIdx) => (
                    <li key={specIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-500 font-medium leading-tight">
                      <span className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-1.5 flex-shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Women Safety Unit Deep Dive ─── */}
      <section className="py-16 bg-white border-b border-[#e5e0d3]">
        <div className="3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#fff5f5] to-white border border-[#e5e0d3] rounded-3xl p-8 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#e63946]/10 rounded-full mb-4">
                  <ShieldAlert className="w-4 h-4 text-[#e63946]" />
                  <span className="text-[10px] font-bold uppercase text-[#e63946] tracking-wider">Women Safety Priority</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-[#1a1e24] mb-4 tracking-tight">Dedicated Women Safety Emergency Talk Back Unit</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Specially designed for women's coach compartments, this unit features discreet activation, silent alert mode for sensitive situations, 
                  and direct routing to women's safety response teams. The unit maintains passenger privacy while ensuring immediate emergency response when activated.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {["Discreet Panic Button", "Silent Alarm Mode", "GPS Location Tagging", "Priority Response Queue", "Anti-Vandal Casing", "Voice Confirmation"].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Lock className="w-3 h-3 text-[#e63946]" />
                      <span className="text-xs font-medium text-gray-600">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-[#faf9f6] border border-[#e5e0d3] rounded-2xl p-6 text-center">
                <div className="text-5xl font-black text-[#e63946] mb-2">24/7</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider">Emergency Response Readiness</div>
                <div className="w-full bg-[#e5e0d3] h-1 my-4 rounded-full overflow-hidden">
                  <div className="bg-[#e63946] h-full w-full"></div>
                </div>
                <p className="text-xs text-gray-500">Direct control room connectivity with <strong className="text-[#e63946]">&lt;3 second</strong> response target</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Compliance & Certification ─── */}
      <section className="py-16 bg-[#1a1e24] text-[#faf9f6]">
        <div className="3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 pt-4 border-t border-white/10">
              <span className="text-[9px] font-bold tracking-widest uppercase text-[#e63946] block mb-1.5">Quality Directives</span>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#faf9f6]">
                Certified Railway Safety Systems
              </h2>
            </div>
            
            <div className="lg:col-span-7">
              <div className="flex flex-wrap gap-2 lg:justify-start">
                {["RDSO Approved", "ISO 9001:2015", "Railway Safety Certified", "Make in India", "EN 50155 Compliant", "IP65 Rated", "Women Safety Priority"].map((cert, idx) => (
                  <span 
                    key={idx} 
                    className="px-3.5 py-2 border border-white/10 bg-white/[0.02] text-gray-300 text-[10px] sm:text-xs tracking-wide rounded-md font-bold uppercase transition-colors duration-200 hover:border-[#e63946]/40 hover:bg-white/[0.04]"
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