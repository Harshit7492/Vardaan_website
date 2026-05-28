"use client";

import React, { useEffect, useState } from "react";

export default function AboutUsPage() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Full-Screen Hero - Unchanged */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f2a4e] via-[#1a3a6b] to-[#0f2a4e]" />
        
        <img
          src="/resources/company.png"
          alt="Vardaan Electronics"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className={`relative z-10 mx-auto px-6 text-center transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block mb-6 px-6 py-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm tracking-widest text-white">
            ISO 9001:2015 CERTIFIED • EST. 2021
          </div>

          <h1 className="text-6xl md:text-7xl font-bold text-white tracking-tighter mb-6">
            Precision Engineered<br />
            for Indian Railways
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Delivering reliable, indigenous railway electronics that power the future of mobility.
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <a href="#mission" className="px-8 py-4 bg-[#00b0b9] hover:bg-[#0097a2] text-white rounded-full font-medium transition-all active:scale-95">
              Our Mission
            </a>
            <a href="#expertise" className="px-8 py-4 border border-white/60 hover:border-white text-white rounded-full font-medium transition-all">
              Explore Expertise
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-9-9m0 0L5 14" />
          </svg>
        </div>
      </section>

      {/* ==================== UPDATED INTRODUCTION ==================== */}
      <section className="max-w-5xl mx-auto px-6 py-24">
        <div className="max-w-4xl">
          <p className="text-2xl leading-relaxed text-gray-700">
            Vardaan Electronics Industries Pvt. Ltd. is a rapidly growing, 
            <strong> ISO 9001:2015 certified </strong> manufacturer specializing in 
            advanced electronic systems for Rolling Stock and Railway Infrastructure. 
            With a strong focus on indigenous technology development, we deliver 
            high-reliability solutions that meet stringent Indian Railways standards.
          </p>
          <p className="mt-6 text-lg text-gray-600">
            Our commitment to quality, innovation, and <strong>Atmanirbhar Bharat</strong> 
            drives us to reduce import dependency while setting new benchmarks in 
            performance and durability for railway applications.
          </p>
        </div>
      </section>

      {/* ==================== UPDATED MISSION & VISION ==================== */}
      <section id="mission" className="bg-gray-50 py-24">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          
          <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 group">
            <div className="h-1 w-16 bg-[#00b0b9] rounded mb-8 group-hover:w-24 transition-all" />
            <h2 className="text-4xl font-semibold text-[#0f2a4e] mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              To design, develop, and manufacture highly reliable railway electronic systems 
              that enhance passenger safety, operational efficiency, and comfort. We are 
              committed to supporting Indian Railways through indigenous innovation and 
              superior engineering excellence.
            </p>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 group">
            <div className="h-1 w-16 bg-[#1a3a6b] rounded mb-8 group-hover:w-24 transition-all" />
            <h2 className="text-4xl font-semibold text-[#0f2a4e] mb-6">Our Vision</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              To become the most preferred and trusted Indian manufacturer of integrated 
              railway electronics, recognized globally for quality, innovation, and 
              reliability while contributing significantly to nation-building through 
              technology leadership.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== UPDATED EXPERTISE SECTION ==================== */}
      <section id="expertise" className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0f2a4e]">Core Expertise</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Engineered for performance. Built for reliability. Designed for Indian Railways.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Public Address Systems",
                desc: "High-intelligibility digital PA systems with emergency priority, multi-zone control, and seamless integration with train communication networks."
              },
              {
                title: "Passenger Information Systems",
                desc: "Real-time LED and TFT-based PIS solutions delivering accurate, high-visibility journey information with automatic updates."
              },
              {
                title: "Integrated Platform Information Systems",
                desc: "Advanced IPIS platforms providing live train status, platform allocation, delay alerts, and critical operational data."
              },
              {
                title: "CCTV Surveillance Solutions",
                desc: "Rugged, high-definition video surveillance systems with centralized recording, designed to perform reliably in harsh railway environments."
              }
            ].map((item, index) => (
              <div 
                key={index}
                className="group p-9 border border-gray-100 hover:border-[#00b0b9] rounded-3xl transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="text-[#00b0b9] text-5xl mb-6 opacity-70 group-hover:opacity-100 transition-all">◉</div>
                <h3 className="text-2xl font-semibold mb-4 text-[#0f2a4e]">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Bar - Unchanged */}
      <section className="bg-[#0f2a4e] py-16 text-white">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center">
          <div>
            <div className="text-5xl font-light mb-4 text-[#00b0b9]">01</div>
            <h4 className="text-xl font-medium mb-2">Make in India</h4>
            <p className="text-gray-400">Proudly designed and manufactured in India</p>
          </div>
          <div>
            <div className="text-5xl font-light mb-4 text-[#00b0b9]">02</div>
            <h4 className="text-xl font-medium mb-2">Reliability First</h4>
            <p className="text-gray-400">Built to withstand extreme railway environments</p>
          </div>
          <div>
            <div className="text-5xl font-light mb-4 text-[#00b0b9]">03</div>
            <h4 className="text-xl font-medium mb-2">Customer Centric</h4>
            <p className="text-gray-400">From concept to after-sales support</p>
          </div>
        </div>
      </section>
    </div>
  );
}