// "use client";

// import { useState, useEffect } from "react";
// import Image from "next/image";
// import Link from "next/link";

// // ─── Constants & Assets ──────────────────────────────────────────────────────

// const SLIDE_IMAGES = [
//   "/resources/home_slide/1.jpg",
//   "/resources/home_slide/2.jpg",
//   "/resources/home_slide/3.jpg",
//   "/resources/home_slide/4.jpg",
//   "/resources/home_slide/5.jpg",
//   "/resources/home_slide/6.jpg",
//   // "/resources/home_slide/7.jpg",
// ];

// // Curate marquee images (handling specific filenames like "2 (1).png" and "17 (2).png")
// const productMarqueeImages = [
//   ...Array.from({ length: 58 }, (_, i) => {
//     const num = i + 1;
//     if (num === 2) return "/resources/product_images/2 (1).png";
//     if (num === 17) return "/resources/product_images/17 (2).png";
//     return `/resources/product_images/${num}.png`;
//   }),
//   "/resources/pa/Emergency_Push_Button.png",
//   "/resources/pa/Driver_Desk.png",
//   "/resources/pa/Main_Processing_unit.png",
//   "/resources/pa/Emergency_talk_back_unit.png",
// ];

// // ─── Main Component ──────────────────────────────────────────────────────────

// export default function Home() {
//   const [currentSlide, setCurrentSlide] = useState(0);

//   // Auto-advance slide carousel
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % SLIDE_IMAGES.length);
//     }, 4500);
//     return () => clearInterval(timer);
//   }, []);

//   const nextSlide = () => {
//     setCurrentSlide((prev) => (prev + 1) % SLIDE_IMAGES.length);
//   };

//   const prevSlide = () => {
//     setCurrentSlide((prev) => (prev - 1 + SLIDE_IMAGES.length) % SLIDE_IMAGES.length);
//   };

//   return (
//     <div className="w-full flex flex-col font-sans bg-gray-50 text-gray-900 pb-16">
      
//       {/* ─── IMAGE SLIDER (CAROUSEL) ────────────────────────────────────────── */}
//       <section className="relative w-full  mx-auto px-4  h-[300px] sm:h-[400px] md:h-[480px] overflow-hidden  group">
//         {SLIDE_IMAGES.map((src, index) => (
//           <div
//             key={src}
//             className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
//               index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
//             }`}
//           >
//             <img
//               src={src}
//               alt={`Slide ${index + 1}`}
//               className="w-full h-full object-cover select-none"
//             />
//             {/* Elegant overlay gradient */}
//             <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
//           </div>
//         ))}

//         {/* Navigation Buttons */}
//         <button
//           onClick={prevSlide}
//           className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-[#00b0b9] text-white p-2 sm:p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md"
//           aria-label="Previous Slide"
//         >
//           <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
//           </svg>
//         </button>
//         <button
//           onClick={nextSlide}
//           className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-[#00b0b9] text-white p-2 sm:p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md"
//           aria-label="Next Slide"
//         >
//           <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
//           </svg>
//         </button>

//         {/* Indicators Dots */}
//         <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
//           {SLIDE_IMAGES.map((_, index) => (
//             <button
//               key={index}
//               onClick={() => setCurrentSlide(index)}
//               className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
//                 index === currentSlide ? "bg-[#00b0b9] w-6" : "bg-white/50 hover:bg-white"
//               }`}
//               aria-label={`Go to slide ${index + 1}`}
//             />
//           ))}
//         </div>
//       </section>

//       {/* ─── ABOUT & SCROLLING TEXT SECTION ───────────────────────────────────── */}
//      <section className="max-w-[75rem] mx-auto w-full px-3 sm:px-4 lg:px-6 mt-6 sm:mt-8 lg:mt-10">
//   <div className="bg-[#00b0b9] rounded-xl sm:rounded-2xl shadow-lg overflow-hidden text-white">
    
//     <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4 sm:gap-6 lg:gap-8 p-4 sm:p-6 lg:p-8">
      
//       {/* IMAGE SECTION */}
//       <div className="col-span-1 lg:col-span-5 flex justify-center lg:justify-start">
//         <img
//           src="/resources/company.png"
//           alt="Vardaan Electronics Building"
//           className="
//             w-full 
//             max-w-[240px] sm:max-w-[280px] md:max-w-[320px] lg:max-w-[360px]
//             rounded-xl shadow-md border border-white/10 object-cover
//           "
//         />
//       </div>

//       {/* CONTENT SECTION */}
//       <div className="col-span-1 lg:col-span-7 flex flex-col justify-center">

//         <div className="scroll-box overflow-hidden max-h-[320px] sm:max-h-[360px] lg:max-h-[420px]">
          
//           <div className="scroll-content flex flex-col gap-6 sm:gap-7 lg:gap-8">

//             {/* ABOUT */}
//             <div className="flex flex-col gap-2">
//               <h3 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
//                 <span>🏢</span> About Us
//               </h3>

//               <p className="text-xs sm:text-sm md:text-base leading-relaxed text-white/90">
//                 Vardaan Electronics Industries Pvt. Ltd. is an
//                 <strong> ISO 9001 certified </strong> company established in 2021.
//                 We specialize in IPIS, PA, PIS, infotainment systems, and CCTV solutions
//                 for Rolling Stock applications.
//               </p>
//             </div>

//             {/* VISION */}
//             <div className="flex flex-col gap-2">
//               <h3 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
//                 <span>🎯</span> Our Vision
//               </h3>

//               <p className="text-xs sm:text-sm md:text-base leading-relaxed text-white/90">
//                 To become a leading provider of integrated railway electronic systems
//                 with innovation, reliability, and customer satisfaction.
//               </p>
//             </div>

//             {/* EXPERTISE */}
//             <div className="flex flex-col gap-2">
//               <h3 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
//                 <span>🛠️</span> Our Expertise
//               </h3>

//               <ul className="text-xs sm:text-sm md:text-base space-y-1 text-white/90 list-disc list-inside">
//                 <li><strong>PA Systems:</strong> Real-time announcements.</li>
//                 <li><strong>PIS Displays:</strong> Passenger information systems.</li>
//                 <li><strong>IPIS Displays:</strong> Live train updates.</li>
//                 <li><strong>CCTV Solutions:</strong> Surveillance systems.</li>
//               </ul>
//             </div>

//             {/* DUPLICATE CONTENT FOR LOOP */}
//             <div className="flex flex-col gap-2">
//               <h3 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
//                 <span>🏢</span> About Us
//               </h3>
//               <p className="text-xs sm:text-sm md:text-base leading-relaxed text-white/90">
//                 ISO 9001 certified company specializing in railway electronic systems.
//               </p>
//             </div>

//             <div className="flex flex-col gap-2">
//               <h3 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
//                 <span>🎯</span> Our Vision
//               </h3>
//               <p className="text-xs sm:text-sm md:text-base text-white/90">
//                 Deliver smart and reliable railway communication systems.
//               </p>
//             </div>

//             <div className="flex flex-col gap-2">
//               <h3 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
//                 <span>🛠️</span> Our Expertise
//               </h3>
//               <ul className="text-xs sm:text-sm md:text-base space-y-1 text-white/90 list-disc list-inside">
//                 <li>PA Systems</li>
//                 <li>PIS Displays</li>
//                 <li>IPIS Displays</li>
//                 <li>CCTV Systems</li>
//               </ul>
//             </div>

//           </div>
//         </div>

//       </div>
//     </div>
//   </div>
// </section>

//       {/* ─── PRODUCTS STRIP (INFINITE MARQUEE) ────────────────────────────────── */}
//       <section className="w-full mt-16">
//         <div className="max-w-6xl mx-auto px-4 mb-4">
//           <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a3a6b] tracking-tight">
//             Products Showcase
//           </h2>
//         </div>

//         <div className="product-strip shadow-md">
//           <div className="scroll-track flex gap-8 items-center py-2">
//             {/* Loop through list of curated product image paths */}
//             {productMarqueeImages.map((src, i) => (
//               <img
//                 key={`p-${i}`}
//                 src={src}
//                 alt={`Product Thumbnail ${i + 1}`}
//                 className="h-28 sm:h-36 w-auto object-contain bg-white p-2 rounded-lg border border-gray-100 hover:scale-110 transition-transform duration-300"
//               />
//             ))}
//             {/* Duplicate same images to create a seamless infinite loop */}
//             {productMarqueeImages.map((src, i) => (
//               <img
//                 key={`p-dup-${i}`}
//                 src={src}
//                 alt={`Product Thumbnail Duplicate ${i + 1}`}
//                 className="h-28 sm:h-36 w-auto object-contain bg-white p-2 rounded-lg border border-gray-100 hover:scale-110 transition-transform duration-300"
//               />
//             ))}
//           </div>
//         </div>
//       </section>

//     </div>
//   );
// }
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

// ─── Constants & Assets ──────────────────────────────────────────────────────

const SLIDE_IMAGES = [
  "/resources/home_slide/1.jpg",
  "/resources/home_slide/2.jpg",
  "/resources/home_slide/3.jpg",
  "/resources/home_slide/4.jpg",
  "/resources/home_slide/5.jpg",
  "/resources/home_slide/6.jpg",
];

const productMarqueeImages = [
  ...Array.from({ length: 58 }, (_, i) => {
    const num = i + 1;
    if (num === 2) return "/resources/product_images/2 (1).png";
    if (num === 17) return "/resources/product_images/17 (2).png";
    return `/resources/product_images/${num}.png`;
  }),
  "/resources/pa/Emergency_Push_Button.png",
  "/resources/pa/Driver_Desk.png",
  "/resources/pa/Main_Processing_unit.png",
  "/resources/pa/Emergency_talk_back_unit.png",
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTab, setActiveTab] = useState<"about" | "vision" | "expertise">("about");

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDE_IMAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDE_IMAGES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDE_IMAGES.length) % SLIDE_IMAGES.length);
  };

  return (
    <div className="w-full flex flex-col font-sans bg-gray-50 text-gray-900 pb-16 antialiased">
      
      {/* ─── IMAGE SLIDER (CAROUSEL) ────────────────────────────────────────── */}
      <section className="relative w-full mx-auto px-4 h-[300px] sm:h-[400px] md:h-[480px] overflow-hidden group">
        {SLIDE_IMAGES.map((src, index) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <img
              src={src}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover select-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </div>
        ))}

        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-[#00b0b9] text-white p-2 sm:p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md"
          aria-label="Previous Slide"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-[#00b0b9] text-white p-2 sm:p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md"
          aria-label="Next Slide"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {SLIDE_IMAGES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-[#00b0b9] w-6" : "bg-white/50 hover:bg-white"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ─── NEW HIGH-END ABOUT & PILARS SECTION ───────────────────────────────────── */}
      <section className="max-w-[75rem] mx-auto w-full px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16 lg:mt-20">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/50 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          {/* IMAGE BLOCK WITH MODERN LAYERING */}
          <div className="col-span-1 lg:col-span-5 relative bg-slate-900 min-h-[280px] sm:min-h-[340px] lg:min-h-full overflow-hidden">
            <img
              src="/resources/company.png"
              alt="Vardaan Electronics Building"
              className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-85 hover:scale-105 hover:mix-blend-normal transition-all duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-slate-900/20 lg:to-white/10" />
            
            {/* Visual Trust Indicator Overlay */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl text-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#00b0b9]">Quality Standards</p>
              <p className="text-sm font-medium text-white/90 mt-0.5">ISO 9001 Certified System Integration</p>
            </div>
          </div>

          {/* INTERACTIVE CONTENT SYSTEM */}
          <div className="col-span-1 lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <div className="flex flex-col gap-1 mb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-[#00b0b9]">Corporate Profile</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Vardaan Electronics Industries</h2>
              </div>

              {/* Navigation Interface Tabs */}
              <div className="flex border-b border-gray-200 relative mb-8">
                {(["about", "vision", "expertise"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3.5 px-4 text-sm font-semibold capitalize transition-all duration-300 relative -mb-px tracking-wide ${
                      activeTab === tab 
                        ? "text-[#00b0b9] font-bold" 
                        : "text-gray-500 hover:text-gray-900"
                    }`}
                  >
                    {tab === "about" ? "About Us" : tab === "vision" ? "Our Vision" : "Our Expertise"}
                    {activeTab === tab && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00b0b9] rounded-full transition-all duration-300" />
                    )}
                  </button>
                ))}
              </div>

              {/* Render Tab Contents smoothly */}
              <div className="min-h-[180px] sm:min-h-[160px] transition-all duration-300">
                {activeTab === "about" && (
                  <div className="animate-fadeIn space-y-4">
                    <p className="text-sm sm:text-base leading-relaxed text-gray-600">
                      Vardaan Electronics Industries Pvt. Ltd. is an <strong className="text-slate-900 font-semibold">ISO 9001 certified</strong> company established in 2021. We specialize in engineering high-reliability systems for modernization.
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed text-gray-600">
                      Our systems are designed strictly for integrated applications including IPIS, PA, PIS, infotainment layouts, and end-to-end CCTV hardware solutions for Rolling Stock infrastructure.
                    </p>
                  </div>
                )}

                {activeTab === "vision" && (
                  <div className="animate-fadeIn">
                    <p className="text-sm sm:text-base leading-relaxed text-gray-600">
                      To become a globally acknowledged, leading provider of integrated railway electronic systems. We achieve this architecture by driving constant product innovation, uncompromising engineering reliability, and long-term customer satisfaction metrics.
                    </p>
                  </div>
                )}

                {activeTab === "expertise" && (
                  <div className="animate-fadeIn grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { title: "PA Systems", desc: "Real-time, ultra-clear public announcements." },
                      { title: "PIS Displays", desc: "High-density passenger information systems." },
                      { title: "IPIS Displays", desc: "Live structural train scheduling updates." },
                      { title: "CCTV Solutions", desc: "High-definition intelligence & surveillance." }
                    ].map((item, idx) => (
                      <div key={idx} className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00b0b9] mt-2 shrink-0" />
                        <div>
                          <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                          <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Micro Call-to-action Anchor */}
            <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
              <p className="text-xs text-gray-400 font-medium">Established 2021 • Infrastructure Grade</p>
              <Link href="/about" className="text-xs sm:text-sm font-bold text-[#00b0b9] hover:text-[#05969e] inline-flex items-center gap-1.5 transition-colors group">
                Learn More About Our Operations
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ─── PRODUCTS STRIP (INFINITE MARQUEE) ────────────────────────────────── */}
      <section className="w-full mt-20 lg:mt-24">
        <div className="max-w-[75rem] mx-auto px-4 sm:px-6 lg:px-8 mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#00b0b9]">Product Lineup</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
            Featured Systems Showcase
          </h2>
        </div>

        <div className="product-strip shadow-sm bg-white border-y border-gray-100 py-4">
          <div className="scroll-track flex gap-8 items-center">
            {productMarqueeImages.map((src, i) => (
              <img
                key={`p-${i}`}
                src={src}
                alt={`Product Thumbnail ${i + 1}`}
                className="h-20 sm:h-24 w-auto object-contain bg-white px-4 py-2 rounded-xl border border-gray-100 hover:scale-105 hover:shadow-md transition-all duration-300"
              />
            ))}
            {productMarqueeImages.map((src, i) => (
              <img
                key={`p-dup-${i}`}
                src={src}
                alt={`Product Thumbnail Duplicate ${i + 1}`}
                className="h-20 sm:h-24 w-auto object-contain bg-white px-4 py-2 rounded-xl border border-gray-100 hover:scale-105 hover:shadow-md transition-all duration-300"
              />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}