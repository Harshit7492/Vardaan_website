"use client";

import React, { useEffect, useState, useRef } from "react";

const CUSTOMERS = [
  {
    name: "Rail Coach Factory (RCF)",
    image: "/resources/Customers/Rail_coach_factory.jpg",
    location: "Kapurthala, Punjab",
    desc: "A premier coach manufacturing unit of Indian Railways, relying on Vardaan systems for advanced passenger solutions.",
    founded: "1986",
    specialty: "Passenger Coach Systems"
  },
  {
    name: "Integral Coach Factory (ICF)",
    image: "/resources/Customers/Integral_cach _factory.png",
    location: "Chennai, Tamil Nadu",
    desc: "The birthplace of Vande Bharat Express. ICF implements our on-board passenger information systems in their high-speed trainsets.",
    founded: "1955",
    specialty: "High-Speed Trainsets"
  },
  {
    name: "Indian Railways",
    image: "/resources/Customers/Indian_railways.png",
    location: "National Network",
    desc: "The national carrier of India, deploying Vardaan CCTV and Public Address solutions station-wide for secure transits.",
    founded: "1853",
    specialty: "Nationwide Transit Network"
  },
  {
    name: "Modern Coach Factory (MCF)",
    image: "/resources/Customers/Modern_Coach _factory.jpg",
    location: "Raebareli, Uttar Pradesh",
    desc: "State-of-the-art manufacturing facility incorporating Vardaan's robust integrated systems into modern rolling stock.",
    founded: "2008",
    specialty: "Modern Rolling Stock"
  },
];

// Stats data
const STATS = [
  { value: "25+", label: "Years of Excellence" },
  { value: "5000+", label: "Trains Equipped" },
  { value: "100%", label: "Pan-India Coverage" },
  { value: "50+", label: " satisfied Partners" },
];

export default function CustomersPage() {
  const [isVisible, setIsVisible] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    setIsVisible(true);
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("count-up");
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
      
      {/* Hero Section - Full Width */}
      <section className="relative bg-gradient-to-br from-[#212261] via-[#212261] to-[#0da89e] text-white py-24 md:py-32">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className={`transition-all duration-1000 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <span className="inline-block px-4 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6 tracking-wide">
              Trusted by Industry Leaders
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              Our Valued Customers
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              Partnering with India's premier railway manufacturing units to deliver 
              cutting-edge technology for safer, smarter journeys
            </p>
          </div>
        </div>
        
        {/* Wave SVG */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" fill="white" className="w-full">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#212261] mb-4">
              Building India's Railway Legacy
            </h2>
            <div className="w-20 h-1 bg-[#0da89e] mx-auto rounded-full"></div>
          </div>
          <p className="text-gray-600 text-lg leading-relaxed text-center">
            At <span className="font-semibold text-[#212261]">Vardaan Electronics Industries Pvt. Ltd.</span>, we take immense pride in our 
            enduring partnerships with the premier production units of Indian Railways. Our 
            advanced systems are actively deployed across hundreds of passenger trains, 
            suburban networks, and railway stations nationwide — ensuring clear communication, 
            enhanced safety, and seamless travel experiences for millions of passengers daily.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="bg-gradient-to-r from-[#0da89e] to-[#212261] py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, index) => (
              <div key={index} className="text-center text-white">
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-sm md:text-base text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customers Grid Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#0da89e] font-semibold tracking-wide uppercase text-sm">
              Our Partners
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#212261] mt-2 mb-4">
              Manufacturing Excellence Partners
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Collaborating with India's most prestigious railway manufacturing units
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CUSTOMERS.map((cust, index) => (
              <div
                key={cust.name}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  <img
                    src={cust.image}
                    alt={cust.name}
                    className="w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <div className="p-8">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-[#212261] group-hover:text-[#0da89e] transition-colors">
                      {cust.name}
                    </h3>
                    <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
                      Est. {cust.founded}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-1 text-gray-500 text-sm mb-4">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12,2C8.13,2,5,5.13,5,9c0,5.25,7,13,7,13s7-7.75,7-13C19,5.13,15.87,2,12,2z M12,11.5c-1.38,0-2.5-1.12-2.5-2.5 s1.12-2.5,2.5-2.5s2.5,1.12,2.5,2.5S13.38,11.5,12,11.5z"/>
                    </svg>
                    <span>{cust.location}</span>
                  </div>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {cust.desc}
                  </p>
                  
                  <div className="pt-4 border-t border-gray-100">
                    <span className="inline-block px-3 py-1 bg-[#0da89e]/10 text-[#0da89e] text-xs font-semibold rounded-full">
                      {cust.specialty}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Impact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[#0da89e] font-semibold tracking-wide uppercase text-sm">
                Our Impact
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#212261] mt-2 mb-6">
                Transforming Indian Railways
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                With decades of expertise in railway electronics, Vardaan has been at the 
                forefront of India's railway modernization journey. Our comprehensive range 
                of products — from Passenger Information Systems to advanced CCTV surveillance 
                — are engineered to meet the rigorous demands of Indian railway operations.
              </p>
              <div className="space-y-3">
                {[
                  "100% indigenous manufacturing",
                  "ISO 9001:2015 certified facilities",
                  "RDSO approved products",
                  "24/7 technical support network"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-[#0da89e] rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
                      </svg>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#0da89e]/20 to-[#212261]/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-gray-100 rounded-2xl overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-[#212261] to-[#0da89e] flex items-center justify-center">
                  <video
                    src="/resources/Customers/technology-impact.mp4"
                    autoPlay
                    loop
                    muted
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "https://www.w3schools.com/html/mov_bbb.mp4";
                    }}
                  />
                </div>
              
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#212261] py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Railway Operations?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Join India's leading railway manufacturers in choosing Vardaan for reliable, 
            innovative, and future-ready solutions.
          </p>
          <button className="bg-[#0da89e] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#0b8a82] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            Partner With Us
          </button>
        </div>
      </section>
    </div>
  );
}