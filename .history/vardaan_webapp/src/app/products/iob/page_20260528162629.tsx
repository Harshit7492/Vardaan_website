// "use client";

// import React, { useEffect, useState } from "react";

// const PRODUCTS = [
//   {
//     name: "Wi-Fi Access Point (Interior)",
//     image: "/resources/IOB/IOB1.png",
//     desc: "High-throughput on-board Wi-Fi transmitter optimized for metallic rolling stock interiors, allowing passengers continuous access to intranet files.",
//   },
//   {
//     name: "IOB Infotainment Content Server",
//     image: "/resources/IOB/IOB2.png",
//     desc: "Centralized server hosting multiple terabytes of storage, delivering media content, local route guide databases, and real-time updates directly to on-board access points.",
//   },
// ];

// export default function IobPage() {
//   const [animate, setAnimate] = useState(false);

//   useEffect(() => {
//     setAnimate(true);
//   }, []);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#0da89e] to-[#212261] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center font-sans">
//       <div
//         className={`max-w-5xl w-full bg-white rounded-2xl shadow-2xl p-8 sm:p-12 transition-all duration-1000 transform ${
//           animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
//         }`}
//       >
//         {/* Title */}
//         <div className="relative mb-10 pb-4 border-b border-gray-100">
//           <h2 className="text-3xl sm:text-4xl font-extrabold text-[#212261] tracking-tight uppercase border-l-4 border-[#0da89e] pl-4">
//             Information On Board (IOB)
//           </h2>
//           <p className="text-xs text-gray-400 mt-1 pl-4">Locomotive and coach-level infotainment servers</p>
//         </div>

//         {/* Introduction */}
//         <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-justify mb-10">
//           Our Information On Board (IOB) systems transform standard commutes into connected digital experiences. With heavy-duty content servers supplying robust intranet portals and anti-shock SSD matrices, passengers can seamlessly browse travel info and entertainment during train journeys.
//         </p>

//         {/* Product Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//           {PRODUCTS.map((prod) => (
//             <div
//               key={prod.name}
//               className="bg-gray-50 rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center group"
//             >
//               {/* Image Frame */}
//               <div className="w-full h-56 rounded-xl bg-white p-4 border border-gray-100 flex items-center justify-center overflow-hidden mb-6 shadow-inner relative">
//                 <img
//                   src={prod.image}
//                   alt={prod.name}
//                   className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
//                 />
//               </div>

//               {/* Text Meta */}
//               <h3 className="text-lg font-bold text-[#212261] mb-2 group-hover:text-[#0da89e] transition-colors">
//                 {prod.name}
//               </h3>
//               <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
//                 {prod.desc}
//               </p>
//             </div>
//           ))}
//         </div>

//       </div>
//     </div>
//   );
// }


"use client";

import React, { useEffect, useState, useRef } from "react";

const PRODUCTS = [
  {
    name: "Wi-Fi Access Point (Interior)",
    image: "/resources/IOB/IOB1.png",
    desc: "High-throughput on-board Wi-Fi transmitter optimized for metallic rolling stock interiors, allowing passengers continuous access to intranet files.",
    features: ["802.11ac standard", "Metallic shell penetration", "Multiple SSID support", "Secure encryption"],
    type: "Connectivity Hardware"
  },
  {
    name: "IOB Infotainment Content Server",
    image: "/resources/IOB/IOB2.png",
    desc: "Centralized server hosting multiple terabytes of storage, delivering media content, local route guide databases, and real-time updates directly to on-board access points.",
    features: ["Multi-terabyte storage", "SSD shock protection", "Real-time updates", "Content management system"],
    type: "Content Server"
  },
];

const FEATURES = [
  {
    title: "Seamless Connectivity",
    description: "High-speed Wi-Fi access points optimized for metallic railway environments",
    icon: "M8 16l2.879-2.879m0 0a3 3 0 104.243-4.242 3 3 0 00-4.243 4.242zM21 12a9 9 0 11-18 0 9 9 0 0118 0z"
  },
  {
    title: "Rich Content Library",
    description: "Terabytes of movies, music, games, and local travel information",
    icon: "M4 6h16M4 12h16M4 18h16"
  },
  {
    title: "Real-Time Updates",
    description: "Live train status, station alerts, and schedule changes delivered instantly",
    icon: "M12 8v4l3 3M12 2a10 10 0 100 20 10 10 0 000-20z"
  },
  {
    title: "Rugged Design",
    description: "Anti-shock SSD matrices built to withstand railway vibrations",
    icon: "M3 12h1m8-9v1m8 8h1M5 5l1 1m12-1l-1 1M5 19l1-1m12 1l-1-1"
  },
];

const BENEFITS = [
  {
    title: "For Passengers",
    items: ["Free onboard entertainment", "Local route information", "Digital journey assistant", "Multi-language support"]
  },
  {
    title: "For Operators",
    items: ["Passenger engagement metrics", "Content usage analytics", "Remote content updates", "Low maintenance costs"]
  }
];

const STATS = [
  { value: "2,000+", label: "Coaches Connected" },
  { value: "10M+", label: "Annual Passengers" },
  { value: "500+", label: "Content Hours" },
  { value: "99.5%", label: "System Availability" },
];

export default function IobPage() {
  const [animate, setAnimate] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsAnimate, setStatsAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStatsAnimate(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0f2a4e] via-[#1a3a6b] to-[#0da89e] text-white overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-white/5 animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full bg-white/5 animate-pulse delay-1000"></div>
          <div className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full bg-white/5 animate-pulse delay-700"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28 lg:py-32">
          <div className={`text-center transition-all duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-[#0da89e] rounded-full animate-pulse"></span>
              <span className="text-xs font-semibold uppercase tracking-wider">Passenger Experience Solutions</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
              Information On Board (IOB)
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              Transform train journeys into connected digital experiences with onboard infotainment and Wi-Fi solutions
            </p>
          </div>
        </div>
        
        {/* Wave separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" fill="white" className="w-full">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, idx) => (
              <div
                key={idx}
                className={`text-center transition-all duration-700 transform ${
                  statsAnimate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <div className="text-3xl md:text-4xl font-bold text-[#0da89e] mb-2">{stat.value}</div>
                <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className={`text-center transition-all duration-700 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <span className="text-[#0da89e] text-sm font-semibold tracking-wider uppercase">Overview</span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#212261] mt-2 mb-6">
              Connected Journeys, Enhanced Experiences
            </h2>
            <div className="w-20 h-1 bg-[#0da89e] mx-auto mb-8 rounded-full"></div>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              Our Information On Board (IOB) systems transform standard commutes into connected digital experiences. 
              With heavy-duty content servers supplying robust intranet portals and anti-shock SSD matrices, passengers 
              can seamlessly browse travel info and entertainment during train journeys.
            </p>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#0da89e] text-sm font-semibold tracking-wider uppercase">Why Choose IOB</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#212261] mt-2 mb-4">
              Transforming Passenger Experience
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Complete onboard entertainment and information solution for modern railway coaches
            </p>
            <div className="w-20 h-1 bg-[#0da89e] mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feature, idx) => (
              <div
                key={idx}
                className={`text-center p-6 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                  animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="w-14 h-14 bg-[#0da89e]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-7 h-7 text-[#0da89e]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d={feature.icon} />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-[#212261] mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Grid Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#0da89e] text-sm font-semibold tracking-wider uppercase">Our Solutions</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#212261] mt-2 mb-4">
              Complete IOB Ecosystem
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Integrated hardware and software solution for onboard connectivity and entertainment
            </p>
            <div className="w-20 h-1 bg-[#0da89e] mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PRODUCTS.map((prod, index) => (
              <div
                key={prod.name}
                className={`group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                  animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="flex flex-col md:flex-row">
                  {/* Image Container */}
                  <div className="relative md:w-2/5 h-56 md:h-auto overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className={`w-full h-full object-contain p-6 transition-all duration-500 ${
                        hoveredIndex === index ? "scale-110" : "scale-100"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Type Badge */}
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 shadow-md">
                      <span className="text-xs font-semibold text-[#212261]">{prod.type}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="md:w-3/5 p-6">
                    <h3 className="text-xl font-bold text-[#212261] mb-3 group-hover:text-[#0da89e] transition-colors">
                      {prod.name}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {prod.desc}
                    </p>
                    
                    {/* Features */}
                    <div className="pt-4 border-t border-gray-100">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Key Features</p>
                      <div className="flex flex-wrap gap-2">
                        {prod.features.map((feature, idx) => (
                          <span
                            key={idx}
                            className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section - Dual Column */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#0da89e] text-sm font-semibold tracking-wider uppercase">Value Proposition</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#212261] mt-2 mb-4">
              Benefits for All Stakeholders
            </h2>
            <div className="w-20 h-1 bg-[#0da89e] mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {BENEFITS.map((benefit, idx) => (
              <div key={idx} className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-all hover:-translate-y-1">
                <h3 className="text-xl font-bold text-[#212261] mb-6 flex items-center gap-2">
                  <span className="w-1 h-6 bg-[#0da89e] rounded-full"></span>
                  {benefit.title}
                </h3>
                <ul className="space-y-3">
                  {benefit.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-center gap-3 text-gray-600">
                      <svg className="w-5 h-5 text-[#0da89e]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specifications Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#0da89e] text-sm font-semibold tracking-wider uppercase">Technical Excellence</span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#212261] mt-2 mb-4">
              Railway-Grade Specifications
            </h2>
            <div className="w-20 h-1 bg-[#0da89e] mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Hardware Durability",
                specs: ["Anti-shock SSD storage", "-25°C to 70°C operating", "IP54 rated access points", "Vibration resistant design"],
              },
              {
                title: "Network Capability",
                specs: ["802.11ac Wave 2", "Dual-band 2.4/5 GHz", "Up to 200 concurrent users", "Secure VPN tunneling"],
              },
              {
                title: "Content Management",
                specs: ["Centralized CMS", "Automated content sync", "Usage analytics dashboard", "Remote diagnostics"],
              },
            ].map((category, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 hover:shadow-lg transition-all">
                <h3 className="text-lg font-bold text-[#212261] mb-4">{category.title}</h3>
                <ul className="space-y-2">
                  {category.specs.map((spec, specIdx) => (
                    <li key={specIdx} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 bg-[#0da89e] rounded-full"></span>
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Compliance Section */}
      <section className="py-16 bg-gradient-to-r from-[#0f2a4e] to-[#1a3a6b] text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-[#0da89e] text-sm font-semibold tracking-wider uppercase">Quality Assurance</span>
          <h2 className="text-2xl md:text-3xl font-bold mt-2 mb-6">
            Certified Railway Solutions
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {["ISO 9001:2015", "RDSO Approved", "IRIS Certified", "Make in India", "Railway Board Compliant"].map((cert, idx) => (
              <span key={idx} className="px-4 py-2 bg-white/10 rounded-lg text-sm font-medium backdrop-blur-sm">
                {cert}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-[#212261] mb-4">
            Upgrade Your Passenger Experience
          </h2>
          <p className="text-gray-600 mb-8">
            Contact our team to learn how IOB solutions can transform your passenger experience
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-gradient-to-r from-[#212261] to-[#0da89e] text-white rounded-xl font-semibold hover:shadow-lg transition-all hover:-translate-y-1">
              Request a Demo
            </button>
            <button className="px-8 py-3 border-2 border-[#212261] text-[#212261] rounded-xl font-semibold hover:bg-[#212261] hover:text-white transition-all">
              Download Brochure
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}