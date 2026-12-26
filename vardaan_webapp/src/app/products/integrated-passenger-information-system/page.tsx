"use client";

import React, { useEffect, useState } from "react";
import { Monitor, Server, LayoutGrid, ListTree, Eye, Settings, ShieldCheck, Radio, Zap, Clock, Users, ArrowRight } from "lucide-react";

const IPIS_PRODUCTS = [
  {
    id: 1,
    name: "Coach Guidance Display Board (CGDB)",
    image: "/resources/ipis/Coach_Guidance_Display_Board.jpeg",
    desc: "High-visibility LED display unit installed at coach entrances providing real-time coach numbering, platform alignment, and train identification for arriving services.",
    type: "Platform & Coach Display",
    features: ["High-brightness LED matrix", "Real-time coach mapping", "Platform alignment indicators", "Weather-resistant enclosure"],
  },
  {
    id: 2,
    name: "Central Data Controller (CDC)",
    image: "/resources/ipis/CDC_central_data_controller.jpeg",
    desc: "The central intelligence unit responsible for aggregating, processing, and distributing train data across the entire station IPIS network.",
    type: "Core Processing Unit",
    features: ["Multi-station data synchronization", "Fault-tolerant architecture", "Real-time protocol handling", "Redundant power backup"],
  },
  {
    id: 3,
    name: "Platform Display Board (PDB)",
    image: "/resources/ipis/Train_information_board.jpeg",
    desc: "The Platform Display Board (PDB) delivers real-time passenger transit information, including train numbers, names, scheduled times, and exact platform assignments. It provides dynamic updates on arrival or departure statuses, tracking delays and route modifications to keep travelers accurately informed. Additionally, the system displays route contexts, public safety announcements, and emergency alerts on a high-visibility, multi-lingual interface. ",
    type: "Station-Wide Display",
    features: ["Full-color high-resolution", "Multi-language support", "Dynamic content updates", "Anti-glare surface"],
  },
  {
    id: 4,
    name: "Multiline Display Board (MLDB)",
    image: "/resources/ipis/MLDB.jpeg",
    desc: "Configurable multi-line LED boards providing comprehensive train running information, platform allocation, and next-service details.",
    type: "Multi-Line Information",
    features: ["Variable line configuration", "High refresh rate", "Remote content management", "Energy-efficient operation"],
  },
    {
    "id": 5,
    "name": "At-A-Glance Display Board (AGDB)",
    "image": "/resources/ipis/AtAGlance.jpeg",
    "desc": "A high-visibility electronic summary system installed at platform entry points to provide instant passenger orientation. It acts as an integrated system that cross-references train schedules from the Platform Display Board (PDB) with real-time coach compositions from the Coach Guidance Display Board (CGDB), allowing passengers to quickly locate their assigned platform and exact boarding zone before stepping onto the platform deck.",
    "type": "Summary Display",
    "features": [
      "Ultra-bright compact design",
      "Quick-glance readability",
      "Modular mounting options",
      "Low power consumption"
    ]
  },
  //   {
  //   "id": 6,
  //   "name": "Platform Display Controller (PDC)",
  //   "image": "/resources/ipis/Platform_Display_Controller.jpeg",
  //   "desc": "A dedicated micro-controller system designed to manage and synchronize data delivery for an entire individual platform. It receives real-time operational data from the Central Data Controller (CDC) and systematically distributes it to local platform peripherals, including Coach Guidance Display Boards (CGDB), Platform Display Boards (PFD), and other connected terminal devices.",
  //   "type": "Display Management",
  //   "features": [
  //     "Per-platform synchronization",
  //     "Local buffering & failover",
  //     "Diagnostic monitoring",
  //     "Seamless integration"
  //   ]
  // },
   {
    "id": 6,
    "name": "Indoor Video Display Board (IVDB)",
    "image": "/resources/ipis/Indoor_Video_Display.jpeg",
    "desc": "High-definition indoor display units deployed across station concourses, ticketing halls, and waiting lounges. They deliver dynamic content including real-time train schedules, critical safety announcements, and commercial promotional material.",
    "type": "Display Management",
    "features": [
      "Per-platform synchronization",
      "Local buffering & failover",
      "Diagnostic monitoring",
      "Seamless integration"
    ]
  },

      {
    "id": 7,
    "name": "Outdoor Video Display Board (OVDB)",
    "image": "/resources/ipis/Outdoor_Video_Display_Board.jpeg",
    "desc": "Ruggedized, high-brightness outdoor display units engineered for station platforms, open walkways, and entry gates. Features weather-resistant IP65/IP66 waterproof and dustproof housing designed to ensure maximum visibility in open-air environments while serving real-time train data, safety alerts, and dynamic content.",
    "type": "Display Management",
    "features": [
      "Per-platform synchronization",
      "Local buffering & failover",
      "Diagnostic monitoring",
      "Seamless integration"
    ]
  }

];

const FEATURES = [
  {
    title: "Real-Time Data Integration",
    description: "Seamless connectivity with train control systems and station servers for instant updates across all display units.",
    icon: <Clock className="w-5 h-5 text-[#0da89e]" />
  },
  {
    title: "High Visibility Architecture",
    description: "Engineered with sunlight-readable LED technology and optimized viewing angles for all weather conditions.",
    icon: <Eye className="w-5 h-5 text-[#0da89e]" />
  },
  {
    title: "Centralized Management",
    description: "Unified control through the CDC with remote monitoring, diagnostics, and content scheduling capabilities.",
    icon: <Server className="w-5 h-5 text-[#0da89e]" />
  },
  {
    title: "Passenger-Centric Design",
    description: "Intuitive information hierarchy and multilingual support ensuring accessibility for all passengers.",
    icon: <Users className="w-5 h-5 text-[#0da89e]" />
  },
];

export default function IPISComponent() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#1a1e24] font-sans antialiased overflow-x-hidden selection:bg-neutral-200">
      
      {/* ─── Premium Cream Minimal Hero Section ─── */}
      <section className="relative bg-white pt-24 sm:pt-32 pb-16 sm:pb-24 overflow-hidden border-b border-[#e5e0d3]">
        <div 
          className="absolute inset-0 opacity-[0.035] pointer-events-none" 
          style={{ 
            backgroundImage: "linear-gradient(#1a1e24 1px, transparent 1px), linear-gradient(90deg, #1a1e24 1px, transparent 1px)", 
            backgroundSize: "40px 40px" 
          }} 
        />

        <div className="3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
            
            {/* Left Frame Content Area */}
            <div className={`lg:col-span-7 space-y-6 text-left transition-all cubic-bezier(0.16, 1, 0.3, 1) duration-1000 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <div className="flex justify-start">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#faf9f6] border border-[#e5e0d3] rounded-md text-[10px] font-bold tracking-widest uppercase text-gray-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0da89e]" />
                  Vardaan Electronics Industries Pvt. Ltd. • Passenger Information
                </span>
              </div>
              
              <h1 className="text-3xl sm:text-5xl lg:text-6xl 2xl:text-7xl font-black tracking-tight leading-[1.1] text-[#1a1e24]">
                IPIS Hardware{" "}
                <span className="text-[#0da89e] block lg:inline">Architecture</span>
              </h1>
              
              <p className="text-gray-500 text-sm sm:text-base lg:text-lg font-medium leading-relaxed max-w-2xl">
                Advanced Integrated Passenger Information System delivering real-time, reliable, and crystal-clear information across railway stations.
              </p>
            </div>

            {/* Right Frame Structural Matrices */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {[
                { label: "Display Technology", val: "High-Brightness LED", icon: <Monitor className="w-5 h-5 text-[#0da89e]" /> },
                { label: "System Reliability", val: "Redundant Architecture", icon: <ShieldCheck className="w-5 h-5 text-[#0da89e]" /> },
                { label: "Update Frequency", val: "Real-Time", icon: <Zap className="w-5 h-5 text-[#0da89e]" /> },
                { label: "Network Integration", val: "IEC 61850 Ready", icon: <Radio className="w-5 h-5 text-[#0da89e]" /> }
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
        <div className="3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-4 pt-4 border-t-2 border-[#0da89e]">
              <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400 block mb-2">System Overview</span>
              <h2 className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">
                Intelligent Passenger Information System
              </h2>
            </div>
            <div className="lg:col-span-8 pt-2 lg:pt-4 lg:border-t lg:border-[#e5e0d3]">
              <p className="text-gray-500 text-sm sm:text-base 2xl:text-lg font-medium leading-relaxed">
                Vardaan Electronics Industries Pvt. Ltd.'s IPIS solution provides a robust, scalable, and highly reliable passenger guidance ecosystem. From central data processing to distributed display units, every component is engineered for continuous 24/7 operation in demanding railway environments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Advanced Capabilities Feature Matrix ─── */}
      <section className="py-16 sm:py-24 bg-[#faf9f6] border-b border-[#e5e0d3]">
        <div className="3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
          
          <div className="mb-12 pt-4 border-t-2 border-[#0da89e] max-w-xs sm:max-w-sm">
            <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400 block mb-1.5">Core Capabilities</span>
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
            <h2 className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">Complete IPIS Ecosystem</h2>
          </div>

          <div className="space-y-20 sm:space-y-28 lg:space-y-36 2xl:space-y-44">
            {IPIS_PRODUCTS.map((prod, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={prod.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 xl:gap-20 items-center"
                >
                  {/* Image Mounting Bracket */}
                  <div className={`lg:col-span-6 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                    <div className="bg-[#faf9f6] border border-[#e5e0d3] sm:p-6 flex items-center justify-center shadow-sm relative group overflow-hidden rounded-2xl">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="object-contain max-h-[420px] opacity-90 transition-transform cubic-bezier(0.16, 1, 0.3, 1) duration-500 group-hover:scale-105"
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
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-3">Key Features</p>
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
        <div className="3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
          
          <div className="mb-12 pt-4 border-t-2 border-[#0da89e] max-w-xs sm:max-w-md">
            <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400 block mb-1.5">Engineering Matrix</span>
            <h2 className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-[#1a1e24] tracking-tight">Railway-Grade Specifications</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Display & Visibility",
                icon: <Monitor className="w-4 h-4 text-[#0da89e]" />,
                specs: ["High-brightness LED (≥5000 nits)", "160°+ Wide Viewing Angle", "Auto brightness adjustment", "Anti-reflective coating"],
              },
              {
                title: "System Architecture",
                icon: <Server className="w-4 h-4 text-[#0da89e]" />,
                specs: ["Centralized CDC Control", "Ethernet + Fiber Optic Ready", "Redundant communication paths", "Hot-swappable modules"],
              },
              {
                title: "Operational Resilience",
                icon: <ShieldCheck className="w-4 h-4 text-[#0da89e]" />,
                specs: ["IP65 / NEMA 4X Enclosures", "-10°C to +55°C Operating Range", "EN 50155 Railway Certified", "Surge & Lightning Protection"],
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
        <div className="3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 pt-4 border-t border-white/10">
              <span className="text-[9px] font-bold tracking-widest uppercase text-[#0da89e] block mb-1.5">Quality Directives</span>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#faf9f6]">
                Certified Railway Deployment
              </h2>
            </div>
            
            <div className="lg:col-span-7">
              <div className="flex flex-wrap gap-2 lg:justify-start">
                {["RDSO Approved", "ISO 9001:2015", "CRIS Integrated", "Make in India", "IRSE Compliant"].map((cert, idx) => (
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