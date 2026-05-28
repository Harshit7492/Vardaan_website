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

const STATS = [
  { value: "5000+", label: "Systems Deployed" },
  { value: "100%", label: "RDSO Compliant" },
  { value: "24/7", label: "Technical Support" },
  { value: "15+", label: "Years of Excellence" },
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
          <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-white/5 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-white/5 animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-white/5 animate-pulse delay-700"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28 lg:py-32">
          <div className={`text-center transition-all duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-[#0da89e] rounded-full animate-pulse"></span>
              <span className="text-xs font-semibold uppercase tracking-wider">Rolling Stock Audio Solutions</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
              Public Address (PA) Systems
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              High-performance rolling stock audio architectures delivering crystal-clear 
              communication for India's railway network
            </p>
          </div>
        </div>
        
        {/* Wave separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" fill="white" className="w-full">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, idx) => (
              <div
                key={idx}
                className={`text-center transition-all duration-700 transform ${
                  statsAnimate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <div className="text-3xl md:text-4xl font-bold text-[#0da89e] mb-2">{stat.value}</div>
                <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className={`text-center transition-all duration-700 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <span className="text-[#0da89e] text-sm font-semibold tracking-wider uppercase">Overview</span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#212261] mt-2 mb-6">
              Engineered for Railway Excellence
            </h2>
            <div className="w-20 h-1 bg-[#0da89e] mx-auto mb-8 rounded-full"></div>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              Vardaan Electronics' Public Address Systems provide clear, real-time audio announcement architectures. 
              Designed to comply with stringent railway specifications, these products guarantee robust performance, 
              noise filtration, and continuous structural durability inside locomotive cabs and passenger compartments.
            </p>
          </div>
        </div>
      </section>

      {/* Product Grid Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#0da89e] text-sm font-semibold tracking-wider uppercase">Our Range</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#212261] mt-2 mb-4">
              Complete PA System Components
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Every component engineered for reliability, clarity, and durability in demanding railway environments
            </p>
            <div className="w-20 h-1 bg-[#0da89e] mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map((prod, index) => (
              <div
                key={prod.name}
                className={`group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer ${
                  animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className={`w-full h-full object-contain p-6 transition-all duration-500 ${
                      hoveredIndex === index ? "scale-110" : "scale-100"
                    }`}
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Icon badge */}
                  <div className="absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md">
                    <span className="text-xl">{prod.icon}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#212261] mb-3 group-hover:text-[#0da89e] transition-colors">
                    {prod.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {prod.desc}
                  </p>
                  
                  {/* Features */}
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Key Features</p>
                    <div className="flex flex-wrap gap-2">
                      {prod.features.map((feature, idx) => (
                        <span
                          key={idx}
                          className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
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
      <section className="py-16 bg-gradient-to-r from-[#0f2a4e] to-[#1a3a6b] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[#0da89e] text-sm font-semibold tracking-wider uppercase">Quality Assurance</span>
              <h2 className="text-2xl md:text-3xl font-bold mt-2 mb-4">
                Built to Railway Standards
              </h2>
              <p className="text-white/70 leading-relaxed mb-6">
                All our Public Address systems are designed and manufactured to meet the highest 
                railway industry standards, ensuring reliability in the most demanding environments.
              </p>
              <div className="flex flex-wrap gap-3">
                {["ISO 9001:2015", "RDSO Approved", "IRIS Certified", "Make in India"].map((cert, idx) => (
                  <span key={idx} className="px-3 py-1.5 bg-white/10 rounded-lg text-sm font-medium">
                    {cert}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { title: "24/7 Support", desc: "Dedicated technical assistance" },
                { title: "Pan India", desc: "Service network across India" },
                { title: "5 Year Warranty", desc: "On select components" },
                { title: "Free Installation", desc: "By certified engineers" },
              ].map((item, idx) => (
                <div key={idx} className="text-center p-4 bg-white/5 rounded-xl backdrop-blur-sm">
                  <div className="text-2xl mb-2">
                    {idx === 0 && "🕐"}
                    {idx === 1 && "🇮🇳"}
                    {idx === 2 && "⭐"}
                    {idx === 3 && "🔧"}
                  </div>
                  <div className="font-semibold text-sm">{item.title}</div>
                  <div className="text-xs text-white/50">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-[#212261] mb-4">
            Ready to Upgrade Your Railway Audio Systems?
          </h2>
          <p className="text-gray-600 mb-8">
            Contact our team for product specifications, demo requests, or custom solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-gradient-to-r from-[#212261] to-[#0da89e] text-white rounded-xl font-semibold hover:shadow-lg transition-all hover:-translate-y-1">
              Request a Quote
            </button>
            <button className="px-8 py-3 border-2 border-[#212261] text-[#212261] rounded-xl font-semibold hover:bg-[#212261] hover:text-white transition-all">
              Download Brochure
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}