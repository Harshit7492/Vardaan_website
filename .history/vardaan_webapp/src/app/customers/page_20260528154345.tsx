// "use client";

// import React, { useEffect, useState, useRef } from "react";

// const CUSTOMERS = [
//   {
//     name: "Rail Coach Factory (RCF)",
//     image: "/resources/Customers/Rail_coach_factory.jpg",
//     location: "Kapurthala, Punjab",
//     desc: "A premier coach manufacturing unit of Indian Railways, relying on Vardaan systems for advanced passenger solutions.",
//     founded: "1986",
//     specialty: "Passenger Coach Systems"
//   },
//   {
//     name: "Integral Coach Factory (ICF)",
//     image: "/resources/Customers/Integral_cach _factory.png",
//     location: "Chennai, Tamil Nadu",
//     desc: "The birthplace of Vande Bharat Express. ICF implements our on-board passenger information systems in their high-speed trainsets.",
//     founded: "1955",
//     specialty: "High-Speed Trainsets"
//   },
//   {
//     name: "Indian Railways",
//     image: "/resources/Customers/Indian_railways.png",
//     location: "National Network",
//     desc: "The national carrier of India, deploying Vardaan CCTV and Public Address solutions station-wide for secure transits.",
//     founded: "1853",
//     specialty: "Nationwide Transit Network"
//   },
//   {
//     name: "Modern Coach Factory (MCF)",
//     image: "/resources/Customers/Modern_Coach _factory.jpg",
//     location: "Raebareli, Uttar Pradesh",
//     desc: "State-of-the-art manufacturing facility incorporating Vardaan's robust integrated systems into modern rolling stock.",
//     founded: "2008",
//     specialty: "Modern Rolling Stock"
//   },
// ];

// // Stats data
// const STATS = [
//   { value: "25+", label: "Years of Excellence" },
//   { value: "5000+", label: "Trains Equipped" },
//   { value: "100%", label: "Pan-India Coverage" },
//   { value: "50+", label: " satisfied Partners" },
// ];

// export default function CustomersPage() {
//   const [isVisible, setIsVisible] = useState(false);
//   const statsRef = useRef(null);

//   useEffect(() => {
//     setIsVisible(true);
    
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add("count-up");
//           }
//         });
//       },
//       { threshold: 0.3 }
//     );

//     if (statsRef.current) {
//       observer.observe(statsRef.current);
//     }

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <div className="min-h-screen bg-white font-sans overflow-x-hidden">
      
//       {/* Hero Section - Full Width */}
//       <section className="relative bg-gradient-to-br from-[#212261] via-[#212261] to-[#0da89e] text-white py-24 md:py-32">
//         <div className="absolute inset-0 bg-black/20"></div>
//         <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
//           <div className={`transition-all duration-1000 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
//             <span className="inline-block px-4 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6 tracking-wide">
//               Trusted by Industry Leaders
//             </span>
//             <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
//               Our Valued Customers
//             </h1>
//             <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
//               Partnering with India's premier railway manufacturing units to deliver 
//               cutting-edge technology for safer, smarter journeys
//             </p>
//           </div>
//         </div>
        
//         {/* Wave SVG */}
//         <div className="absolute bottom-0 left-0 right-0">
//           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" fill="white" className="w-full">
//             <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
//           </svg>
//         </div>
//       </section>

//       {/* Introduction Section */}
//       <section className="py-20 bg-white">
//         <div className="max-w-4xl mx-auto px-6 lg:px-8">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl md:text-4xl font-bold text-[#212261] mb-4">
//               Building India's Railway Legacy
//             </h2>
//             <div className="w-20 h-1 bg-[#0da89e] mx-auto rounded-full"></div>
//           </div>
//           <p className="text-gray-600 text-lg leading-relaxed text-center">
//             At <span className="font-semibold text-[#212261]">Vardaan Electronics Industries Pvt. Ltd.</span>, we take immense pride in our 
//             enduring partnerships with the premier production units of Indian Railways. Our 
//             advanced systems are actively deployed across hundreds of passenger trains, 
//             suburban networks, and railway stations nationwide — ensuring clear communication, 
//             enhanced safety, and seamless travel experiences for millions of passengers daily.
//           </p>
//         </div>
//       </section>

//       {/* Stats Section */}
//       <section ref={statsRef} className="bg-gradient-to-r from-[#0da89e] to-[#212261] py-16">
//         <div className="max-w-7xl mx-auto px-6 lg:px-8">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//             {STATS.map((stat, index) => (
//               <div key={index} className="text-center text-white">
//                 <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
//                 <div className="text-sm md:text-base text-white/80">{stat.label}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Customers Grid Section */}
//       <section className="py-20 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <span className="text-[#0da89e] font-semibold tracking-wide uppercase text-sm">
//               Our Partners
//             </span>
//             <h2 className="text-3xl md:text-4xl font-bold text-[#212261] mt-2 mb-4">
//               Manufacturing Excellence Partners
//             </h2>
//             <p className="text-gray-600 max-w-2xl mx-auto">
//               Collaborating with India's most prestigious railway manufacturing units
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             {CUSTOMERS.map((cust, index) => (
//               <div
//                 key={cust.name}
//                 className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
//               >
//                 <div className="relative h-56 overflow-hidden bg-gray-100">
//                   <img
//                     src={cust.image}
//                     alt={cust.name}
//                     className="w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-500"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                 </div>
                
//                 <div className="p-8">
//                   <div className="flex justify-between items-start mb-3">
//                     <h3 className="text-xl font-bold text-[#212261] group-hover:text-[#0da89e] transition-colors">
//                       {cust.name}
//                     </h3>
//                     <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
//                       Est. {cust.founded}
//                     </span>
//                   </div>
                  
//                   <div className="flex items-center gap-1 text-gray-500 text-sm mb-4">
//                     <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
//                       <path d="M12,2C8.13,2,5,5.13,5,9c0,5.25,7,13,7,13s7-7.75,7-13C19,5.13,15.87,2,12,2z M12,11.5c-1.38,0-2.5-1.12-2.5-2.5 s1.12-2.5,2.5-2.5s2.5,1.12,2.5,2.5S13.38,11.5,12,11.5z"/>
//                     </svg>
//                     <span>{cust.location}</span>
//                   </div>
                  
//                   <p className="text-gray-600 text-sm leading-relaxed mb-4">
//                     {cust.desc}
//                   </p>
                  
//                   <div className="pt-4 border-t border-gray-100">
//                     <span className="inline-block px-3 py-1 bg-[#0da89e]/10 text-[#0da89e] text-xs font-semibold rounded-full">
//                       {cust.specialty}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Technology Impact Section */}
//       <section className="py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-6 lg:px-8">
//           <div className="grid md:grid-cols-2 gap-12 items-center">
//             <div>
//               <span className="text-[#0da89e] font-semibold tracking-wide uppercase text-sm">
//                 Our Impact
//               </span>
//               <h2 className="text-3xl md:text-4xl font-bold text-[#212261] mt-2 mb-6">
//                 Transforming Indian Railways
//               </h2>
//               <p className="text-gray-600 leading-relaxed mb-6">
//                 With decades of expertise in railway electronics, Vardaan has been at the 
//                 forefront of India's railway modernization journey. Our comprehensive range 
//                 of products — from Passenger Information Systems to advanced CCTV surveillance 
//                 — are engineered to meet the rigorous demands of Indian railway operations.
//               </p>
//               <div className="space-y-3">
//                 {[
//                   "100% indigenous manufacturing",
//                   "ISO 9001:2015 certified facilities",
//                   "RDSO approved products",
//                   "24/7 technical support network"
//                 ].map((item, idx) => (
//                   <div key={idx} className="flex items-center gap-3">
//                     <div className="w-5 h-5 bg-[#0da89e] rounded-full flex items-center justify-center">
//                       <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
//                         <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
//                       </svg>
//                     </div>
//                     <span className="text-gray-700">{item}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
            
//             <div className="relative">
//               <div className="absolute -inset-4 bg-gradient-to-r from-[#0da89e]/20 to-[#212261]/20 rounded-2xl blur-xl"></div>
//               <div className="relative bg-gray-100 rounded-2xl overflow-hidden">
//                 <div className="aspect-video bg-gradient-to-br from-[#212261] to-[#0da89e] flex items-center justify-center">
//                   <svg className="w-24 h-24 text-white/30" fill="currentColor" viewBox="0 0 24 24">
//                     <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
//                   </svg>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="bg-[#212261] py-20">
//         <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
//           <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
//             Ready to Transform Your Railway Operations?
//           </h2>
//           <p className="text-white/80 text-lg mb-8">
//             Join India's leading railway manufacturers in choosing Vardaan for reliable, 
//             innovative, and future-ready solutions.
//           </p>
//           <button className="bg-[#0da89e] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#0b8a82] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
//             Partner With Us
//           </button>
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
      {/* Full-Screen Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f2a4e] via-[#1a3a6b] to-[#0f2a4e]" />
        
        <img
          src="/resources/company.png"
          alt="Vardaan Electronics"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="absolute inset-0 bg-black/5" />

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

      {/* Introduction - Enhanced */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-[#00b0b9] text-sm font-semibold tracking-wider uppercase mb-3 block">
              Who We Are
            </span>
            <p className="text-2xl md:text-3xl leading-relaxed text-gray-700 font-light">
              Vardaan Electronics Industries Pvt. Ltd. is a rapidly growing <span className="font-semibold text-[#0f2a4e]">ISO 9001:2015 certified</span> manufacturer 
              of advanced electronic systems for Rolling Stock and Railway Infrastructure.
            </p>
          </div>

          {/* Added: Key Differentiators */}
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              {
                icon: "🏭",
                title: "Indigenous Manufacturing",
                desc: "100% Make in India initiative compliant with state-of-the-art production facilities"
              },
              {
                icon: "🔧",
                title: "RDSO Approved",
                desc: "All products meet rigorous Research Designs & Standards Organisation specifications"
              },
              {
                icon: "🎯",
                title: "Pan-India Presence",
                desc: "Serving major railway production units across the country with dedicated support"
              }
            ].map((item, idx) => (
              <div key={idx} className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-lg transition-all duration-300">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-semibold text-[#0f2a4e] mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Added: Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-8 border-t border-gray-100">
            {[
              { value: "4+", label: "Years of Excellence" },
              { value: "50+", label: "Railway Projects" },
              { value: "100%", label: "Client Retention" },
              { value: "24/7", label: "Technical Support" }
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-[#00b0b9]">{stat.value}</div>
                <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision - Enhanced */}
      <section id="mission" className="bg-gray-50 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#00b0b9] text-sm font-semibold tracking-wider uppercase">
              Our Guiding Principles
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0f2a4e] mt-2">
              Mission & Vision
            </h2>
            <div className="w-20 h-1 bg-[#00b0b9] mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00b0b9]/5 rounded-full -mr-16 -mt-16"></div>
              <div className="h-1 w-16 bg-[#00b0b9] rounded mb-8 group-hover:w-24 transition-all" />
              <h2 className="text-4xl font-semibold text-[#0f2a4e] mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                To design and manufacture world-class, reliable railway electronic systems that enhance passenger safety, 
                operational efficiency, and comfort while supporting India's vision of <span className="font-medium text-[#00b0b9]">Atmanirbhar Bharat</span>.
              </p>
              
              {/* Added: Mission Pillars */}
              <div className="flex flex-wrap gap-2 mt-4">
                {["Safety First", "Quality Assured", "Innovation Driven"].map((pill, idx) => (
                  <span key={idx} className="text-xs px-3 py-1 bg-gray-100 text-gray-600 rounded-full">
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            {/* Vision */}
            <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#1a3a6b]/5 rounded-full -mr-16 -mt-16"></div>
              <div className="h-1 w-16 bg-[#1a3a6b] rounded mb-8 group-hover:w-24 transition-all" />
              <h2 className="text-4xl font-semibold text-[#0f2a4e] mb-6">Our Vision</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                To become the most trusted indigenous manufacturer of integrated railway electronics in India, 
                setting global standards in quality, innovation, and reliability.
              </p>
              
              {/* Added: Vision Goals */}
              <div className="flex flex-wrap gap-2 mt-4">
                {["Global Standards", "Market Leadership", "Trusted Partner"].map((pill, idx) => (
                  <span key={idx} className="text-xs px-3 py-1 bg-gray-100 text-gray-600 rounded-full">
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Added: Core Values Integration */}
          <div className="mt-16 bg-gradient-to-r from-[#0f2a4e] to-[#1a3a6b] rounded-2xl p-8 text-white">
            <div className="text-center mb-8">
              <span className="text-[#00b0b9] text-sm font-semibold tracking-wider">What We Stand For</span>
              <h3 className="text-2xl font-bold mt-2">Our Core Values</h3>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { letter: "I", word: "Integrity", desc: "Uncompromising ethics in every action" },
                { letter: "N", word: "Innovation", desc: "Continuous improvement & R&D focus" },
                { letter: "D", word: "Dedication", desc: "Commitment to customer success" },
                { letter: "I", word: "Impact", desc: "Creating meaningful change in mobility" }
              ].map((value, idx) => (
                <div key={idx} className="text-center">
                  <div className="w-12 h-12 mx-auto bg-[#00b0b9]/20 rounded-full flex items-center justify-center text-2xl font-bold text-[#00b0b9] mb-3">
                    {value.letter}
                  </div>
                  <div className="font-semibold mb-1">{value.word}</div>
                  <div className="text-xs text-gray-300">{value.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section - Enhanced (Dot icons removed) */}
      <section id="expertise" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#00b0b9] text-sm font-semibold tracking-wider uppercase">
              Technical Capabilities
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0f2a4e] mt-2">
              Core Expertise
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto mt-4">
              Delivering cutting-edge railway electronics engineered for Indian operating conditions
            </p>
            <div className="w-20 h-1 bg-[#00b0b9] mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Public Address Systems",
                desc: "High-intelligibility audio systems with emergency announcement priority and multi-zone control.",
                features: ["100W to 500W configurations", "IP65 rated outdoor speakers", "Emergency battery backup"],
                icon: "📢"
              },
              {
                title: "Passenger Information Systems",
                desc: "Real-time dynamic LED and TFT displays delivering accurate journey information.",
                features: ["GPS synchronized timing", "Multi-language support", "Automatic voice announcements"],
                icon: "📺"
              },
              {
                title: "Integrated Platform Information Systems",
                desc: "Advanced IPIS solutions providing live train status and platform management.",
                features: ["Real-time train tracking", "Digital display boards", "Centralized control room"],
                icon: "🚉"
              },
              {
                title: "CCTV Surveillance Solutions",
                desc: "Rugged, high-definition video surveillance systems engineered for harsh railway conditions.",
                features: ["1080p to 4K resolution", "30-day storage", "Vibration-resistant design"],
                icon: "🎥"
              }
            ].map((item, index) => (
              <div 
                key={index}
                className="group p-8 border border-gray-100 hover:border-[#00b0b9] rounded-3xl transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="text-3xl mb-6">{item.icon}</div>
                <h3 className="text-2xl font-semibold mb-4 text-[#0f2a4e]">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{item.desc}</p>
                
                {/* Added: Feature List */}
                <div className="pt-4 border-t border-gray-100">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Key Features</p>
                  <ul className="space-y-1">
                    {item.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-gray-500 flex items-center gap-2">
                        <span className="text-[#00b0b9]">✓</span> {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Added: Certifications & Compliance */}
          <div className="mt-16 bg-gray-50 rounded-2xl p-8">
            <div className="text-center mb-8">
              <span className="text-[#00b0b9] text-sm font-semibold tracking-wider uppercase">
                Quality Assurance
              </span>
              <h3 className="text-xl font-bold text-[#0f2a4e] mt-1">Certifications & Compliance</h3>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              {["ISO 9001:2015", "RDSO Approved", "Make in India", "Railway Board Compliant"].map((cert, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                  <div className="w-2 h-2 bg-[#00b0b9] rounded-full"></div>
                  <span className="text-sm font-medium text-gray-700">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Bar - Keep as is */}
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