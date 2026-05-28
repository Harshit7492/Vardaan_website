// // "use client";

// // import React, { useEffect, useState } from "react";

// // export default function AboutUsPage() {
// //   const [animate, setAnimate] = useState(false);

// //   useEffect(() => {
// //     // Staggered entry animation on load
// //     setAnimate(true);
// //   }, []);

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-[#0da89e] to-[#212261] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center font-sans">
// //       <div
// //         className={`max-w-4xl w-full bg-white rounded-2xl shadow-2xl p-8 sm:p-12 transition-all duration-1000 transform ${
// //           animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
// //         }`}
// //       >
// //         {/* Title */}
// //         <div className="relative mb-8 pb-4 border-b border-gray-100">
// //           <h2 className="text-3xl sm:text-4xl font-extrabold text-[#212261] tracking-tight uppercase border-l-4 border-[#0da89e] pl-4">
// //             About Us
// //           </h2>
// //           <p className="text-xs text-gray-400 mt-1 pl-4">Vardaan Electronics Industries Pvt. Ltd.</p>
// //         </div>

// //         {/* Corporate Profile Image */}
// //         <div className="w-full h-[200px] sm:h-[350px] rounded-xl overflow-hidden mb-10 shadow-lg border border-gray-100 relative group">
// //           <img
// //             src="/resources/company.png"
// //             alt="Vardaan Production Unit"
// //             className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
// //           />
// //           <div className="absolute inset-0 bg-gradient-to-t from-[#212261]/45 to-transparent" />
// //         </div>

// //         {/* Body Paragraphs */}
// //         <div className="space-y-6 text-gray-700 text-sm sm:text-base leading-relaxed text-justify">
// //           <p>
// //             <strong>Vardaan Electronics Industries Pvt. Ltd.</strong> is an <strong>ISO 9001:2015 certified</strong> company, established in 2021 for the manufacturing of advanced integrated systems, including <strong>IPIS</strong> (Integrated Passenger Information System), <strong>PA</strong> (Public Address), <strong>PIS</strong>, <strong>infotainment systems</strong>, and <strong>CCTV solutions</strong> specifically tailored for Rolling stock and railway infrastructure applications.
// //           </p>

// //           <p>
// //             We are dedicated to revolutionizing railway infrastructure through cutting-edge electronic solutions. As a trusted partner in the industry, we specialize in providing tailored, high-performance, and resilient electronic assemblies engineered to survive rigorous railway environments.
// //           </p>

// //           <p>
// //             Our core mission is to introduce high-tech components and equipment to the nation, facilitating critical value addition to India's domestic manufacturing ecosystem. Under the <strong>&ldquo;Make in India&rdquo;</strong> and <strong>&ldquo;Atmanirbhar Bharat&rdquo;</strong> initiatives, we have successfully developed sophisticated technology, reducing dependency on imports and saving valuable foreign exchange.
// //           </p>

// //           {/* Staggered Cards (Mission, Vision, Commitment) */}
// //           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
// //             {/* Card 1: Mission */}
// //             <div className="bg-gray-50 rounded-xl p-6 border-t-4 border-[#0da89e] shadow-sm hover:shadow-md transition-shadow">
// //               <h3 className="text-lg font-bold text-[#212261] mb-2 flex items-center gap-2">
// //                 <span>🎯</span> Our Mission
// //               </h3>
// //               <p className="text-sm text-gray-600 leading-relaxed text-justify">
// //                 To deliver highly reliable, top-quality electronic solutions that bolster communication, passenger safety, and overall onboard experience across railway networks. We are committed to modernizing rolling stock through continuous technological innovation and exceptional client service.
// //               </p>
// //             </div>

// //             {/* Card 2: Vision */}
// //             <div className="bg-gray-50 rounded-xl p-6 border-t-4 border-[#212261] shadow-sm hover:shadow-md transition-shadow">
// //               <h3 className="text-lg font-bold text-[#0da89e] mb-2 flex items-center gap-2">
// //                 <span>👁️</span> Our Vision
// //               </h3>
// //               <p className="text-sm text-gray-600 leading-relaxed text-justify">
// //                 We envision becoming the leading provider of integrated electronics for railways globally. Through our pioneering R&amp;D efforts and focus on customer delight, we empower transit operators with robust architectures for smooth operations.
// //               </p>
// //             </div>
// //           </div>

// //           {/* Core Expertise */}
// //           <div className="mt-12">
// //             <h3 className="text-xl font-bold text-[#212261] mb-4 border-l-4 border-[#0da89e] pl-3">
// //               Our Core Expertise
// //             </h3>
// //             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //               <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
// //                 <span className="font-bold text-[#212261] block mb-1">📢 Public Address (PA) Systems</span>
// //                 <p className="text-xs text-gray-500">Crystal-clear real-time announcements, ensuring synchronized station-wide and coach broadcast capability.</p>
// //               </div>
// //               <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
// //                 <span className="font-bold text-[#212261] block mb-1">ℹ️ Passenger Information Systems</span>
// //                 <p className="text-xs text-gray-500">Dynamic double and single-sided LED/TFT displays presenting accurate, high-visibility schedule data.</p>
// //               </div>
// //               <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
// //                 <span className="font-bold text-[#212261] block mb-1">🖥️ Integrated Platform Displays</span>
// //                 <p className="text-xs text-gray-500">IPIS displays delivering real-time train timings, delays, and critical alerts at passenger platforms.</p>
// //               </div>
// //               <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
// //                 <span className="font-bold text-[#212261] block mb-1">🛡️ CCTV Security Solutions</span>
// //                 <p className="text-xs text-gray-500">Robust high-definition surveillance with centralized NVR architectures suited for heavy-duty transit environments.</p>
// //               </div>
// //             </div>
// //           </div>

// //           {/* Quality & Focus */}
// //           <div className="border-t border-gray-100 pt-8 mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm text-gray-600">
// //             <div>
// //               <h4 className="font-extrabold text-[#212261] text-base mb-2">Commitment to Quality</h4>
// //               <p className="leading-relaxed text-justify">
// //                 Quality is the cornerstone of Vardaan Electronics. Every product undergoes rigorous environmental, thermal, and vibration screening to survive the demanding mechanical strains of railway operations.
// //               </p>
// //             </div>
// //             <div>
// //               <h4 className="font-extrabold text-[#212261] text-base mb-2">Unwavering Customer Focus</h4>
// //               <p className="leading-relaxed text-justify">
// //                 We believe in lasting partnerships. From initial design formulation and prototype approval to field installation and after-sales support, our engineering team ensures top-tier performance.
// //               </p>
// //             </div>
// //           </div>

// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// "use client";

// import React, { useEffect, useState } from "react";

// export default function AboutUsPage() {
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     setVisible(true);
//   }, []);

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Full-Screen Hero */}
//       <section className="relative h-screen flex items-center justify-center overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-br from-[#0f2a4e] via-[#1a3a6b] to-[#0f2a4e]" />
        
//         <img
//           src="/resources/company.png"
//           alt="Vardaan Electronics"
//           className="absolute inset-0 w-full h-full object-cover opacity-40"
//         />

//         <div className="absolute inset-0 bg-black/5" />

//         <div className={`relative z-10  mx-auto px-6 text-center transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
//           <div className="inline-block mb-6 px-6 py-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm tracking-widest text-white">
//             ISO 9001:2015 CERTIFIED • EST. 2021
//           </div>

//           <h1 className="text-6xl md:text-7xl font-bold text-white tracking-tighter mb-6">
//             Precision Engineered<br />
//             for Indian Railways
//           </h1>

//           <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
//             Delivering reliable, indigenous railway electronics that power the future of mobility.
//           </p>

//           <div className="mt-10 flex justify-center gap-4">
//             <a href="#mission" className="px-8 py-4 bg-[#00b0b9] hover:bg-[#0097a2] text-white rounded-full font-medium transition-all active:scale-95">
//               Our Mission
//             </a>
//             <a href="#expertise" className="px-8 py-4 border border-white/60 hover:border-white text-white rounded-full font-medium transition-all">
//               Explore Expertise
//             </a>
//           </div>
//         </div>

//         <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
//           <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-9-9m0 0L5 14" />
//           </svg>
//         </div>
//       </section>

//       {/* Introduction */}
//       <section className="max-w-5xl mx-auto px-6 py-24">
//         <div className="max-w-3xl">
//           <p className="text-2xl leading-relaxed text-gray-700">
//             Vardaan Electronics Industries Pvt. Ltd. is a rapidly growing ISO 9001:2015 certified manufacturer 
//             of advanced electronic systems for Rolling Stock and Railway Infrastructure.
//           </p>
//         </div>
//       </section>

//       {/* Mission & Vision */}
//       <section id="mission" className="bg-gray-50 py-24">
//         <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          
//           <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 group">
//             <div className="h-1 w-16 bg-[#00b0b9] rounded mb-8 group-hover:w-24 transition-all" />
//             <h2 className="text-4xl font-semibold text-[#0f2a4e] mb-6">Our Mission</h2>
//             <p className="text-lg text-gray-600 leading-relaxed">
//               To design and manufacture world-class, reliable railway electronic systems that enhance passenger safety, 
//               operational efficiency, and comfort while supporting India's vision of <span className="font-medium text-[#00b0b9]">Atmanirbhar Bharat</span>.
//             </p>
//           </div>

//           <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 group">
//             <div className="h-1 w-16 bg-[#1a3a6b] rounded mb-8 group-hover:w-24 transition-all" />
//             <h2 className="text-4xl font-semibold text-[#0f2a4e] mb-6">Our Vision</h2>
//             <p className="text-lg text-gray-600 leading-relaxed">
//               To become the most trusted indigenous manufacturer of integrated railway electronics in India, 
//               setting global standards in quality, innovation, and reliability.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Expertise Section */}
//       <section id="expertise" className="py-24 bg-white">
//         <div className="max-w-5xl mx-auto px-6">
//           <h2 className="text-4xl font-bold text-center text-[#0f2a4e] mb-16">Core Expertise</h2>

//           <div className="grid md:grid-cols-2 gap-8">
//             {[
//               {
//                 title: "Public Address Systems",
//                 desc: "High-intelligibility audio systems with emergency announcement priority and multi-zone control."
//               },
//               {
//                 title: "Passenger Information Systems",
//                 desc: "Real-time dynamic LED and TFT displays delivering accurate journey information."
//               },
//               {
//                 title: "Integrated Platform Information Systems",
//                 desc: "Advanced IPIS solutions providing live train status and platform management."
//               },
//               {
//                 title: "CCTV Surveillance Solutions",
//                 desc: "Rugged, high-definition video surveillance systems engineered for harsh railway conditions."
//               }
//             ].map((item, index) => (
//               <div 
//                 key={index}
//                 className="group p-8 border border-gray-100 hover:border-[#00b0b9] rounded-3xl transition-all hover:-translate-y-1"
//               >
//                 <div className="text-[#00b0b9] text-4xl mb-6 opacity-80 group-hover:opacity-100 transition-all">◉</div>
//                 <h3 className="text-2xl font-semibold mb-4 text-[#0f2a4e]">{item.title}</h3>
//                 <p className="text-gray-600 leading-relaxed">{item.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Values Bar */}
//       <section className="bg-[#0f2a4e] py-16 text-white">
//         <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center">
//           <div>
//             <div className="text-5xl font-light mb-4 text-[#00b0b9]">01</div>
//             <h4 className="text-xl font-medium mb-2">Make in India</h4>
//             <p className="text-gray-400">Proudly designed and manufactured in India</p>
//           </div>
//           <div>
//             <div className="text-5xl font-light mb-4 text-[#00b0b9]">02</div>
//             <h4 className="text-xl font-medium mb-2">Reliability First</h4>
//             <p className="text-gray-400">Built to withstand extreme railway environments</p>
//           </div>
//           <div>
//             <div className="text-5xl font-light mb-4 text-[#00b0b9]">03</div>
//             <h4 className="text-xl font-medium mb-2">Customer Centric</h4>
//             <p className="text-gray-400">From concept to after-sales support</p>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }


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