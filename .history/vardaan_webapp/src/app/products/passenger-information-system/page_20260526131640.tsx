"use client";

import React, { useEffect, useState } from "react";

const PRODUCTS = [
  {
    name: "LCD Display (10 inch)",
    image: "/resources/pis/PIS1.png",
    desc: "Compact high-resolution LCD panels designed for rolling stock passenger cabins, offering clear route diagrams, current speeds, and terminal statuses.",
  },
  {
    name: "TFT Cabin Display",
    image: "/resources/pis/PIS5.png",
    desc: "Wide-aspect active-matrix TFT screens offering high contrast ratios, wide viewing angles, and rich multimedia playback capability for modern railway coaches.",
  },
  {
    name: "Single-Sided LED Display Unit",
    image: "/resources/pis/PIS6.png",
    desc: "Ultra-bright amber/red single-sided dot-matrix displays tailored for indoor compartments, communicating upcoming stations and delays clearly.",
  },
  {
    name: "Double-Sided LED Display Unit",
    image: "/resources/pis/PIS7.png",
    desc: "Bidirectional dot-matrix display hung centrally within the coach pathway to ensure high-visibility information from both ends of the vehicle.",
  },
  {
    name: "Destination Indicator",
    image: "/resources/product_images/5.png",
    desc: "Extremely high-luminance outdoor LED marquee placed on the train's front and sides to inform platform passengers of train numbers, destinations, and routes.",
  },
];

export default function PassengerInformationSystemPage() {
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
            Passenger Information Systems
          </h2>
          <p className="text-xs text-gray-400 mt-1 pl-4">Advanced display solutions for rolling stock</p>
        </div>

        {/* Introduction */}
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-justify mb-10">
          Vardaan Electronics manufactures reliable Passenger Information Systems (PIS) ensuring highly visible, real-time schedule information. Built with anti-vibration components and dynamic auto-brightness adjustments, our displays withstand severe outdoor climates and coach vibrations.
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
