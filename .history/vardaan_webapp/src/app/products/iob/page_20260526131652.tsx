"use client";

import React, { useEffect, useState } from "react";

const PRODUCTS = [
  {
    name: "Wi-Fi Access Point (Interior)",
    image: "/resources/IOB/IOB1.png",
    desc: "High-throughput on-board Wi-Fi transmitter optimized for metallic rolling stock interiors, allowing passengers continuous access to intranet files.",
  },
  {
    name: "IOB Infotainment Content Server",
    image: "/resources/IOB/IOB2.png",
    desc: "Centralized server hosting multiple terabytes of storage, delivering media content, local route guide databases, and real-time updates directly to on-board access points.",
  },
];

export default function IobPage() {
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
            Information On Board (IOB)
          </h2>
          <p className="text-xs text-gray-400 mt-1 pl-4">Locomotive and coach-level infotainment servers</p>
        </div>

        {/* Introduction */}
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-justify mb-10">
          Our Information On Board (IOB) systems transform standard commutes into connected digital experiences. With heavy-duty content servers supplying robust intranet portals and anti-shock SSD matrices, passengers can seamlessly browse travel info and entertainment during train journeys.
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
