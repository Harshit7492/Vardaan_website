"use client";

import React, { useEffect, useState } from "react";

const PRODUCTS = [
  {
    name: "Main Processing Unit",
    image: "/resources/pa/Main_Processing_unit.png",
    desc: "Centralized rack-mounted processing core that integrates and controls rolling stock audio announcements, signal routing, and interface lines.",
  },
  {
    name: "Emergency Push Button",
    image: "/resources/pa/Emergency_Push_Button.png",
    desc: "Robust, heavy-duty passenger-activated call buttons designed for rapid cabin alerts and high mechanical endurance.",
  },
  {
    name: "Emergency Talk Back Unit",
    image: "/resources/pa/Emergency_talk_back_unit.png",
    desc: "Full-duplex intercom module ensuring clear passenger-to-driver communication during critical transit situations.",
  },
  {
    name: "Driver Desk Emergency Response Unit",
    image: "/resources/pa/Driver_Desk.png",
    desc: "Ergonomic control dashboard module for drivers, enabling microphone broadcasts, zone calling, and swift emergency responses.",
  },
  {
    name: "Speaker",
    image: "/resources/pa/Speaker.png",
    desc: "On-board cabin speaker delivering high-fidelity acoustic performance and optimized speech intelligibility for railway coaches.",
  },
  {
    name: "Microphone (MIC)",
    image: "/resources/pa/Mic.png",
    desc: "Noise-cancelling paging microphone engineered specifically for driver cab environments to prevent engine rumble distortions.",
  },
];

export default function PublicAddressPage() {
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
            Public Address (PA) Systems
          </h2>
          <p className="text-xs text-gray-400 mt-1 pl-4">High-performance rolling stock audio architectures</p>
        </div>

        {/* Introduction */}
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-justify mb-10">
          Vardaan Electronics' Public Address Systems provide clear, real-time audio announcement architectures. Designed to comply with stringent railway specifications, these products guarantee robust performance, noise filtration, and continuous structural durability inside locomotive cabs and passenger compartments.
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
