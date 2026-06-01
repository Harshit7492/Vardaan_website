"use client";

import React, { useEffect, useState, useRef } from "react";

const PRODUCTS = [
  {
    name: "Main Processing Unit",
    image: "/resources/pa/Main_Processing_unit.png",
    desc: "Centralized rack-mounted processing core that integrates and controls rolling stock audio announcements, signal routing, and interface lines.",
    features: ["Rack-mountable design", "Multi-zone audio routing", "Redundant power supply"],
    icon: "⚙️"
  },
  {
    name: "Emergency Push Button",
    image: "/resources/pa/Emergency_Push_Button.png",
    desc: "Robust, heavy-duty passenger-activated call buttons designed for rapid cabin alerts and high mechanical endurance.",
    features: ["IP65 rated", "Vibration resistant", "LED status indicator"],
    icon: "🔴"
  },
  {
    name: "Emergency Talk Back Unit",
    image: "/resources/pa/Emergency_talk_back_unit.png",
    desc: "Full-duplex intercom module ensuring clear passenger-to-driver communication during critical transit situations.",
    features: ["Full-duplex audio", "Noise cancellation", "Emergency battery backup"],
    icon: "🎤"
  },
  {
    name: "Driver Desk Emergency Response Unit",
    image: "/resources/pa/Driver_Desk.png",
    desc: "Ergonomic control dashboard module for drivers, enabling microphone broadcasts, zone calling, and swift emergency responses.",
    features: ["Zone selection", "Priority override", "Touch interface"],
    icon: "🎛️"
  },
  {
    name: "Speaker",
    image: "/resources/pa/Speaker.png",
    desc: "On-board cabin speaker delivering high-fidelity acoustic performance and optimized speech intelligibility for railway coaches.",
    features: ["High intelligibility", "Weather resistant", "Wide frequency response"],
    icon: "🔊"
  },
  {
    name: "Microphone (MIC)",
    image: "/resources/pa/Mic.png",
    desc: "Noise-cancelling paging microphone engineered specifically for driver cab environments to prevent engine rumble distortions.",
    features: ["Noise-cancelling", "PTT switch", "Gooseneck design"],
    icon: "🎙️"
  },
];



export default function PublicAddressPage() {
  const [animate, setAnimate] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsAnimate, setStatsAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStatsAnimate(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans overflow-x-hidden">
      
      {/* Hero Section */}
   <section className="relative bg-gradient-to-br from-[#0f2a4e] via-[#1a3a6b] to-[#0da89e] text-white overflow-hidden">
  
  {/* Animated background elements */}
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute -top-28 sm:-top-40 -right-20 sm:-right-40 w-60 sm:w-80 h-60 sm:h-80 rounded-full bg-white/5 animate-pulse" />
    <div className="absolute -bottom-28 sm:-bottom-40 -left-20 sm:-left-40 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-white/5 animate-pulse delay-1000" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] sm:w-[350px] md:w-[500px] h-[260px] sm:h-[350px] md:h-[500px] rounded-full bg-white/5 animate-pulse delay-700" />
  </div>

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 md:py-28 lg:py-32">
    
    <div
      className={`text-center transition-all duration-1000 ${
        animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      
      {/* Badge */}
      <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 sm:px-5 py-2 rounded-full mb-5 sm:mb-6">
        <span className="w-2 h-2 bg-[#0da89e] rounded-full animate-pulse" />
        <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider">
          Rolling Stock Audio Solutions
        </span>
      </div>

      {/* Heading */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 tracking-tight leading-tight">
        Public Address (PA) Systems
      </h1>

      {/* Subtitle */}
      <p className="text-sm sm:text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed px-2">
        High-performance rolling stock audio architectures delivering crystal-clear
        communication for India's railway network
      </p>

    </div>
  </div>

  {/* Wave separator */}
  <div className="absolute bottom-0 left-0 right-0 leading-none">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1440 120"
      fill="white"
      className="w-full h-auto"
      preserveAspectRatio="none"
    >
      <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" />
    </svg>
  </div>

</section>
     

      {/* Introduction Section */}
      <section className="py-10 sm:py-14 md:py-16 bg-gray-50">
  <div className="mx-auto px-4 sm:px-6 lg:px-8">
    
    <div
      className={`text-center transition-all duration-700 ${
        animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      
      <span className="text-[#0da89e] text-xs sm:text-sm font-semibold tracking-wider uppercase">
        Overview
      </span>

      <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold text-[#212261] mt-2 mb-4 sm:mb-6 leading-tight">
        Engineered for Railway Excellence
      </h2>

      <div className="w-16 sm:w-20 h-1 bg-[#0da89e] mx-auto mb-6 sm:mb-8 rounded-full" />

      <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed px-1 sm:px-6 md:px-10">
        Vardaan Electronics' Public Address Systems provide clear, real-time audio announcement architectures.
        Designed to comply with stringent railway specifications, these products guarantee robust performance,
        noise filtration, and continuous structural durability inside locomotive cabs and passenger compartments.
      </p>

    </div>

  </div>
</section>

      {/* Product Grid Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
  <div className="mx-auto px-4 sm:px-6 lg:px-8">

    {/* Header */}
    <div className="text-center mb-10 sm:mb-12 lg:mb-16">
      <span className="text-[#0da89e] text-xs sm:text-sm font-semibold tracking-wider uppercase">
        Our Range
      </span>

      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#212261] mt-2 mb-3 sm:mb-4 leading-tight">
        Complete PA System Components
      </h2>

      <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-2">
        Every component engineered for reliability, clarity, and durability in demanding railway environments
      </p>

      <div className="w-16 sm:w-20 h-1 bg-[#0da89e] mx-auto mt-5 sm:mt-6 rounded-full" />
    </div>

    {/* Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">

      {PRODUCTS.map((prod, index) => (
        <div
          key={prod.name}
          className={`group bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer ${
            animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: `${index * 100}ms` }}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
        >

          {/* Image */}
          <div className="relative h-44 sm:h-52 lg:h-56 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
            <img
              src={prod.image}
              alt={prod.name}
              className={`w-full h-full object-contain p-4 sm:p-6 transition-all duration-500 ${
                hoveredIndex === index ? "scale-110" : "scale-100"
              }`}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="absolute top-2 sm:top-3 right-2 sm:right-3 w-8 sm:w-10 h-8 sm:h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md">
              <span className="text-base sm:text-xl">{prod.icon}</span>
            </div>
          </div>

          {/* Content */}
          <div className="p-4 sm:p-5 lg:p-6">
            <h3 className="text-lg sm:text-xl font-bold text-[#212261] mb-2 sm:mb-3 group-hover:text-[#0da89e] transition-colors">
              {prod.name}
            </h3>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-3 sm:mb-4">
              {prod.desc}
            </p>

            <div className="pt-3 sm:pt-4 border-t border-gray-100">
              <p className="text-[10px] sm:text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Key Features
              </p>

              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {prod.features.map((feature, idx) => (
                  <span
                    key={idx}
                    className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-[10px] sm:text-xs rounded-md"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      ))}

    </div>

  </div>
</section>

      {/* Trust & Compliance Section */}
      <section className="py-10 sm:py-14 md:py-16 bg-gradient-to-r from-[#0f2a4e] to-[#1a3a6b] text-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">

      {/* Left Content */}
      <div>
        <span className="text-[#0da89e] text-xs sm:text-sm font-semibold tracking-wider uppercase">
          Quality Assurance
        </span>

        <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold mt-2 mb-4 leading-tight">
          Built to Railway Standards
        </h2>

        <p className="text-sm sm:text-base text-white/70 leading-relaxed mb-6">
          All our Public Address systems are designed and manufactured to meet the highest
          railway industry standards, ensuring reliability in the most demanding environments.
        </p>

        <div className="flex flex-wrap gap-2 sm:gap-3">
          {["ISO 9001:2015", "RDSO Approved", "IRIS Certified", "Make in India"].map((cert, idx) => (
            <span
              key={idx}
              className="px-2 sm:px-3 py-1.5 bg-white/10 rounded-lg text-xs sm:text-sm font-medium"
            >
              {cert}
            </span>
          ))}
        </div>
      </div>

      {/* Right Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-6 md:mt-0">

        {[
          { title: "24/7 Support", desc: "Dedicated technical assistance" },
          { title: "Pan India", desc: "Service network across India" },
          { title: "5 Year Warranty", desc: "On select components" },
          { title: "Free Installation", desc: "By certified engineers" },
        ].map((item, idx) => (
          <div
            key={idx}
            className="text-center p-4 sm:p-5 bg-white/5 rounded-xl backdrop-blur-sm"
          >
            <div className="text-xl sm:text-2xl mb-2">
              {idx === 0 && "🕐"}
              {idx === 1 && "🇮🇳"}
              {idx === 2 && "⭐"}
              {idx === 3 && "🔧"}
            </div>

            <div className="font-semibold text-sm sm:text-base">
              {item.title}
            </div>

            <div className="text-xs sm:text-sm text-white/50">
              {item.desc}
            </div>
          </div>
        ))}

      </div>

    </div>
  </div>
</section>

    
    </div>
  );
}