
// // "use client";

// // import React, { useEffect, useState, useRef } from "react";

// // const PRODUCTS = [
// //   {
// //     name: "Network Video Recorder (NVR)",
// //     image: "/resources/CCTV/CCTV1.png",
// //     desc: "Industrial-grade rugged Network Video Recorder built for rolling stock installations, supporting full-HD simultaneous stream records and automated disk overwrites.",
// //     features: ["16-channel recording", "HDD shock protection", "Remote access", "Event-based search"],
// //     type: "Recording System"
// //   },
// //   {
// //     name: "CAB & Saloon Dome Camera",
// //     image: "/resources/CCTV/CCTV2.png",
// //     desc: "Compact, vandal-resistant indoor dome camera supplying HD coverage within driver cabs and passenger coaches with smart IR night-vision support.",
// //     features: ["2MP resolution", "IR night vision", "Vandal resistant", "Wide angle lens"],
// //     type: "Indoor Camera"
// //   },
// //   {
// //     name: "Side Surveillance Camera",
// //     image: "/resources/CCTV/CCTV3.png",
// //     desc: "IP67 weatherproof external side-view cameras assisting driver visibility on curves and providing continuous platform-edge surveillance.",
// //     features: ["IP67 waterproof", "Low-light performance", "Heated lens", "Anti-fog coating"],
// //     type: "External Camera"
// //   },
// //   {
// //     name: "Pantograph Monitoring Camera",
// //     image: "/resources/CCTV/CCTV4.png",
// //     desc: "High-frame-rate exterior camera designed specifically to withstand harsh rooftop speeds, capturing real-time high-voltage contact wire interactions.",
// //     features: ["High frame rate", "Vibration stabilized", "High-voltage isolation", "Real-time monitoring"],
// //     type: "Rooftop Camera"
// //   },
// // ];

// // const FEATURES = [
// //   {
// //     title: "Rugged Design",
// //     description: "Engineered to withstand railway vibration, shock, and extreme temperatures",
// //     icon: "M3 12h1m8-9v1m8 8h1M5 5l1 1m12-1l-1 1M5 19l1-1m12 1l-1-1"
// //   },
// //   {
// //     title: "IR Night Vision",
// //     description: "Smart infrared technology ensures 24/7 surveillance in all lighting conditions",
// //     icon: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707"
// //   },
// //   {
// //     title: "Remote Monitoring",
// //     description: "Access live feeds and recorded footage from anywhere via secure network",
// //     icon: "M8 16l2.879-2.879m0 0a3 3 0 104.243-4.242 3 3 0 00-4.243 4.242zM21 12a9 9 0 11-18 0 9 9 0 0118 0z"
// //   },
// //   {
// //     title: "Event Detection",
// //     description: "Intelligent motion detection and automated alerts for security events",
// //     icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
// //   },
// // ];

// // // const STATS = [
// // //   { value: "5,000+", label: "Cameras Deployed" },
// // //   { value: "99.9%", label: "System Uptime" },
// // //   { value: "24/7", label: "Recording Capability" },
// // //   { value: "10+", label: "Years Track Record" },
// // // ];

// // export default function CctvPage() {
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
// //           <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/5 animate-pulse"></div>
// //           <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-white/5 animate-pulse delay-1000"></div>
// //           <div className="absolute top-1/2 left-1/2 w-80 h-80 rounded-full bg-white/5 animate-pulse delay-700"></div>
// //         </div>
        
// //         <div className="relative  mx-auto px-6 py-20 md:py-28 lg:py-32">
// //           <div className={`text-center transition-all duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
// //             <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full mb-6">
// //               <span className="w-2 h-2 bg-[#0da89e] rounded-full animate-pulse"></span>
// //               <span className="text-xs font-semibold uppercase tracking-wider">Railway Surveillance Solutions</span>
// //             </div>
            
// //             <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
// //               CCTV Security Solutions
// //             </h1>
            
// //             <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
// //               High-definition rugged railway surveillance systems for passenger safety and operational security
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
// //               Complete Surveillance for Rolling Stock
// //             </h2>
// //             <div className="w-20 h-1 bg-[#0da89e] mx-auto mb-8 rounded-full"></div>
// //             <p className="text-gray-600 text-base md:text-lg leading-relaxed">
// //               Vardaan Electronics' rolling stock CCTV solutions guarantee optimal passenger safety and locomotives tracking. 
// //               Fully certified to survive mechanical vibration, shock, and extreme thermal conditions, our cameras provide 
// //               clear, uninterrupted video feeds to centralized NVR units.
// //             </p>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Key Features Section */}
// //       <section className="py-20 bg-white">
// //         <div className=" mx-auto px-6">
// //           <div className="text-center mb-12">
// //             <span className="text-[#0da89e] text-sm font-semibold tracking-wider uppercase">Advanced Technology</span>
// //             <h2 className="text-3xl md:text-4xl font-bold text-[#212261] mt-2 mb-4">
// //               Intelligent Surveillance Features
// //             </h2>
// //             <p className="text-gray-600 max-w-2xl mx-auto">
// //               Our CCTV systems are designed for maximum reliability and coverage in demanding railway environments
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
// //             <span className="text-[#0da89e] text-sm font-semibold tracking-wider uppercase">Product Portfolio</span>
// //             <h2 className="text-3xl md:text-4xl font-bold text-[#212261] mt-2 mb-4">
// //               Complete CCTV Ecosystem
// //             </h2>
// //             <p className="text-gray-600 max-w-2xl mx-auto">
// //               From cameras to recorders — every component engineered for railway-grade surveillance
// //             </p>
// //             <div className="w-20 h-1 bg-[#0da89e] mx-auto mt-6 rounded-full"></div>
// //           </div>

// //           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
// //                 <div className="flex flex-col md:flex-row">
// //                   {/* Image Container */}
// //                   <div className="relative md:w-2/5 h-56 md:h-auto overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
// //                     <img
// //                       src={prod.image}
// //                       alt={prod.name}
// //                       className={`w-full h-full object-contain p-4 transition-all duration-500 ${
// //                         hoveredIndex === index ? "scale-110" : "scale-100"
// //                       }`}
// //                     />
// //                     <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
// //                     {/* Type Badge */}
// //                     <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 shadow-md">
// //                       <span className="text-xs font-semibold text-[#212261]">{prod.type}</span>
// //                     </div>
// //                   </div>

// //                   {/* Content */}
// //                   <div className="md:w-3/5 p-6">
// //                     <h3 className="text-xl font-bold text-[#212261] mb-3 group-hover:text-[#0da89e] transition-colors">
// //                       {prod.name}
// //                     </h3>
// //                     <p className="text-gray-600 text-sm leading-relaxed mb-4">
// //                       {prod.desc}
// //                     </p>
                    
// //                     {/* Features */}
// //                     <div className="pt-4 border-t border-gray-100">
// //                       <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Key Features</p>
// //                       <div className="flex flex-wrap gap-2">
// //                         {prod.features.map((feature, idx) => (
// //                           <span
// //                             key={idx}
// //                             className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
// //                           >
// //                             {feature}
// //                           </span>
// //                         ))}
// //                       </div>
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
// //               Railway-Grade Specifications
// //             </h2>
// //             <div className="w-20 h-1 bg-[#0da89e] mx-auto rounded-full"></div>
// //           </div>

// //           <div className="grid md:grid-cols-3 gap-8">
// //             {[
// //               {
// //                 title: "Environmental Ratings",
// //                 specs: ["IP67 Waterproof (External)", "IK10 Vandal Resistant", "-20°C to 70°C Operating", "95% Humidity Resistant"],
// //               },
// //               {
// //                 title: "Video Technology",
// //                 specs: ["Full HD 1080p Resolution", "H.265+ Compression", "Smart IR up to 30m", "Wide Dynamic Range"],
// //               },
// //               {
// //                 title: "Recording & Storage",
// //                 specs: ["16-32 Channel NVR", "RAID Storage Support", "30+ Days Retention", "Event-Based Recording"],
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
// //             Certified Railway Security Solutions
// //           </h2>
// //           <div className="flex flex-wrap justify-center gap-4">
// //             {["ISO 9001:2015", "RDSO Approved", "IP67 Certified", "Make in India", "Railway Board Compliant"].map((cert, idx) => (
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
// import { ShieldCheck, Video, ShieldAlert, Radio, Eye, Disc, Thermometer, Layers, Tv } from "lucide-react";

// const PRODUCTS = [
//   {
//     name: "Network Video Recorder (NVR)",
//     image: "/resources/CCTV/CCTV1.png",
//     desc: "Industrial-grade rugged Network Video Recorder built explicitly for rolling stock installations. Supports multi-channel full-HD simultaneous stream records, RAID safety architectures, and automated disk overwrites optimized for extreme mobility.",
//     features: ["16-channel recording", "HDD shock protection", "Remote access", "Event-based search"],
//     type: "Recording System"
//   },
//   {
//     name: "CAB & Saloon Dome Camera",
//     image: "/resources/CCTV/CCTV2.png",
//     desc: "Compact, vandal-resistant indoor dome camera supplying HD coverage within driver cabs and passenger coaches. Incorporates smart infrared night-vision and an acoustic echo-suppression housing structure.",
//     features: ["2MP resolution", "IR night vision", "Vandal resistant", "Wide angle lens"],
//     type: "Indoor Camera"
//   },
//   {
//     name: "Side Surveillance Camera",
//     image: "/resources/CCTV/CCTV3.png",
//     desc: "IP67 weatherproof external side-view cameras assisting driver visibility on sharp curves and providing continuous platform-edge surveillance. Built to counteract variable solar glares and outdoor wind pressure.",
//     features: ["IP67 waterproof", "Low-light performance", "Heated lens", "Anti-fog coating"],
//     type: "External Camera"
//   },
//   {
//     name: "Pantograph Monitoring Camera",
//     image: "/resources/CCTV/CCTV4.png",
//     desc: "High-frame-rate exterior camera designed specifically to withstand harsh rooftop aerodynamic speeds, capturing real-time high-voltage contact wire interactions and electrical arcing events.",
//     features: ["High frame rate", "Vibration stabilized", "High-voltage isolation", "Real-time monitoring"],
//     type: "Rooftop Camera"
//   },
// ];

// const FEATURES = [
//   {
//     title: "Rugged System Design",
//     description: "Engineered to withstand harsh railway vibration, structural shock, and extreme operational thermal loads.",
//     icon: <Radio className="w-5 h-5 text-[#0da89e]" />
//   },
//   {
//     title: "IR Night Vision Core",
//     description: "Smart infrared optical sensors guarantee flawless 24/7 surveillance across absolute dark tunnels.",
//     icon: <Eye className="w-5 h-5 text-[#0da89e]" />
//   },
//   {
//     title: "Remote Monitoring Data",
//     description: "Secure telemetry pipelines allow lineside dispatchers to pull live feeds and system diagnostic readouts.",
//     icon: <Disc className="w-5 h-5 text-[#0da89e]" />
//   },
//   {
//     title: "Automated Event Detection",
//     description: "Intelligent onboard vision processors generate instant alerts for security threats or dynamic anomalies.",
//     icon: <ShieldAlert className="w-5 h-5 text-[#0da89e]" />
//   },
// ];

// const STATS = [
//   { value: "5,000+", label: "Cameras Deployed" },
//   { value: "99.99%", label: "System Uptime" },
//   { value: "24/7", label: "Recording Continuity" },
//   { value: "10+ Yrs", label: "Track Records" },
// ];

// export default function CctvPage() {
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
//       { threshold: 0.2 }
//     );

//     if (statsRef.current) {
//       observer.observe(statsRef.current);
//     }

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <div className="min-h-screen bg-[#faf9f6] text-[#1e2229] font-sans overflow-x-hidden antialiased">
      
//       {/* Premium Cream Minimal Hero Section */}
//       <section className="relative min-h-[75vh] flex items-center bg-gradient-to-br from-[#fdfdfc] via-[#faf9f6] to-[#f3efe6] pt-28 pb-20 border-b border-[#e8e4d9]">
//         <div className="absolute inset-0 pointer-events-none overflow-hidden">
//           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0da89e]/5 rounded-full blur-[100px]" />
//           <div className="absolute inset-0 opacity-[0.4]" style={{
//             backgroundImage: `radial-gradient(circle at 1px 1px, #e5e0d3 1px, transparent 1px)`,
//             backgroundSize: '32px 32px'
//           }} />
//         </div>

//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
//             {/* Left Content Column */}
//             <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
//               <div className="inline-flex items-center gap-2.5 bg-[#f4f1ea] border border-[#e2ddd0] px-4 py-1.5 rounded-full shadow-sm">
//                 <span className="w-2 h-2 bg-[#0da89e] rounded-full animate-pulse" />
//                 <span className="text-xs font-bold uppercase tracking-widest text-gray-600">
//                   Vardaan Electronics • Surveillance & Monitoring
//                 </span>
//               </div>
              
//               <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-[#1a1e24]">
//                 Railway CCTV Systems &
//                 <span className="block mt-2 text-[#0da89e]">
//                   Rolling Stock Security
//                 </span>
//               </h1>
              
//               <p className="text-gray-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
//                 High-definition, rugged railway surveillance infrastructures engineered for passenger coach safety, structural locomotive tracking, and seamless integration with optical telemetry networks.
//               </p>
//             </div>

//             {/* Right Content Column - Core Metrics Grid */}
//             <div className="lg:col-span-5 grid grid-cols-2 gap-4">
//               {[
//                 { label: "Vibration Certified", val: "EN 50155", icon: <Layers className="w-5 h-5 text-[#0da89e]" /> },
//                 { label: "Vandalism Defiance", val: "IK10 Rated", icon: <ShieldCheck className="w-5 h-5 text-[#0da89e]" /> },
//                 { label: "Optical Capture", val: "1080p FHD", icon: <Video className="w-5 h-5 text-[#0da89e]" /> },
//                 { label: "IP Protection Index", val: "IP67 Rated", icon: <Thermometer className="w-5 h-5 text-[#0da89e]" /> }
//               ].map((metric, i) => (
//                 <div key={i} className="bg-white border border-[#e5e0d3] rounded-2xl p-5 hover:border-[#0da89e]/40 transition-all shadow-sm group">
//                   <div className="bg-[#faf9f6] w-10 h-10 rounded-xl flex items-center justify-center border border-[#e8e4d9] mb-4 group-hover:bg-[#0da89e]/10 transition-all">
//                     {metric.icon}
//                   </div>
//                   <div className="text-xl sm:text-2xl font-black text-[#1a1e24] tracking-tight">{metric.val}</div>
//                   <div className="text-xs sm:text-sm text-gray-500 mt-1 font-medium">{metric.label}</div>
//                 </div>
//               ))}
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* Activated Stats Bar */}
//       <section ref={statsRef} className="py-12 bg-[#f4f1ea] border-b border-[#e2ddd0]">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 divide-x-0 sm:divide-x divide-[#e2ddd0]">
//             {STATS.map((stat, idx) => (
//               <div
//                 key={idx}
//                 className={`text-center transition-all duration-700 transform px-2 ${
//                   statsAnimate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
//                 }`}
//                 style={{ transitionDelay: `${idx * 100}ms` }}
//               >
//                 <div className="text-3xl sm:text-4xl font-black text-[#0da89e] tracking-tight">{stat.value}</div>
//                 <div className="text-xs sm:text-sm text-gray-500 font-bold uppercase tracking-wider mt-1">{stat.label}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Functional System Overview Section */}
//       <section className="bg-[#faf9f6] py-16 lg:py-24">
//         <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center">
//             <span className="text-[#0da89e] text-xs font-bold uppercase tracking-widest">System Overview</span>
//             <h2 className="text-3xl sm:text-4xl font-black text-[#1a1e24] tracking-tight mt-2 mb-4">
//               Complete Surveillance Architecture
//             </h2>
//             <div className="w-16 h-1 bg-[#0da89e] mx-auto mb-8 rounded-full"></div>
//             <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
//               Vardaan Electronics' rolling stock CCTV ecosystem guarantees complete perimeter control and live analytical telemetry. Engineered explicitly to operate reliably under extreme physical turbulence and high power-fluctuations, our modular layout feeds localized optics data back to robust, shock-isolated NVR sub-stations.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Advanced Capabilities Feature Cards */}
//       <section className="py-16 bg-[#f4f1ea] border-t border-b border-[#e2ddd0]">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-12">
//             <span className="text-[#0da89e] text-xs font-bold uppercase tracking-widest">Acoustic & Vision Assets</span>
//             <h2 className="text-2xl sm:text-3xl font-black text-[#1a1e24] mt-1">Intelligent Systems Architecture</h2>
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//             {FEATURES.map((feature, idx) => (
//               <div
//                 key={idx}
//                 className="bg-white border border-[#e5e0d3] p-6 rounded-2xl shadow-sm hover:border-[#0da89e]/30 transition-all duration-300 flex flex-col justify-between"
//               >
//                 <div>
//                   <div className="w-12 h-12 bg-[#faf9f6] border border-[#e8e4d9] rounded-xl flex items-center justify-center mb-4">
//                     {feature.icon}
//                   </div>
//                   <h3 className="text-base sm:text-lg font-black text-[#1a1e24] mb-2">{feature.title}</h3>
//                   <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">{feature.description}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Left-Right Premium Alternating Product Portfolio */}
//       <section className="py-20 bg-[#faf9f6]">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
//           <div className="text-center lg:text-left mb-16">
//             <span className="text-[#0da89e] text-xs font-bold uppercase tracking-widest">Product Catalog</span>
//             <h2 className="text-3xl sm:text-4xl font-black text-[#1a1e24] tracking-tight mt-1">The Complete Ecosystem</h2>
//             <div className="w-16 h-1 bg-[#0da89e] mt-3 mx-auto lg:mx-0 rounded-full" />
//           </div>

//           <div className="space-y-16 lg:space-y-24">
//             {PRODUCTS.map((prod, index) => {
//               const isEven = index % 2 === 0;
//               return (
//                 <div
//                   key={prod.name}
//                   className={`flex flex-col lg:items-center gap-8 lg:gap-16 ${
//                     isEven ? "lg:flex-row" : "lg:flex-row-reverse"
//                   }`}
//                   onMouseEnter={() => setHoveredIndex(index)}
//                   onMouseLeave={() => setHoveredIndex(null)}
//                 >
//                   {/* Image Grid Module */}
//                   <div className="w-full lg:w-1/2 flex-shrink-0">
//                     <div className="bg-white border border-[#e5e0d3] p-6 sm:p-12 rounded-2xl aspect-video lg:aspect-[4/3] flex items-center justify-center shadow-sm relative group overflow-hidden">
//                       <img
//                         src={prod.image}
//                         alt={prod.name}
//                         className={`max-w-[75%] max-h-[85%] object-contain opacity-90 transition-transform duration-500 ${
//                           hoveredIndex === index ? "scale-105" : "scale-100"
//                         }`}
//                       />
//                       {/* Technical Blueprint Tag */}
//                       <span className="absolute bottom-4 left-4 bg-[#faf9f6] text-[#0da89e] text-[10px] font-mono tracking-widest uppercase border border-[#e5e0d3] px-2.5 py-1 rounded-md">
//                         {prod.type}
//                       </span>
//                     </div>
//                   </div>

//                   {/* Content Module */}
//                   <div className="w-full lg:w-1/2 space-y-6">
//                     <div className="space-y-2">
//                       <div className="w-8 h-0.5 bg-[#0da89e]" />
//                       <h3 className="text-2xl sm:text-3xl font-black text-[#1a1e24] tracking-tight group-hover:text-[#0da89e] transition-colors">
//                         {prod.name}
//                       </h3>
//                     </div>
                    
//                     <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
//                       {prod.desc}
//                     </p>

//                     {/* Features Badges Grid */}
//                     <div className="pt-4 border-t border-[#e5e0d3]">
//                       <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">Core Performance Indices</p>
//                       <div className="grid grid-cols-2 gap-2">
//                         {prod.features.map((feat, idx) => (
//                           <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-gray-600">
//                             <span className="w-1.5 h-1.5 bg-[#0da89e] rounded-full flex-shrink-0" />
//                             <span>{feat}</span>
//                           </div>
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

//       {/* Deep Technical Blueprint Grid */}
//       <section className="py-16 bg-[#f4f1ea] border-t border-b border-[#e2ddd0]">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-12">
//             <span className="text-[#0da89e] text-xs font-bold uppercase tracking-widest">Engineering Matrix</span>
//             <h2 className="text-2xl sm:text-3xl font-black text-[#1a1e24] tracking-tight mt-1">Railway-Grade Specifications</h2>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {[
//               {
//                 title: "Environmental Limits",
//                 icon: <Radio className="w-4 h-4 text-[#0da89e]" />,
//                 specs: ["IP67 Waterproofing Protocol", "IK10 Structural Impact Shielding", "-20°C up to +70°C Safe Thermal Performance", "95% Non-condensing Humidity Tolerance"],
//               },
//               {
//                 title: "Video Stream Core",
//                 icon: <Tv className="w-4 h-4 text-[#0da89e]" />,
//                 specs: ["Full-HD 1080p Optical Density", "H.265+ Compression Algorithms", "Smart Dynamic IR up to 30 Meters", "Wide Dynamic Range Light Optimization"],
//               },
//               {
//                 title: "Storage Integration",
//                 icon: <Disc className="w-4 h-4 text-[#0da89e]" />,
//                 specs: ["16 to 32 Channel Stream Architecture", "Hardware-level RAID Protection arrays", "30+ Days Uninterrupted Retention Cycle", "Event-Triggered Fragment Categorization"],
//               },
//             ].map((category, idx) => (
//               <div key={idx} className="bg-white border border-[#e5e0d3] rounded-2xl p-6 shadow-sm">
//                 <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-[#f4f1ea]">
//                   {category.icon}
//                   <h3 className="font-black text-[#1a1e24] text-base">{category.title}</h3>
//                 </div>
//                 <ul className="space-y-3">
//                   {category.specs.map((spec, specIdx) => (
//                     <li key={specIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-500 font-medium leading-tight">
//                       <span className="w-1 h-1 bg-[#0da89e] rounded-full mt-1.5 flex-shrink-0" />
//                       <span>{spec}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Compliance Certification Strip */}
//       <section className="py-16 bg-[#1a1e24] text-[#faf9f6]">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
//           <div className="space-y-1">
//             <span className="text-[#0da89e] text-xs font-bold uppercase tracking-widest">Quality Directives</span>
//             <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Certified Rolling Stock Deployment</h2>
//           </div>
//           <div className="flex flex-wrap justify-center gap-3">
//             {["ISO 9001:2015", "RDSO Approved", "IP67 Certified", "Make in India", "Railway Board Compliant"].map((cert, idx) => (
//               <span key={idx} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs sm:text-sm font-medium tracking-wide">
//                 {cert}
//               </span>
//             ))}
//           </div>
//         </div>
//       </section>

//     </div>
//   );
// }

"use client";

import React, { useEffect, useState } from "react";
import { ShieldCheck, Video, ShieldAlert, Radio, Eye, Disc, Thermometer, Layers, Tv } from "lucide-react";

const PRODUCTS = [
  {
    name: "Network Video Recorder (NVR)",
    image: "/resources/CCTV/Network_Video.jpeg",
    desc: "Industrial-grade rugged Network Video Recorder built explicitly for rolling stock installations. Supports multi-channel full-HD simultaneous stream records, RAID safety architectures, and automated disk overwrites optimized for extreme mobility.",
    features: ["16-channel recording", "HDD shock protection", "Remote access", "Event-based search"],
    type: "Recording System"
  },
  {
    name: "CAB & Saloon Dome Camera",
    image: "/resources/CCTV/CABIN.jpeg",
    desc: "Compact, vandal-resistant indoor dome camera supplying HD coverage within driver cabs and passenger coaches. Incorporates smart infrared night-vision and an acoustic echo-suppression housing structure.",
    features: ["2MP resolution", "IR night vision", "Vandal resistant", "Wide angle lens"],
    type: "Indoor Camera"
  },
  {
    name: "Side Surveillance Camera",
    image: "/resources/CCTV/Side_Surveillance.jpeg",
    desc: "IP67 weatherproof external side-view cameras assisting driver visibility on sharp curves and providing continuous platform-edge surveillance. Built to counteract variable solar glares and outdoor wind pressure.",
    features: ["IP67 waterproof", "Low-light performance", "Heated lens", "Anti-fog coating"],
    type: "External Camera"
  },
  {
    name: "Pantograph Monitoring Camera",
    image: "/resources/CCTV/Pantograph_monitoring_camera.jpeg",
    desc: "High-frame-rate exterior camera designed specifically to withstand harsh rooftop aerodynamic speeds, capturing real-time high-voltage contact wire interactions and electrical arcing events.",
    features: ["High frame rate", "Vibration stabilized", "High-voltage isolation", "Real-time monitoring"],
    type: "Rooftop Camera"
  },
];

const FEATURES = [
  {
    title: "Rugged System Design",
    description: "Engineered to withstand harsh railway vibration, structural shock, and extreme operational thermal loads.",
    icon: <Radio className="w-5 h-5 text-[#0da89e]" />
  },
  {
    title: "IR Night Vision Core",
    description: "Smart infrared optical sensors guarantee flawless 24/7 surveillance across absolute dark tunnels.",
    icon: <Eye className="w-5 h-5 text-[#0da89e]" />
  },
  {
    title: "Remote Monitoring Data",
    description: "Secure telemetry pipelines allow lineside dispatchers to pull live feeds and system diagnostic readouts.",
    icon: <Disc className="w-5 h-5 text-[#0da89e]" />
  },
  {
    title: "Automated Event Detection",
    description: "Intelligent onboard vision processors generate instant alerts for security threats or dynamic anomalies.",
    icon: <ShieldAlert className="w-5 h-5 text-[#0da89e]" />
  },
];

export default function CctvPage() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#1a1e24] font-sans antialiased overflow-x-hidden selection:bg-neutral-200">
      
      {/* ─── Premium Cream Minimal Hero Section ─── */}
      <section className="relative bg-white pt-24 sm:pt-32 pb-16 sm:pb-24 overflow-hidden border-b border-[#e5e0d3]">
        {/* Subtle Architectural Grid Wire */}
        <div 
          className="absolute inset-0 opacity-[0.035] pointer-events-none" 
          style={{ 
            backgroundImage: "linear-gradient(#1a1e24 1px, transparent 1px), linear-gradient(90deg, #1a1e24 1px, transparent 1px)", 
            backgroundSize: "40px 40px" 
          }} 
        />

        <div className=" 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
            
            {/* Left Frame Content Area */}
            <div className={`lg:col-span-7 space-y-6 text-left transition-all cubic-bezier(0.16, 1, 0.3, 1) duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <div className="flex justify-start">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#faf9f6] border border-[#e5e0d3] rounded-md text-[10px] font-bold tracking-widest uppercase text-gray-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0da89e]" />
                  Vardaan Electronics Industries Pvt. Ltd. • Surveillance & Monitoring
                </span>
              </div>
              
              <h1 className="text-3xl sm:text-5xl lg:text-6xl 2xl:text-7xl font-black tracking-tight leading-[1.1] text-[#1a1e24]">
                Railway CCTV Systems &{" "}
                <span className="text-[#0da89e] block lg:inline">Rolling Stock Security</span>
              </h1>
              
              <p className="text-gray-500 text-sm sm:text-base lg:text-lg font-medium leading-relaxed max-w-2xl">
                High-definition, rugged railway surveillance infrastructures engineered for passenger coach safety, structural locomotive tracking, and seamless integration with optical telemetry networks.
              </p>
            </div>

            {/* Right Frame Structural Matrices */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {[
                { label: "Vibration Certified", val: "EN 50155", icon: <Layers className="w-5 h-5 text-[#0da89e]" /> },
                { label: "Vandalism Defiance", val: "IK10 Rated", icon: <ShieldCheck className="w-5 h-5 text-[#0da89e]" /> },
                { label: "Optical Capture", val: "1080p FHD", icon: <Video className="w-5 h-5 text-[#0da89e]" /> },
                { label: "IP Protection Index", val: "IP67 Rated", icon: <Thermometer className="w-5 h-5 text-[#0da89e]" /> }
              ].map((metric, i) => (
                <div key={i} className="bg-[#faf9f6] border border-[#e5e0d3] rounded-2xl p-5 hover:border-[#0da89e]/40 hover:bg-[#edfcfd]/30 transition-all duration-300 shadow-sm text-left">
                  <div className="bg-white w-10 h-10 rounded-xl flex items-center justify-center border border-[#e8e4d9] mb-4">
                    {metric.icon}
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-[#1a1e24] tracking-tight">{metric.val}</div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">{metric.label}</div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ─── Functional System Narrative Section ─── */}
      <section className="bg-white py-16 sm:py-24 border-b border-[#e5e0d3]">
        <div className=" 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-4 pt-4 border-t-2 border-[#0da89e]">
              <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400 block mb-2">System Overview</span>
              <h2 className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">
                Complete Surveillance Architecture
              </h2>
            </div>
            <div className="lg:col-span-8 pt-2 lg:pt-4 lg:border-t lg:border-[#e5e0d3]">
              <p className="text-gray-500 text-sm sm:text-base 2xl:text-lg font-medium leading-relaxed">
                  Vardaan Electronics Industries Pvt. Ltd.'s rolling stock CCTV ecosystem guarantees complete perimeter control and live analytical telemetry. Engineered explicitly to operate reliably under extreme physical turbulence and high power-fluctuations, our modular layout feeds localized optics data back to robust, shock-isolated NVR sub-stations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Advanced Capabilities Feature Matrix ─── */}
      <section className="py-16 sm:py-24 bg-[#faf9f6] border-b border-[#e5e0d3]">
        <div className=" 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
          
          <div className="mb-12 pt-4 border-t-2 border-[#0da89e] max-w-xs sm:max-w-sm">
            <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400 block mb-1.5">Acoustic & Vision Assets</span>
            <h2 className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">Intelligent Core</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feature, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#e5e0d3] p-6 sm:p-8 rounded-2xl shadow-sm hover:border-[#0da89e]/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-[#faf9f6] border border-[#e8e4d9] rounded-xl flex items-center justify-center mb-5">
                    {feature.icon}
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-[#1a1e24] mb-2 tracking-tight">{feature.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-400 font-medium leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ─── Premium Alternating Product Portfolio ─── */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#e5e0d3]">
        <div className="max-w-7xl 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
          
          <div className="mb-16 sm:mb-24 pt-4 border-t-2 border-[#1a1e24] max-w-xs sm:max-w-sm">
            <span className="text-[10px] font-bold tracking-widest uppercase text-[#0da89e] block mb-1.5">Product Catalog</span>
            <h2 className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">The Complete Ecosystem</h2>
          </div>

          <div className="space-y-20 sm:space-y-28 lg:space-y-36 2xl:space-y-44">
            {PRODUCTS.map((prod, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={prod.name}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 xl:gap-20 items-center"
                >
                  {/* Image Mounting Bracket */}
                  <div className={`lg:col-span-6 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                    <div className="bg-[#faf9f6] border border-[#e5e0d3] sm:p-6  flex items-center justify-center shadow-sm relative group overflow-hidden">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className=" object-contain opacity-90 transition-transform cubic-bezier(0.16, 1, 0.3, 1) duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <span className="absolute bottom-4 left-4 bg-white text-[#0da89e] text-[9px] sm:text-[10px] font-bold tracking-wider uppercase border border-[#e5e0d3] px-2.5 py-1 rounded-md shadow-sm">
                        {prod.type}
                      </span>
                    </div>
                  </div>

                  {/* Contextual Description Module */}
                  <div className={`lg:col-span-6 space-y-6 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="space-y-2">
                      <div className="w-8 h-0.5 bg-[#0da89e]" />
                      <h3 className="text-xl sm:text-2xl lg:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">
                        {prod.name}
                      </h3>
                    </div>
                    
                    <p className="text-gray-500 text-sm sm:text-base font-medium leading-relaxed max-w-xl">
                      {prod.desc}
                    </p>

                    {/* Operational Vectors Matrix */}
                    <div className="pt-5 border-t border-[#f4f1ea] max-w-xl">
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-3">Core Performance Indices</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {prod.features.map((feat, idx) => (
                          <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-gray-500">
                            <span className="w-1.5 h-1.5 bg-[#0da89e] rounded-full flex-shrink-0" />
                            <span>{feat}</span>
                          </div>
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

      {/* ─── Deep Technical Specification Blueprint ─── */}
      <section className="py-16 sm:py-24 bg-[#faf9f6] border-b border-[#e5e0d3]">
        <div className=" 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
          
          <div className="mb-12 pt-4 border-t-2 border-[#0da89e] max-w-xs sm:max-w-md">
            <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400 block mb-1.5">Engineering Matrix</span>
            <h2 className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">Railway-Grade Specifications</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Environmental Limits",
                icon: <Radio className="w-4 h-4 text-[#0da89e]" />,
                specs: ["IP67 Waterproofing Protocol", "IK10 Structural Impact Shielding", "-20°C up to +70°C Safe Thermal Performance", "95% Non-condensing Humidity Tolerance"],
              },
              {
                title: "Video Stream Core",
                icon: <Tv className="w-4 h-4 text-[#0da89e]" />,
                specs: ["Full-HD 1080p Optical Density", "H.265+ Compression Algorithms", "Smart Dynamic IR up to 30 Meters", "Wide Dynamic Range Light Optimization"],
              },
              {
                title: "Storage Integration",
                icon: <Disc className="w-4 h-4 text-[#0da89e]" />,
                specs: ["16 to 32 Channel Stream Architecture", "Hardware-level RAID Protection arrays", "30+ Days Uninterrupted Retention Cycle", "Event-Triggered Fragment Categorization"],
              },
            ].map((category, idx) => (
              <div key={idx} className="bg-white border border-[#e5e0d3] rounded-2xl p-6 sm:p-8 shadow-sm hover:border-[#0da89e]/40 transition-all duration-300">
                <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-[#f4f1ea]">
                  {category.icon}
                  <h3 className="font-black text-[#1a1e24] text-base sm:text-lg tracking-tight">{category.title}</h3>
                </div>
                <ul className="space-y-3">
                  {category.specs.map((spec, specIdx) => (
                    <li key={specIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-500 font-medium leading-tight">
                      <span className="w-1.5 h-1.5 bg-[#00b0b9] rounded-full mt-1.5 flex-shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ─── Compliance Certification Frame Strip ─── */}
      <section className="py-16 bg-[#1a1e24] text-[#faf9f6]">
        <div className=" 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 pt-4 border-t border-white/10">
              <span className="text-[9px] font-bold tracking-widest uppercase text-[#0da89e] block mb-1.5">Quality Directives</span>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#faf9f6]">
                Certified Rolling Stock Deployment
              </h2>
            </div>
            
            <div className="lg:col-span-7">
              <div className="flex flex-wrap gap-2 lg:justify-start">
                {["ISO 9001:2015", "RDSO Approved", "IP67 Certified", "Make in India", "Railway Board Compliant"].map((cert, idx) => (
                  <span 
                    key={idx} 
                    className="px-3.5 py-2 border border-white/10 bg-white/[0.02] text-gray-300 text-[10px] sm:text-xs tracking-wide rounded-md font-bold uppercase transition-colors duration-200 hover:border-[#0da89e]/40 hover:bg-white/[0.04]"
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