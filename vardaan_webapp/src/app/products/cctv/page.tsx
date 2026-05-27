"use client";

import React, { useEffect, useState } from "react";

const PRODUCTS = [
  {
    name: "Network Video Recorder (NVR)",
    image: "/resources/CCTV/CCTV1.png",
    desc: "Industrial-grade rugged Network Video Recorder built for rolling stock installations, supporting full-HD simultaneous stream records and automated disk overwrites.",
  },
  {
    name: "CAB & Saloon Dome Camera",
    image: "/resources/CCTV/CCTV2.png",
    desc: "Compact, vandal-resistant indoor dome camera supplying HD coverage within driver cabs and passenger coaches with smart IR night-vision support.",
  },
  {
    name: "Side Surveillance Camera",
    image: "/resources/CCTV/CCTV3.png",
    desc: "IP67 weatherproof external side-view cameras assisting driver visibility on curves and providing continuous platform-edge surveillance.",
  },
  {
    name: "Pantograph Monitoring Camera",
    image: "/resources/CCTV/CCTV4.png",
    desc: "High-frame-rate exterior camera designed specifically to withstand harsh rooftop speeds, capturing real-time high-voltage contact wire interactions.",
  },
];

export default function CctvPage() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0da89e] to-[#212261] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center font-sans">
      <div
        className={`max-w-5xl w-full bg-white rounded-2xl shadow-2xl p-8 sm:p-12 transition-all duration-1000 transform ${
          animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Title */}
        <div className="relative mb-10 pb-4 border-b border-gray-100">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#212261] tracking-tight uppercase border-l-4 border-[#0da89e] pl-4">
            CCTV Security Solutions
          </h2>
          <p className="text-xs text-gray-400 mt-1 pl-4">High-definition rugged railway surveillance</p>
        </div>

        {/* Introduction */}
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-justify mb-10">
          Vardaan Electronics' rolling stock CCTV solutions guarantee optimal passenger safety and locomotives tracking. Fully certified to survive mechanical vibration, shock, and extreme thermal conditions, our cameras provide clear, uninterrupted video feeds to centralized NVR units.
        </p>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PRODUCTS.map((prod) => (
            <div
              key={prod.name}
              className="bg-gray-50 rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center group"
            >
              {/* Image Frame */}
              <div className="w-full h-56 rounded-xl bg-white p-4 border border-gray-100 flex items-center justify-center overflow-hidden mb-6 shadow-inner relative">
                <img
                  src={prod.image}
                  alt={prod.name}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Text Meta */}
              <h3 className="text-lg font-bold text-[#212261] mb-2 group-hover:text-[#0da89e] transition-colors">
                {prod.name}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {prod.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
