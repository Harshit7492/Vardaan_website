

// // "use client";

// // import React, { useEffect, useState, useRef } from "react";

// // const PRODUCTS = [
// //   {
// //     name: "LCD Display (10 inch)",
// //     image: "/resources/pis/PIS1.png",
// //     desc: "Compact high-resolution LCD panels designed for rolling stock passenger cabins, offering clear route diagrams, current speeds, and terminal statuses.",
// //     features: ["10-inch high-res display", "Auto-brightness adjustment", "Vibration resistant"],
// //     tech: "LCD Technology"
// //   },
// //   {
// //     name: "TFT Cabin Display",
// //     image: "/resources/pis/PIS5.png",
// //     desc: "Wide-aspect active-matrix TFT screens offering high contrast ratios, wide viewing angles, and rich multimedia playback capability for modern railway coaches.",
// //     features: ["Wide viewing angle", "High contrast ratio", "Multimedia capable"],
// //     tech: "TFT Active Matrix"
// //   },
// //   {
// //     name: "Single-Sided LED Display Unit",
// //     image: "/resources/pis/PIS6.png",
// //     desc: "Ultra-bright amber/red single-sided dot-matrix displays tailored for indoor compartments, communicating upcoming stations and delays clearly.",
// //     features: ["Ultra-bright LEDs", "Energy efficient", "Long operational life"],
// //     tech: "LED Dot Matrix"
// //   },
// //   {
// //     name: "Double-Sided LED Display Unit",
// //     image: "/resources/pis/PIS7.png",
// //     desc: "Bidirectional dot-matrix display hung centrally within the coach pathway to ensure high-visibility information from both ends of the vehicle.",
// //     features: ["Bidirectional viewing", "Central mounting", "High visibility"],
// //     tech: "LED Dot Matrix"
// //   },
// //   {
// //     name: "Destination Indicator",
// //     image: "/resources/product_images/5.png",
// //     desc: "Extremely high-luminance outdoor LED marquee placed on the train's front and sides to inform platform passengers of train numbers, destinations, and routes.",
// //     features: ["High luminance", "Weather resistant", "Multi-line display"],
// //     tech: "High-Brightness LED"
// //   },
// // ];

// // const FEATURES = [
// //   {
// //     title: "Real-Time Updates",
// //     description: "GPS-synchronized automatic station announcements and schedule updates",
// //     icon: "M12 8v4l3 3M12 2a10 10 0 100 20 10 10 0 000-20z"
// //   },
// //   {
// //     title: "Auto-Brightness",
// //     description: "Dynamic ambient light sensors adjust display intensity for optimal visibility",
// //     icon: "M3 12h1m8-9v1m8 8h1M5 5l1 1m12-1l-1 1M5 19l1-1m12 1l-1-1"
// //   },
// //   {
// //     title: "Vibration Resistant",
// //     description: "Engineered with anti-vibration components for harsh railway environments",
// //     icon: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707"
// //   },
// //   {
// //     title: "Multi-Language Support",
// //     description: "Display information in multiple regional languages for passenger convenience",
// //     icon: "M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
// //   },
// // ];

// // // const STATS = [
// // //   { value: "10,000+", label: "Displays Deployed" },
// // //   { value: "98%", label: "Passenger Satisfaction" },
// // //   { value: "24/7", label: "Remote Monitoring" },
// // //   { value: "15+", label: "Years of Innovation" },
// // // ];

// // export default function PassengerInformationSystemPage() {
// //   const [animate, setAnimate] = useState(false);
// //   const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
// //   const statsRef = useRef<HTMLDivElement>(null);
// //   const [statsAnimate, setStatsAnimate] = useState(false);

// //   useEffect(() => {
// //     setAnimate(true);
    
// //     const observer = new IntersectionObserver(
// //       (entries) => {
// //         entries.forEach((entry) => {
// //           if (entry.isIntersecting) {
// //             setStatsAnimate(true);
// //           }
// //         });
// //       },
// //       { threshold: 0.3 }
// //     );

// //     if (statsRef.current) {
// //       observer.observe(statsRef.current);
// //     }

// //     return () => observer.disconnect();
// //   }, []);

// //   return (
// //     <div className="min-h-screen bg-white font-sans overflow-x-hidden">
      
// //       {/* Hero Section */}
// //       <section className="relative bg-gradient-to-br from-[#0f2a4e] via-[#1a3a6b] to-[#0da89e] text-white overflow-hidden">
// //         {/* Animated background elements */}
// //         <div className="absolute inset-0 overflow-hidden">
// //           <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-white/5 animate-pulse"></div>
// //           <div className="absolute bottom-20 left-20 w-80 h-80 rounded-full bg-white/5 animate-pulse delay-1000"></div>
// //           <div className="absolute top-1/2 left-1/3 w-96 h-96 rounded-full bg-white/5 animate-pulse delay-700"></div>
// //         </div>
        
// //         <div className="relative mx-auto px-6 py-20 md:py-28 lg:py-32">
// //           <div className={`text-center transition-all duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
// //             <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full mb-6">
// //               <span className="w-2 h-2 bg-[#0da89e] rounded-full animate-pulse"></span>
// //               <span className="text-xs font-semibold uppercase tracking-wider">Rolling Stock Display Solutions</span>
// //             </div>
            
// //             <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
// //               Passenger Information<br />Systems
// //             </h1>
            
// //             <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
// //               Advanced display solutions delivering real-time travel information for modern railway coaches
// //             </p>
// //           </div>
// //         </div>
        
// //         {/* Wave separator */}
// //         <div className="absolute bottom-0 left-0 right-0">
// //           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" fill="white" className="w-full">
// //             <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
// //           </svg>
// //         </div>
// //       </section>

// //       {/* Stats Section */}
// //       {/* <section ref={statsRef} className="py-16 bg-white border-b border-gray-100">
// //         <div className="max-w-7xl mx-auto px-6">
// //           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
// //             {STATS.map((stat, idx) => (
// //               <div
// //                 key={idx}
// //                 className={`text-center transition-all duration-700 transform ${
// //                   statsAnimate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
// //                 }`}
// //                 style={{ transitionDelay: `${idx * 150}ms` }}
// //               >
// //                 <div className="text-3xl md:text-4xl font-bold text-[#0da89e] mb-2">{stat.value}</div>
// //                 <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section> */}

// //       {/* Introduction Section */}
// //       <section className="py-16 bg-gray-50">
// //         <div className=" mx-auto px-6">
// //           <div className={`text-center transition-all duration-700 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
// //             <span className="text-[#0da89e] text-sm font-semibold tracking-wider uppercase">Overview</span>
// //             <h2 className="text-2xl md:text-3xl font-bold text-[#212261] mt-2 mb-6">
// //               Real-Time Information for Smarter Journeys
// //             </h2>
// //             <div className="w-20 h-1 bg-[#0da89e] mx-auto mb-8 rounded-full"></div>
// //             <p className="text-gray-600 text-base md:text-lg leading-relaxed">
// //               Vardaan Electronics manufactures reliable Passenger Information Systems (PIS) ensuring highly visible, 
// //               real-time schedule information. Built with anti-vibration components and dynamic auto-brightness adjustments, 
// //               our displays withstand severe outdoor climates and coach vibrations.
// //             </p>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Key Features Section */}
// //       <section className="py-20 bg-white">
// //         <div className=" mx-auto px-6">
// //           <div className="text-center mb-12">
// //             <span className="text-[#0da89e] text-sm font-semibold tracking-wider uppercase">Why Choose Us</span>
// //             <h2 className="text-3xl md:text-4xl font-bold text-[#212261] mt-2 mb-4">
// //               Engineered for Excellence
// //             </h2>
// //             <p className="text-gray-600 max-w-2xl mx-auto">
// //               Our PIS solutions are designed to deliver accurate, timely information in the most demanding conditions
// //             </p>
// //             <div className="w-20 h-1 bg-[#0da89e] mx-auto mt-6 rounded-full"></div>
// //           </div>

// //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
// //             {FEATURES.map((feature, idx) => (
// //               <div
// //                 key={idx}
// //                 className={`text-center p-6 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
// //                   animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
// //                 }`}
// //                 style={{ transitionDelay: `${idx * 100}ms` }}
// //               >
// //                 <div className="w-14 h-14 bg-[#0da89e]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
// //                   <svg className="w-7 h-7 text-[#0da89e]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
// //                     <path strokeLinecap="round" strokeLinejoin="round" d={feature.icon} />
// //                   </svg>
// //                 </div>
// //                 <h3 className="text-lg font-bold text-[#212261] mb-2">{feature.title}</h3>
// //                 <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Product Grid Section */}
// //       <section className="py-20 bg-gray-50">
// //         <div className=" mx-auto px-6">
// //           <div className="text-center mb-12">
// //             <span className="text-[#0da89e] text-sm font-semibold tracking-wider uppercase">Product Range</span>
// //             <h2 className="text-3xl md:text-4xl font-bold text-[#212261] mt-2 mb-4">
// //               Complete PIS Portfolio
// //             </h2>
// //             <p className="text-gray-600 max-w-2xl mx-auto">
// //               From LCD displays to high-brightness LED indicators — every solution for modern rolling stock
// //             </p>
// //             <div className="w-20 h-1 bg-[#0da89e] mx-auto mt-6 rounded-full"></div>
// //           </div>

// //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// //             {PRODUCTS.map((prod, index) => (
// //               <div
// //                 key={prod.name}
// //                 className={`group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
// //                   animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
// //                 }`}
// //                 style={{ transitionDelay: `${index * 100}ms` }}
// //                 onMouseEnter={() => setHoveredIndex(index)}
// //                 onMouseLeave={() => setHoveredIndex(null)}
// //               >
// //                 {/* Image Container */}
// //                 <div className="relative h-56 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
// //                   <img
// //                     src={prod.image}
// //                     alt={prod.name}
// //                     className={`w-full h-full object-contain p-6 transition-all duration-500 ${
// //                       hoveredIndex === index ? "scale-110" : "scale-100"
// //                     }`}
// //                   />
// //                   <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
// //                   {/* Tech Badge */}
// //                   <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 shadow-md">
// //                     <span className="text-xs font-semibold text-[#212261]">{prod.tech}</span>
// //                   </div>
// //                 </div>

// //                 {/* Content */}
// //                 <div className="p-6">
// //                   <h3 className="text-xl font-bold text-[#212261] mb-3 group-hover:text-[#0da89e] transition-colors">
// //                     {prod.name}
// //                   </h3>
// //                   <p className="text-gray-600 text-sm leading-relaxed mb-4">
// //                     {prod.desc}
// //                   </p>
                  
// //                   {/* Features */}
// //                   <div className="pt-4 border-t border-gray-100">
// //                     <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Key Features</p>
// //                     <div className="flex flex-wrap gap-2">
// //                       {prod.features.map((feature, idx) => (
// //                         <span
// //                           key={idx}
// //                           className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
// //                         >
// //                           {feature}
// //                         </span>
// //                       ))}
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Technical Specifications Section */}
// //       <section className="py-16 bg-white">
// //         <div className=" mx-auto px-6">
// //           <div className="text-center mb-12">
// //             <span className="text-[#0da89e] text-sm font-semibold tracking-wider uppercase">Technical Excellence</span>
// //             <h2 className="text-2xl md:text-3xl font-bold text-[#212261] mt-2 mb-4">
// //               Built to Railway Standards
// //             </h2>
// //             <div className="w-20 h-1 bg-[#0da89e] mx-auto rounded-full"></div>
// //           </div>

// //           <div className="grid md:grid-cols-3 gap-8">
// //             {[
// //               {
// //                 title: "Environmental Compliance",
// //                 specs: ["IP65 Rating", "-20°C to 70°C Operating", "Humidity Resistant"],
// //               },
// //               {
// //                 title: "Display Technology",
// //                 specs: ["High Brightness (1000+ nits)", "178° Viewing Angle", "Anti-Glare Coating"],
// //               },
// //               {
// //                 title: "Connectivity",
// //                 specs: ["RS485/422 Interface", "GPS Synchronized", "Remote Diagnostics"],
// //               },
// //             ].map((category, idx) => (
// //               <div key={idx} className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-all">
// //                 <h3 className="text-lg font-bold text-[#212261] mb-4">{category.title}</h3>
// //                 <ul className="space-y-2">
// //                   {category.specs.map((spec, specIdx) => (
// //                     <li key={specIdx} className="flex items-center gap-2 text-sm text-gray-600">
// //                       <span className="w-1.5 h-1.5 bg-[#0da89e] rounded-full"></span>
// //                       {spec}
// //                     </li>
// //                   ))}
// //                 </ul>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Trust & Compliance Section */}
// //       <section className="py-16 bg-gradient-to-r from-[#0f2a4e] to-[#1a3a6b] text-white">
// //         <div className=" mx-auto px-6 text-center">
// //           <span className="text-[#0da89e] text-sm font-semibold tracking-wider uppercase">Quality Assurance</span>
// //           <h2 className="text-2xl md:text-3xl font-bold mt-2 mb-6">
// //             Certified & Compliant
// //           </h2>
// //           <div className="flex flex-wrap justify-center gap-4">
// //             {["ISO 9001:2015", "RDSO Approved", "IRIS Certified", "Make in India", "Railway Board Compliant"].map((cert, idx) => (
// //               <span key={idx} className="px-4 py-2 bg-white/10 rounded-lg text-sm font-medium backdrop-blur-sm">
// //                 {cert}
// //               </span>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* CTA Section */}
    
// //     </div>
// //   );
// // }

// "use client";

// import React, { useEffect, useState, useRef } from "react";

// const PRODUCTS = [
//   {
//     name: "LCD Display (10 inch)",
//     image: "/resources/pis/PIS1.png",
//     desc: "Compact high-resolution LCD panels designed for rolling stock passenger cabins, offering clear route diagrams, current speeds, and terminal statuses.",
//     features: ["10-inch high-res display", "Auto-brightness adjustment", "Vibration resistant"],
//     tech: "LCD Technology"
//   },
//   {
//     name: "TFT Cabin Display",
//     image: "/resources/pis/PIS5.png",
//     desc: "Wide-aspect active-matrix TFT screens offering high contrast ratios, wide viewing angles, and rich multimedia playback capability for modern railway coaches.",
//     features: ["Wide viewing angle", "High contrast ratio", "Multimedia capable"],
//     tech: "TFT Active Matrix"
//   },
//   {
//     name: "Single-Sided LED Display Unit",
//     image: "/resources/pis/PIS6.png",
//     desc: "Ultra-bright amber/red single-sided dot-matrix displays tailored for indoor compartments, communicating upcoming stations and delays clearly.",
//     features: ["Ultra-bright LEDs", "Energy efficient", "Long operational life"],
//     tech: "LED Dot Matrix"
//   },
//   {
//     name: "Double-Sided LED Display Unit",
//     image: "/resources/pis/PIS7.png",
//     desc: "Bidirectional dot-matrix display hung centrally within the coach pathway to ensure high-visibility information from both ends of the vehicle.",
//     features: ["Bidirectional viewing", "Central mounting", "High visibility"],
//     tech: "LED Dot Matrix"
//   },
//   {
//     name: "Destination Indicator",
//     image: "/resources/product_images/5.png",
//     desc: "Extremely high-luminance outdoor LED marquee placed on the train's front and sides to inform platform passengers of train numbers, destinations, and routes.",
//     features: ["High luminance", "Weather resistant", "Multi-line display"],
//     tech: "High-Brightness LED"
//   },
// ];

// const FEATURES = [
//   {
//     title: "Real-Time Updates",
//     description: "GPS-synchronized automatic station announcements and schedule updates",
//     icon: "M12 8v4l3 3M12 2a10 10 0 100 20 10 10 0 000-20z"
//   },
//   {
//     title: "Auto-Brightness",
//     description: "Dynamic ambient light sensors adjust display intensity for optimal visibility",
//     icon: "M3 12h1m8-9v1m8 8h1M5 5l1 1m12-1l-1 1M5 19l1-1m12 1l-1-1"
//   },
//   {
//     title: "Vibration Resistant",
//     description: "Engineered with anti-vibration components for harsh railway environments",
//     icon: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707"
//   },
//   {
//     title: "Multi-Language Support",
//     description: "Display information in multiple regional languages for passenger convenience",
//     icon: "M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
//   },
// ];



// export default function PassengerInformationSystemPage() {
//   const [animate, setAnimate] = useState(false);
//   const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
//   const statsRef = useRef<HTMLDivElement>(null);
//   const [statsAnimate, setStatsAnimate] = useState(false);

//   useEffect(() => {
//     setAnimate(true);
    
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setStatsAnimate(true);
//           }
//         });
//       },
//       { threshold: 0.1 }
//     );

//     if (statsRef.current) {
//       observer.observe(statsRef.current);
//     }

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <div className="min-h-screen bg-[#fbfbfa] text-[#111111] font-sans antialiased selection:bg-neutral-200">
      
//       {/* Hero Section - Left Aligned with Brand Color Gradient Accent */}
//       <section className="relative bg-white border-b border-neutral-200/80 overflow-hidden py-24 lg:py-36">
//         <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{
//           backgroundImage: `radial-gradient(circle at 1px 1px, black 1px, transparent 0)`,
//           backgroundSize: '24px 24px'
//         }} />
        
//         <div className=" mx-auto px-6 relative z-10">
//           <div className={`text-left max-w-4xl transition-all cubic-bezier(0.16, 1, 0.3, 1) duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
//             <div className="inline-flex items-center gap-3 border border-neutral-200 bg-[#fbfbfa] px-4 py-1.5 rounded-full mb-8">
//               <span className="w-1.5 h-1.5 bg-[#0da89e] rounded-full animate-pulse" />
//               <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#0da89e]">
//                 Vardaan Electronics
//               </span>
//             </div>
            
//             <h1 className="text-4xl sm:text-6xl font-light tracking-tight text-[#212261] leading-[1.1] mb-8">
//               Passenger Information <br />
//               <span className="font-serif italic font-normal text-[#0da89e]">Systems Portfolio</span>
//             </h1>
            
//             <p className="text-neutral-500 text-base sm:text-lg font-light leading-relaxed max-w-2xl">
//               Advanced rolling stock communication architectures integrating ruggedized hardware panels with smart management software for real-time route tracking.
//             </p>
//           </div>
//         </div>
//       </section>

      

//       {/* Narrative Section - Asymmetric Column with Fine Top Borders */}
//       <section className="py-20 lg:py-32 bg-white border-b border-neutral-200/80">
//         <div className=" mx-auto px-6">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
//             <div className="lg:col-span-4 sticky top-8 pt-6 border-t-2 border-[#0da89e]">
//               <span className="text-xs font-bold tracking-[0.3em] uppercase text-neutral-400 block mb-3">Architectural Philosophy</span>
//               <h2 className="text-3xl font-light tracking-tight text-[#212261]">
//                 Smarter Transit Environments
//               </h2>
//             </div>
//             <div className="lg:col-span-8 pt-6 lg:border-t lg:border-neutral-200">
//               <p className="text-neutral-500 text-base sm:text-lg font-light leading-relaxed">
//                 Vardaan Electronics builds industrial, high-visibility Passenger Information Systems configured explicitly for modern transit ecosystems. Using premium components resistant to intense mechanical vibration, combined with custom dynamic photo-sensors, our physical modules operate fluidly through extreme thermal variances and volatile background illumination levels.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Key Features Section - Grid Framework */}
//       <section className="py-24 bg-[#fbfbfa] border-b border-neutral-200/80">
//         <div className=" mx-auto px-6">
//           <div className="text-left mb-16 pt-6 border-t-2 border-[#0da89e] max-w-sm">
//             <span className="text-xs font-bold tracking-[0.3em] uppercase text-neutral-400 block mb-2">Excellence Manifest Pack</span>
//             <h2 className="text-3xl font-light text-[#212261] tracking-tight">Engineered Infrastructure Core</h2>
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-200/60 border border-neutral-200/60">
//             {FEATURES.map((feature, idx) => (
//               <div
//                 key={idx}
//                 className="bg-white p-8 group hover:bg-[#f4f4f2] transition-colors duration-300 text-left"
//               >
//                 <div className="w-10 h-10 border border-neutral-200 bg-[#fbfbfa] rounded-sm flex items-center justify-center mb-6 group-hover:border-[#0da89e] transition-colors">
//                   <svg className="w-4 h-4 text-[#212261] group-hover:text-[#0da89e] transition-colors" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" d={feature.icon} />
//                   </svg>
//                 </div>
//                 <h3 className="text-base font-medium text-[#212261] mb-2">{feature.title}</h3>
//                 <p className="text-xs text-neutral-400 font-light leading-relaxed">{feature.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Product Range - Dynamic Left/Right Alternating Cases */}
//       <section className="py-24 bg-white border-b border-neutral-200/80">
//         <div className=" mx-auto px-6">
//           <div className="text-left mb-24 pt-6 border-t-2 border-[#212261] max-w-sm">
//             <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#0da89e] block mb-2">Deployment Range</span>
//             <h2 className="text-3xl font-light text-[#212261] tracking-tight">Complete Hardware Infrastructure</h2>
//           </div>

//           <div className="space-y-24 lg:space-y-40">
//             {PRODUCTS.map((prod, index) => {
//               const isEven = index % 2 === 0;
//               return (
//                 <div 
//                   key={prod.name}
//                   className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
//                 >
//                   {/* Image Block - Swaps Left / Right based on index */}
//                   <div className={`lg:col-span-6 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
//                     <div className="relative h-80 sm:h-96 bg-[#fbfbfa] border border-neutral-200/80 rounded-sm flex items-center justify-center p-8 overflow-hidden group">
//                       <img
//                         src={prod.image}
//                         alt={prod.name}
//                         className="w-full h-full object-contain filter drop-shadow-sm transition-transform cubic-bezier(0.16, 1, 0.3, 1) duration-700 group-hover:scale-105"
//                       />
//                       <div className="absolute top-4 left-4 bg-white border border-neutral-200 px-2 py-0.5 rounded-sm">
//                         <span className="text-[10px] font-bold tracking-wider uppercase text-[#212261]">{prod.tech}</span>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Content Block - Fills remaining side */}
//                   <div className={`lg:col-span-6 text-left ${isEven ? "lg:order-2" : "lg:order-1"}`}>
//                     <h3 className="text-2xl font-light text-[#212261] tracking-tight mb-4 group-hover:text-[#0da89e] transition-colors">
//                       {prod.name}
//                     </h3>
//                     <p className="text-sm text-neutral-400 font-light leading-relaxed mb-8 max-w-xl">
//                       {prod.desc}
//                     </p>
                    
//                     <div className="pt-6 border-t border-neutral-200/60 max-w-xl">
//                       <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-3">Key Performance Vectors</span>
//                       <div className="flex flex-wrap gap-2">
//                         {prod.features.map((feature, idx) => (
//                           <span
//                             key={idx}
//                             className="inline-block px-2.5 py-1 bg-[#f4f4f2] border border-neutral-200 text-neutral-600 font-mono text-[10px] rounded-sm hover:border-[#0da89e] transition-colors"
//                           >
//                             {feature}
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* Technical Matrix Section */}
//       <section className="py-24 bg-[#f4f4f2] border-b border-neutral-200/80">
//         <div className=" mx-auto px-6">
//           <div className="text-left mb-16 pt-6 border-t-2 border-[#0da89e] max-w-md">
//             <span className="text-xs font-bold tracking-[0.3em] uppercase text-neutral-400 block mb-2">Technical Matrix</span>
//             <h2 className="text-3xl font-light text-[#212261] tracking-tight">Railway Topology Compliance Standards</h2>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-neutral-200 border border-neutral-200">
//             {[
//               {
//                 title: "Environmental Compliance",
//                 specs: ["IP65 Ingress Standard Profile", "-20°C to +70°C Thermal Envelope", "Advanced Climate Moisture Matrix"],
//               },
//               {
//                 title: "Display Technology",
//                 specs: ["High Luminance Core (1000+ nits)", "178° Polar Ultra-Wide Viewing Angle", "Anti-Reflective Optical Overlay"],
//               },
//               {
//                 title: "Inter-Connectivity Matrix",
//                 specs: ["RS485 / RS422 Serial Interfaces", "Real-time Autonomous GPS Sync Network", "Remote Diagnostic Portals"],
//               },
//             ].map((category, idx) => (
//               <div key={idx} className="bg-white p-8 sm:p-10 text-left relative group">
//                 <div className="absolute top-0 left-0 w-full h-[2px] bg-neutral-200 group-hover:bg-[#0da89e] transition-colors" />
//                 <h3 className="text-base font-medium text-[#212261] mb-6 tracking-tight">{category.title}</h3>
//                 <ul className="space-y-3">
//                   {category.specs.map((spec, specIdx) => (
//                     <li key={specIdx} className="flex items-center gap-3 text-xs text-neutral-400 font-light">
//                       <span className="w-1 h-1 bg-[#0da89e] rounded-full" />
//                       {spec}
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Certification Trust Matrix Banner */}
//       <section className="py-20 bg-neutral-950 text-white">
//         <div className=" mx-auto px-6 text-left">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
//             <div className="lg:col-span-4 pt-6 border-t border-neutral-800">
//               <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-[#0da89e] block mb-2">Enterprise Endorsements</span>
//               <h2 className="text-xl sm:text-2xl font-light tracking-tight text-neutral-200">
//                 System Operational Certifications
//               </h2>
//             </div>
//             <div className="lg:col-span-8">
//               <div className="flex flex-wrap gap-2 lg:justify-end">
//                 {["ISO 9001:2015 Framework", "RDSO Infrastructure Approved", "IRIS Certified System Core", "Make In India Enterprise", "Railway Board Code Compliant"].map((cert, idx) => (
//                   <span key={idx} className="px-4 py-2 border border-neutral-800 bg-neutral-900 text-neutral-300 text-xs tracking-wide rounded-sm font-light hover:border-[#0da89e] transition-colors">
//                     {cert}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//     </div>
//   );
// }


"use client";

import React, { useEffect, useState } from "react";

const PRODUCTS = [
  {
    name: "LCD Display (10 inch)",
    image: "/resources/pis/pisdisplayboard.png",
    desc: "Compact high-resolution LCD panels designed for rolling stock passenger cabins, offering clear route diagrams, current speeds, and terminal statuses.",
    features: ["10-inch high-res display", "Auto-brightness adjustment", "Vibration resistant"],
    tech: "LCD Technology"
  },
  {
    name: "TFT Cabin Display",
    image: "/resources/pis/TFT_Cabin_Display.jpeg",
    desc: "Wide-aspect active-matrix TFT screens offering high contrast ratios, wide viewing angles, and rich multimedia playback capability for modern railway coaches.",
    features: ["Wide viewing angle", "High contrast ratio", "Multimedia capable"],
    tech: "TFT Active Matrix"
  },
  {
    name: "Single-Sided LED Display Unit",
    image: "/resources/pis/Single-sided_LED_display.jpeg",
    desc: "Ultra-bright amber/red single-sided dot-matrix displays tailored for indoor compartments, communicating upcoming stations and delays clearly.",
    features: ["Ultra-bright LEDs", "Energy efficient", "Long operational life"],
    tech: "LED Dot Matrix"
  },
  {
    name: "Double-Sided LED Display Unit",
    image: "/resources/pis/Double-Sided_LED.jpeg",
    desc: "Bidirectional dot-matrix display hung centrally within the coach pathway to ensure high-visibility information from both ends of the vehicle.",
    features: ["Bidirectional viewing", "Central mounting", "High visibility"],
    tech: "LED Dot Matrix"
  },
  {
    name: "Destination Indicator",
    image: "/resources/pis/Destination_Indicator.jpeg",
    desc: "Extremely high-luminance outdoor LED marquee placed on the train's front and sides to inform platform passengers of train numbers, destinations, and routes.",
    features: ["High luminance", "Weather resistant", "Multi-line display"],
    tech: "High-Brightness LED"
  },
];

const FEATURES = [
  {
    title: "Real-Time Updates",
    description: "GPS-synchronized automatic station announcements and schedule updates",
    icon: "M12 8v4l3 3M12 2a10 10 0 100 20 10 10 0 000-20z"
  },
  {
    title: "Auto-Brightness",
    description: "Dynamic ambient light sensors adjust display intensity for optimal visibility",
    icon: "M3 12h1m8-9v1m8 8h1M5 5l1 1m12-1l-1 1M5 19l1-1m12 1l-1-1"
  },
  {
    title: "Vibration Resistant",
    description: "Engineered with anti-vibration components for harsh railway environments",
    icon: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707"
  },
  {
    title: "Multi-Language Support",
    description: "Display information in multiple regional languages for passenger convenience",
    icon: "M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
  },
];

export default function PassengerInformationSystemPage() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#1a1e24] font-sans antialiased selection:bg-neutral-200">
      
      {/* ─── Hero Section ─── */}
      <section className="relative bg-white border-b border-[#e5e0d3] overflow-hidden py-16 sm:py-24 lg:py-36 2xl:py-44">
        {/* Micro Grid Overlay Frame */}
        <div 
          className="absolute inset-0 opacity-[0.035] pointer-events-none" 
          style={{ 
            backgroundImage: "linear-gradient(#1a1e24 1px, transparent 1px), linear-gradient(90deg, #1a1e24 1px, transparent 1px)", 
            backgroundSize: "40px 40px" 
          }} 
        />
        
        <div className="w-full max-w-7xl 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className={`text-left max-w-4xl transition-all cubic-bezier(0.16, 1, 0.3, 1) duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            
            {/* Tag Badge */}
            <div className="flex justify-start mb-6 sm:mb-8">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#faf9f6] border border-[#e5e0d3] rounded-md text-[10px] font-bold tracking-widest uppercase text-gray-500">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00b0b9]" />
                Vardaan Electronics Industries Pvt. Ltd.
              </span>
            </div>
            
            {/* Dynamic Typography Header */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl 2xl:text-7xl font-black text-[#1a1e24] tracking-tight leading-[1.1] mb-6 sm:mb-8">
              Passenger Information <br />
              <span className="text-[#00b0b9]">Systems Portfolio</span>
            </h1>
            
            {/* Narrative Body Text */}
            <p className="text-gray-500 text-sm sm:text-base lg:text-1.5xl 2xl:text-lg font-medium leading-relaxed max-w-2xl">
              Advanced rolling stock communication architectures integrating ruggedized hardware panels with smart management software for real-time route tracking.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Narrative Section ─── */}
      <section className="py-16 sm:py-24 lg:py-32 bg-white border-b border-[#e5e0d3]">
        <div className="w-full 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            
            {/* Left Header Column */}
            <div className="lg:col-span-4 pt-4 border-t-2 border-[#00b0b9] text-left">
              <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400 block mb-2 sm:mb-3">Architectural Philosophy</span>
              <h2 className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight leading-tight">
                Smarter Transit Environments
              </h2>
            </div>
            
            {/* Right Copy Column */}
            <div className="lg:col-span-8 pt-2 lg:pt-4 lg:border-t lg:border-[#e5e0d3] text-left">
              <p className="text-gray-500 text-sm sm:text-base 2xl:text-lg font-medium leading-relaxed">
                Vardaan Electronics Industries Pvt. Ltd. builds industrial, high-visibility Passenger Information Systems configured explicitly for modern transit ecosystems. Using premium components resistant to intense mechanical vibration, combined with custom dynamic photo-sensors, our physical modules operate fluidly through extreme thermal variances and volatile background illumination levels.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ─── Key Features Section ─── */}
      <section className="py-16 sm:py-24 lg:py-32 bg-[#faf9f6] border-b border-[#e5e0d3]">
        <div className="w-full max-w-7xl 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-left mb-12 sm:mb-16 pt-4 border-t-2 border-[#00b0b9] max-w-xs sm:max-w-sm">
            <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400 block mb-1.5">Excellence Manifest Pack</span>
            <h2 className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">Engineered Core</h2>
          </div>

          {/* Grid Layout Configured for Mobile -> Laptop -> TV scaling */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {FEATURES.map((feature, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#e5e0d3] p-6 sm:p-8 rounded-2xl group hover:border-[#00b0b9]/40 hover:shadow-[0_20px_48px_rgba(0,176,185,0.02)] transition-all duration-300 text-left"
              >
                {/* Structural Icon Canvas */}
                <div className="w-11 h-11 border border-[#e8e4d9] bg-[#faf9f6] rounded-xl flex items-center justify-center mb-5 sm:mb-6 group-hover:bg-[#00b0b9] group-hover:border-transparent transition-all duration-300">
                  <svg className="w-5 h-5 text-[#00b0b9] group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d={feature.icon} />
                  </svg>
                </div>
                
                <h3 className="text-base sm:text-lg font-black text-[#1a1e24] mb-2 tracking-tight">{feature.title}</h3>
                <p className="text-xs sm:text-sm text-gray-400 font-medium leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ─── Product Range Section ─── */}
      <section className="py-16 sm:py-24 lg:py-32 bg-white border-b border-[#e5e0d3]">
        <div className="w-full 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-left mb-16 sm:mb-24 pt-4 border-t-2 border-[#1a1e24] max-w-xs sm:max-w-sm">
            <span className="text-[10px] font-bold tracking-widest uppercase text-[#00b0b9] block mb-1.5">Deployment Range</span>
            <h2 className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">Hardware Range</h2>
          </div>

          <div className="space-y-20 sm:space-y-28 lg:space-y-36 2xl:space-y-44">
            {PRODUCTS.map((prod, index) => {
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={prod.name}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 xl:gap-20 items-center text-left"
                >
                  {/* Image Frame Mount */}
                  <div className={`lg:col-span-6 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                    <div className="relative h-64 sm:h-80 lg:h-96 2xl:h-[420px] bg-[#faf9f6] border border-[#e5e0d3] flex items-center justify-center  overflow-hidden group shadow-sm">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="w-full h-full object-contain filter drop-shadow-sm transition-transform cubic-bezier(0.16, 1, 0.3, 1) duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute top-4 left-4 bg-white border border-[#e5e0d3] px-2.5 py-1 rounded-md shadow-sm">
                        <span className="text-[9px] sm:text-[10px] font-bold tracking-wider uppercase text-gray-500">{prod.tech}</span>
                      </div>
                    </div>
                  </div>

                  {/* Structural Text Details Frame */}
                  <div className={`lg:col-span-6 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                    <h3 className="text-xl sm:text-2xl lg:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight mb-3 sm:mb-4">
                      {prod.name}
                    </h3>
                    
                    <p className="text-sm sm:text-base text-gray-500 font-medium leading-relaxed mb-6 sm:mb-8 max-w-xl">
                      {prod.desc}
                    </p>
                    
                    {/* Performance Tags Sub-Grid */}
                    <div className="pt-5 sm:pt-6 border-t border-[#f4f1ea] max-w-xl">
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-3">Key Performance Vectors</span>
                      <div className="flex flex-wrap gap-2">
                        {prod.features.map((feature, idx) => (
                          <span
                            key={idx}
                            className="inline-block px-3 py-1 bg-[#faf9f6] border border-[#e8e4d9] text-gray-500 font-bold text-[10px] sm:text-xs rounded-md hover:border-[#00b0b9]/40 hover:bg-[#edfcfd] hover:text-[#007a82] transition-colors duration-200"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ─── Technical Matrix Section ─── */}
      <section className="py-16 sm:py-24 lg:py-32 bg-[#faf9f6] border-b border-[#e5e0d3]">
        <div className="w-full 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-left mb-12 sm:mb-16 pt-4 border-t-2 border-[#00b0b9] max-w-xs sm:max-w-md">
            <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400 block mb-1.5">Technical Matrix</span>
            <h2 className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">Compliance Standards</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Environmental Compliance",
                specs: ["IP65 Ingress Standard Profile", "-20°C to +70°C Thermal Envelope", "Advanced Climate Moisture Matrix"],
              },
              {
                title: "Display Technology",
                specs: ["High Luminance Core (1000+ nits)", "178° Polar Ultra-Wide Angle", "Anti-Reflective Optical Overlay"],
              },
              {
                title: "Inter-Connectivity Matrix",
                specs: ["RS485 / RS422 Serial Interfaces", "Real-time Autonomous GPS Sync Network", "Remote Diagnostic Portals"],
              },
            ].map((category, idx) => (
              <div key={idx} className="bg-white border border-[#e5e0d3] rounded-2xl p-6 sm:p-8 lg:p-10 text-left relative group hover:border-[#00b0b9]/40 transition-all duration-300">
                <h3 className="text-base sm:text-lg font-black text-[#1a1e24] mb-4 sm:mb-6 tracking-tight">{category.title}</h3>
                <ul className="space-y-3">
                  {category.specs.map((spec, specIdx) => (
                    <li key={specIdx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-500 font-medium leading-snug">
                      <span className="w-1.5 h-1.5 bg-[#00b0b9] rounded-full mt-1.5 flex-shrink-0" />
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ─── Certification Trust Banner ─── */}
      <section className="py-16 sm:py-20 bg-[#1a1e24] text-white">
        <div className="w-full 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-4 pt-4 border-t border-white/10">
              <span className="text-[9px] font-bold tracking-widest uppercase text-[#00b0b9] block mb-1.5">Enterprise Endorsements</span>
              <h2 className="text-lg sm:text-2xl font-black text-[#faf9f6] tracking-tight">
                System Operational Certifications
              </h2>
            </div>
            
            <div className="lg:col-span-8">
              <div className="flex flex-wrap gap-2 lg:justify-start">
                {[
                  "ISO 9001:2015 Framework", 
                  "RDSO Infrastructure Approved", 
                  "IRIS Certified System Core", 
                  "Make In India Enterprise", 
                  "Railway Board Code Compliant"
                ].map((cert, idx) => (
                  <span 
                    key={idx} 
                    className="px-3.5 py-2 border border-white/10 bg-white/[0.02] text-gray-300 text-[10px] sm:text-xs tracking-wide rounded-md font-bold uppercase transition-colors duration-200 hover:border-[#00b0b9]/40 hover:bg-white/[0.04]"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}