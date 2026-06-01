

"use client";

import React, { useEffect, useState } from "react";

export default function AboutUsPage() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Full-Screen Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f2a4e] via-[#1a3a6b] to-[#0f2a4e]" />
        
        <img
          src="/resources/company.png"
          alt="Vardaan Electronics"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="absolute inset-0 bg-black/5" />

        <div className={`relative z-10 mx-auto px-4 sm:px-6 text-center transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
  <div className="inline-flex flex-wrap items-center justify-center gap-2 mb-6 px-4 sm:px-6 py-2 sm:py-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs sm:text-sm tracking-widest text-white">
    <span>ISO 9001:2015 CERTIFIED</span>
    <span className="hidden xs:inline-block">•</span>
    <span>EST. 2021</span>
  </div>

  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight mb-4 sm:mb-6">
    Precision Engineered
    <br />
    for Indian Railways
  </h1>

  <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-2">
    Indigenous railway electronics engineered for safety, reliability, and operational excellence across India's rolling stock network.
  </p>

  <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
    <a href="#mission" className="px-6 sm:px-8 py-3 sm:py-4 bg-[#00b0b9] hover:bg-[#0097a2] text-white rounded-full font-medium transition-all duration-300 hover:scale-105 active:scale-95 text-sm sm:text-base">
      Our Mission
    </a>
    <a href="#expertise" className="px-6 sm:px-8 py-3 sm:py-4 border border-white/60 hover:border-white hover:bg-white/10 text-white rounded-full font-medium transition-all duration-300 text-sm sm:text-base">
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

      {/* Introduction */}
    <section className="py-6 sm:py-8 md:py-10">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
    
    {/* Accent Line */}
    <div className="w-16 sm:w-20 h-1 bg-blue-600 rounded-full mb-3 sm:mb-4"></div>

    {/* Content Card */}
    <div className="bg-gradient-to-r from-slate-50 to-blue-50 border border-blue-100 p-5 sm:p-6 md:p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
      
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight">
        <span className="text-blue-700">Vardaan</span> Electronics Industries Pvt. Ltd.
      </h2>

      <p className="text-base sm:text-lg leading-7 sm:leading-8 text-gray-700">
        A rapidly growing manufacturer of advanced electronic systems,
        delivering innovative solutions for{" "}
        <span className="font-semibold text-gray-900">
          Rolling Stock
        </span>{" "}
        and{" "}
        <span className="font-semibold text-gray-900">
          Railway Infrastructure
        </span>
        , backed by industry-leading quality standards and engineering
        excellence.
      </p>

    </div>
  </div>
</section>

      {/* Mission & Vision */}
     <section id="mission" className="py-10 sm:py-12 md:py-16">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12">

      {/* Mission Card */}
      <div className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 group">
        <div className="h-1 w-16 bg-[#00b0b9] rounded mb-6 sm:mb-8 group-hover:w-24 transition-all" />

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#0f2a4e] mb-4 sm:mb-6">
          Our Mission
        </h2>

        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
          To design and manufacture world-class, reliable railway electronic
          systems that enhance passenger safety, operational efficiency, and
          comfort while supporting India's vision of{" "}
          <span className="font-medium text-[#00b0b9]">
            Atmanirbhar Bharat
          </span>.
        </p>
      </div>

      {/* Vision Card */}
      <div className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 group">
        <div className="h-1 w-16 bg-[#1a3a6b] rounded mb-6 sm:mb-8 group-hover:w-24 transition-all" />

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#0f2a4e] mb-4 sm:mb-6">
          Our Vision
        </h2>

        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
          To become the most trusted indigenous manufacturer of integrated
          railway electronics in India, setting global standards in quality,
          innovation, and reliability.
        </p>
      </div>

    </div>
  </div>
</section>

      {/* Expertise Section */}
    <section id="expertise" className="py-10 sm:py-12 md:py-16 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#0f2a4e] mb-10 sm:mb-12 md:mb-16">
      Core Expertise
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
      {[
        {
          title: "Public Address Systems",
          desc: "High-intelligibility audio systems with emergency announcement priority and multi-zone control.",
          image: "/resources/pa/Main_Processing_unit.png",
          tag: "PA System",
        },
        {
          title: "Passenger Information Systems",
          desc: "Real-time dynamic LED and TFT displays delivering accurate journey information.",
          image: "/resources/product_images/1.png",
          tag: "PIS Display",
        },
        {
          title: "Integrated Platform Information Systems",
          desc: "Advanced IPIS solutions providing live train status and platform management.",
          image: "/resources/product_images/5.png",
          tag: "IPIS",
        },
        {
          title: "CCTV Surveillance Solutions",
          desc: "Rugged, high-definition video surveillance systems engineered for harsh railway conditions.",
          image: "/resources/product_images/6.png",
          tag: "CCTV",
        },
      ].map((item, index) => (
        <div
          key={index}
          className="group border border-gray-100 hover:border-[#00b0b9]
                     hover:shadow-xl hover:shadow-[#00b0b9]/10
                     hover:-translate-y-1 transition-all duration-300 overflow-hidden rounded-xl"
        >
          {/* Image Area */}
          <div className="relative h-44 sm:h-52 bg-gray-50 overflow-hidden">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-contain p-4 sm:p-6
                         scale-95 group-hover:scale-110
                         transition-transform duration-500 ease-out
                         drop-shadow-md group-hover:drop-shadow-xl"
            />

            <div
              className="absolute bottom-0 left-0 right-0 h-10
                         bg-gradient-to-t from-white to-transparent
                         pointer-events-none"
            />
          </div>

          {/* Card Body */}
          <div className="p-5 sm:p-6 md:p-8">
            <div
              className="h-[2px] w-0 group-hover:w-10 bg-[#00b0b9] mb-4
                         transition-all duration-300 ease-out"
            />

            <h3
              className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4
                         text-[#0f2a4e] group-hover:text-[#00b0b9]
                         transition-colors duration-200"
            >
              {item.title}
            </h3>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              {item.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* Values Bar */}
      <section className="bg-[#0f2a4e] py-10 sm:py-12 md:py-16 text-white">
  <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 text-center">
      
      <div className="flex flex-col items-center">
        <div className="text-4xl sm:text-5xl font-light mb-3 md:mb-4 text-[#00b0b9]">
          01
        </div>
        <h4 className="text-lg sm:text-xl font-medium mb-2">
          Make in India
        </h4>
        <p className="text-sm sm:text-base text-gray-400 max-w-xs">
          Proudly designed and manufactured in India
        </p>
      </div>

      <div className="flex flex-col items-center">
        <div className="text-4xl sm:text-5xl font-light mb-3 md:mb-4 text-[#00b0b9]">
          02
        </div>
        <h4 className="text-lg sm:text-xl font-medium mb-2">
          Reliability First
        </h4>
        <p className="text-sm sm:text-base text-gray-400 max-w-xs">
          Built to withstand extreme railway environments
        </p>
      </div>

      <div className="flex flex-col items-center">
        <div className="text-4xl sm:text-5xl font-light mb-3 md:mb-4 text-[#00b0b9]">
          03
        </div>
        <h4 className="text-lg sm:text-xl font-medium mb-2">
          Customer Centric
        </h4>
        <p className="text-sm sm:text-base text-gray-400 max-w-xs">
          From concept to after-sales support
        </p>
      </div>

    </div>
  </div>
</section>
    </div>
  );
}