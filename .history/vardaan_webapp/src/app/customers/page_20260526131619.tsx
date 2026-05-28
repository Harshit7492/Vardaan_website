"use client";

import React, { useEffect, useState } from "react";

const CUSTOMERS = [
  {
    name: "Rail Coach Factory (RCF)",
    image: "/resources/Customers/Rail_coach_factory.jpg",
    location: "Kapurthala, Punjab",
    desc: "A premier coach manufacturing unit of Indian Railways, relying on Vardaan systems for advanced passenger systems.",
  },
  {
    name: "Integral Coach Factory (ICF)",
    image: "/resources/Customers/Integral_cach _factory.png",
    location: "Chennai, Tamil Nadu",
    desc: "The birthplace of Vande Bharat Express. ICF implements our on-board passenger information systems in their high-speed trainsets.",
  },
  {
    name: "Indian Railways",
    image: "/resources/Customers/Indian_railways.png",
    location: "National Network",
    desc: "The national carrier of India, deploying Vardaan CCTV and Public Address solutions station-wide for secure transits.",
  },
  {
    name: "Modern Coach Factory (MCF)",
    image: "/resources/Customers/Modern_Coach _factory.jpg",
    location: "Raebareli, Uttar Pradesh",
    desc: "State-of-the-art manufacturing facility incorporating Vardaan's robust integrated systems into modern rolling stock.",
  },
];

export default function CustomersPage() {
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
            Our Valued Customers
          </h2>
          <p className="text-xs text-gray-400 mt-1 pl-4">Trusted partners in railway modernization</p>
        </div>

        {/* Introduction */}
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-justify mb-10">
          At Vardaan Electronics Industries Pvt. Ltd., we are deeply proud of our long-term strategic relationships with the prominent production units of <strong>Indian Railways</strong>. Our products are actively operational in hundreds of passenger trains, local transits, and platforms nationwide, ensuring clear communication, safety, and seamless journeys.
        </p>

        {/* Customer Logo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CUSTOMERS.map((cust) => (
            <div
              key={cust.name}
              className="bg-gray-50 rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center group"
            >
              {/* Image Frame */}
              <div className="w-full h-44 rounded-xl bg-white p-4 border border-gray-100 flex items-center justify-center overflow-hidden mb-6 shadow-inner relative">
                <img
                  src={cust.image}
                  alt={cust.name}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Text Meta */}
              <h3 className="text-lg font-bold text-[#212261] mb-1 group-hover:text-[#0da89e] transition-colors">
                {cust.name}
              </h3>
              <span className="text-xs text-gray-400 font-semibold mb-3 flex items-center gap-1">
                <span>📍</span> {cust.location}
              </span>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {cust.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Corporate Quote */}
        <div className="bg-gradient-to-r from-[#212261]/10 to-[#0da89e]/10 rounded-xl p-6 border-l-4 border-[#0da89e] text-center mt-12">
          <p className="text-sm italic text-[#212261] font-semibold leading-relaxed">
            &ldquo;Contributing to a self-reliant India by supplying cutting-edge, high-reliability products for Indian Railways and domestic rolling stock operations.&rdquo;
          </p>
        </div>

      </div>
    </div>
  );
}
