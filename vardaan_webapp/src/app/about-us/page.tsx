"use client";

import React, { useEffect, useState } from "react";

export default function AboutUsPage() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Staggered entry animation on load
    setAnimate(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0da89e] to-[#212261] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center font-sans">
      <div
        className={`max-w-4xl w-full bg-white rounded-2xl shadow-2xl p-8 sm:p-12 transition-all duration-1000 transform ${
          animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Title */}
        <div className="relative mb-8 pb-4 border-b border-gray-100">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#212261] tracking-tight uppercase border-l-4 border-[#0da89e] pl-4">
            About Us
          </h2>
          <p className="text-xs text-gray-400 mt-1 pl-4">Vardaan Electronics Industries Pvt. Ltd.</p>
        </div>

        {/* Corporate Profile Image */}
        <div className="w-full h-[200px] sm:h-[350px] rounded-xl overflow-hidden mb-10 shadow-lg border border-gray-100 relative group">
          <img
            src="/resources/company.png"
            alt="Vardaan Production Unit"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#212261]/45 to-transparent" />
        </div>

        {/* Body Paragraphs */}
        <div className="space-y-6 text-gray-700 text-sm sm:text-base leading-relaxed text-justify">
          <p>
            <strong>Vardaan Electronics Industries Pvt. Ltd.</strong> is an <strong>ISO 9001:2015 certified</strong> company, established in 2021 for the manufacturing of advanced integrated systems, including <strong>IPIS</strong> (Integrated Passenger Information System), <strong>PA</strong> (Public Address), <strong>PIS</strong>, <strong>infotainment systems</strong>, and <strong>CCTV solutions</strong> specifically tailored for Rolling stock and railway infrastructure applications.
          </p>

          <p>
            We are dedicated to revolutionizing railway infrastructure through cutting-edge electronic solutions. As a trusted partner in the industry, we specialize in providing tailored, high-performance, and resilient electronic assemblies engineered to survive rigorous railway environments.
          </p>

          <p>
            Our core mission is to introduce high-tech components and equipment to the nation, facilitating critical value addition to India's domestic manufacturing ecosystem. Under the <strong>&ldquo;Make in India&rdquo;</strong> and <strong>&ldquo;Atmanirbhar Bharat&rdquo;</strong> initiatives, we have successfully developed sophisticated technology, reducing dependency on imports and saving valuable foreign exchange.
          </p>

          {/* Staggered Cards (Mission, Vision, Commitment) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {/* Card 1: Mission */}
            <div className="bg-gray-50 rounded-xl p-6 border-t-4 border-[#0da89e] shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-[#212261] mb-2 flex items-center gap-2">
                <span>🎯</span> Our Mission
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed text-justify">
                To deliver highly reliable, top-quality electronic solutions that bolster communication, passenger safety, and overall onboard experience across railway networks. We are committed to modernizing rolling stock through continuous technological innovation and exceptional client service.
              </p>
            </div>

            {/* Card 2: Vision */}
            <div className="bg-gray-50 rounded-xl p-6 border-t-4 border-[#212261] shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-[#0da89e] mb-2 flex items-center gap-2">
                <span>👁️</span> Our Vision
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed text-justify">
                We envision becoming the leading provider of integrated electronics for railways globally. Through our pioneering R&amp;D efforts and focus on customer delight, we empower transit operators with robust architectures for smooth operations.
              </p>
            </div>
          </div>

          {/* Core Expertise */}
          <div className="mt-12">
            <h3 className="text-xl font-bold text-[#212261] mb-4 border-l-4 border-[#0da89e] pl-3">
              Our Core Expertise
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <span className="font-bold text-[#212261] block mb-1">📢 Public Address (PA) Systems</span>
                <p className="text-xs text-gray-500">Crystal-clear real-time announcements, ensuring synchronized station-wide and coach broadcast capability.</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <span className="font-bold text-[#212261] block mb-1">ℹ️ Passenger Information Systems</span>
                <p className="text-xs text-gray-500">Dynamic double and single-sided LED/TFT displays presenting accurate, high-visibility schedule data.</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <span className="font-bold text-[#212261] block mb-1">🖥️ Integrated Platform Displays</span>
                <p className="text-xs text-gray-500">IPIS displays delivering real-time train timings, delays, and critical alerts at passenger platforms.</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <span className="font-bold text-[#212261] block mb-1">🛡️ CCTV Security Solutions</span>
                <p className="text-xs text-gray-500">Robust high-definition surveillance with centralized NVR architectures suited for heavy-duty transit environments.</p>
              </div>
            </div>
          </div>

          {/* Quality & Focus */}
          <div className="border-t border-gray-100 pt-8 mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm text-gray-600">
            <div>
              <h4 className="font-extrabold text-[#212261] text-base mb-2">Commitment to Quality</h4>
              <p className="leading-relaxed text-justify">
                Quality is the cornerstone of Vardaan Electronics. Every product undergoes rigorous environmental, thermal, and vibration screening to survive the demanding mechanical strains of railway operations.
              </p>
            </div>
            <div>
              <h4 className="font-extrabold text-[#212261] text-base mb-2">Unwavering Customer Focus</h4>
              <p className="leading-relaxed text-justify">
                We believe in lasting partnerships. From initial design formulation and prototype approval to field installation and after-sales support, our engineering team ensures top-tier performance.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
