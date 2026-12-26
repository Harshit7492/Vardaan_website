"use client";

import React, { useState, useRef } from "react";
import { X, ZoomIn, ZoomOut, Move, ChevronLeft, ChevronRight, Volume2, ShieldAlert, Cpu } from "lucide-react";

export default function PublicAddressPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const imageContainerRef = useRef<HTMLDivElement>(null);

  const galleryImages = [
    {
      id: 1,
      src: "/resources/pa/Class-D_audio_amplifier.jpeg",
      title: "Class-D Audio Power Amplifier",
      description: "High-efficiency, shock-rated digital amplifier with built-in channel redundancy."
    },
    {
      id: 2,
      src: "/resources/pa/Cab_Audio.jpeg",
      title: "Cab Audio Control Unit (HMI)",
      description: "Driver/Guard interface featuring a ruggedized gooseneck microphone and priority toggle switches."
    },
    // {
    //   id: 3,
    //   src: "https://images.unsplash.com/photo-1610348725531-843dff14a9da?auto=format&fit=crop&w=800&q=80",
    //   title: "Ambient Noise Sensor (ANS)",
    //   description: "Intelligent microphone unit that dynamically adjusts broadcast volume based on background train noise."
    // },
    {
      id: 6,
      src: "/resources/pa/External_Trackspeaker.jpeg",
      title: "External Trackside Speaker",
      description: "Weatherproof (IP66) external speaker for platform announcements and warning signals."
    },
  ];

  const handleZoomIn = () => {
    if (zoomLevel < 3) setZoomLevel(prev => prev + 0.25);
  };

  const handleZoomOut = () => {
    if (zoomLevel > 0.5) setZoomLevel(prev => prev - 0.25);
  };

  const handleResetZoom = () => {
    setZoomLevel(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoomLevel > 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && zoomLevel > 1) {
      const newX = e.clientX - dragStart.x;
      const newY = e.clientY - dragStart.y;
      setPosition({ x: newX, y: newY });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const openModal = (index: number) => {
    setSelectedImage(index);
    setZoomLevel(1);
    setPosition({ x: 0, y: 0 });
  };

  const closeModal = () => {
    setSelectedImage(null);
    setZoomLevel(1);
    setPosition({ x: 0, y: 0 });
  };

  const nextImage = () => {
    if (selectedImage !== null && selectedImage < galleryImages.length - 1) {
      setSelectedImage(selectedImage + 1);
      setZoomLevel(1);
      setPosition({ x: 0, y: 0 });
    }
  };

  const prevImage = () => {
    if (selectedImage !== null && selectedImage > 0) {
      setSelectedImage(selectedImage - 1);
      setZoomLevel(1);
      setPosition({ x: 0, y: 0 });
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#1e2229] font-sans overflow-x-hidden antialiased">
      
      {/* Premium Cream Minimal Hero Section */}
      <section className="relative min-h-[75vh] flex items-center bg-gradient-to-br from-[#fdfdfc] via-[#faf9f6] to-[#f3efe6] pt-24 pb-16 border-b border-[#e8e4d9]">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0da89e]/5 rounded-full blur-[100px]" />
          <div 
          className="absolute inset-0 opacity-[0.035] pointer-events-none" 
          style={{ 
            backgroundImage: "linear-gradient(#1a1e24 1px, transparent 1px), linear-gradient(90deg, #1a1e24 1px, transparent 1px)", 
            backgroundSize: "40px 40px" 
          }} 
        />
        </div>

        <div className="relative mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2.5 bg-[#f4f1ea] border border-[#e2ddd0] px-4 py-1.5 rounded-full shadow-sm">
                <span className="w-2 h-2 bg-[#0da89e] rounded-full animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest text-gray-600">
                  Vardaan Electronics Industries Pvt. Ltd. • Signaling & Sound Division
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-[#1a1e24]">
                Train Public Address &
                <span className="block mt-2 text-[#0da89e]">
                  Emergency Intercom
                </span>
              </h1>
              
              <p className="text-gray-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Vardaan Electronics Industries Pvt. Ltd. delivers failsafe, high-intelligibility audio broadcasts across passenger trains. Built with automated route voice announcements, active ambient noise compensation, and multi-channel crew intercoms.
              </p>
            </div>

            {/* Right Content - Technical Metrics Grid */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {/* {[
                { label: "Speech Intelligibility", val: "STI > 0.65", icon: <Volume2 className="w-5 h-5 text-[#0da89e]" /> },
                { label: "Railway Certified", val: "EN 50155", icon: <Cpu className="w-5 h-5 text-[#0da89e]" /> },
                { label: "Safety Integrity Level", val: "SIL 2 Rated", icon: <ShieldAlert className="w-5 h-5 text-[#0da89e]" /> },
                { label: "Inter-Vehicular Standard", val: "UIC 568", icon: <Volume2 className="w-5 h-5 text-[#0da89e]" /> }
              ].map((metric, i) => (
                <div key={i} className="bg-white border border-[#e5e0d3] rounded-2xl p-5 hover:border-[#0da89e]/40 transition-all shadow-sm group">
                  <div className="bg-[#faf9f6] w-10 h-10 rounded-xl flex items-center justify-center border border-[#e8e4d9] mb-4 group-hover:bg-[#0da89e]/10 transition-all">
                    {metric.icon}
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-[#1a1e24] tracking-tight">{metric.val}</div>
                  <div className="text-xs sm:text-sm text-gray-500 mt-1 font-medium">{metric.label}</div>
                </div>
              ))} */}
            </div>

          </div>
        </div>
      </section>

      {/* Flagship Showpiece Section */}
      <section className="bg-[#f4f1ea] py-16 lg:py-24 border-b border-[#e2ddd0]">
        <div className=" mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left Image Component */}
            <div className="lg:col-span-6 bg-white  border border-[#e5e0d3] shadow-md relative group overflow-hidden aspect-video lg:aspect-square flex items-center justify-center">
              <img
                src="/resources/pa/pas.png"
                alt="Vardaan Electronics Industries Pvt. Ltd. Public Address Unit"
                className="object-cover w-full h-full  mix-blend-multiply opacity-90 transition-transform duration-500 group-hover:scale-[1.01]"
              />
              <span className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm text-[#0da89e] text-[10px] font-mono tracking-widest uppercase border border-[#e5e0d3] px-3 py-1.5 rounded-md">
                Flagship Sub-Assembly
              </span>
            </div>

            {/* Right Information Pack */}
            <div className="lg:col-span-6 space-y-6">
              <div className="w-12 h-1 bg-[#0da89e] rounded-full" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#0da89e] block">
                Equipment Classifications
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1a1e24] tracking-tight leading-tight">
                Public Address System
              </h2>
              <div className="bg-white border border-[#e5e0d3] rounded-xl p-5 shadow-sm">
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  <strong className="text-[#1a1e24] font-bold block mb-1">
                    Categories:
                  </strong>
                  Onboard Audio Acoustics, Safety Critical Intercoms, Rolling Stock Systems.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="bg-[#faf9f6] py-16 lg:py-24">
        <div className=" mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-10 text-center sm:text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a1e24] tracking-tight">
              Functional Description
            </h2>
            <div className="mt-3 h-1 w-16 bg-[#0da89e] rounded-full mx-auto sm:mx-0" />
          </div>

          <div className="prose max-w-none mb-16">
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              Vardaan Electronics Industries Pvt. Ltd.'s railway-grade Public Address (PA) System delivers robust acoustic performance under harsh operational environments. The architecture separates critical audio amplification from commercial systems, ensuring continuous operations during power fluctuations or localized equipment faults. It functions as a complete backbone for automated triggering via GPS/Odometer link-ups, manual emergency line access for train crews, and bi-directional passenger safety intercoms.
            </p>
          </div>

          <div className="border-t border-[#e5e0d3] my-12" />

          {/* Capabilities */}
          <div className="space-y-8">
            <h3 className="text-xl sm:text-2xl font-bold text-[#1a1e24] tracking-tight text-center sm:text-left">
              Key System Capabilities
            </h3>

            <div className="grid grid-cols-1 gap-6">
              {[
                {
                  idx: "1",
                  title: "Automatic Volume Regulation (ANS)",
                  desc: "Integrates discrete ambient noise sensors inside and outside coaches. The central amplifier continuously tracks variable engine and rail friction sounds, auto-adjusting gain coefficients so broadcasts remain intelligible without deafening passengers."
                },
                {
                  idx: "2",
                  title: "Priority-Tiered Audio Override",
                  desc: "Employs hardware-level routing priorities. Live emergency alerts from the Driver or Guard cabs instantly suppress routine multi-lingual stop announcements, background tunes, or advertisements."
                },
                {
                  idx: "3",
                  title: "Failsafe Inter-Vehicle Coupling (UIC 568)",
                  desc: "Features redundant analog backup audio lines running parallel to the modern digital train communication network (TCN). This ensures safety broadcasts continue down the entire train length even if primary routers fail."
                },
                {
                  idx: "4",
                  title: "Duplex Emergency Passenger Intercoms",
                  desc: "Linkable to PEACU modules. Implements Echo-Cancellation (AEC) technology to provide clear, full-duplex speech paths between a distressed passenger and the train cockpit."
                }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 sm:gap-6 items-start group bg-white border border-[#e5e0d3] p-5 rounded-2xl shadow-sm">
                  <div className="font-mono text-sm font-bold text-[#0da89e] bg-[#0da89e]/5 border border-[#e8e4d9] rounded-xl w-8 h-8 flex items-center justify-center flex-shrink-0">
                    {item.idx}
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-[#1a1e24] mb-1">
                      {item.title}
                    </h4>
                    <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Hardware Gallery Grid Section */}
      <section className="bg-[#f4f1ea] py-16 lg:py-24 border-t border-[#e2ddd0]">
        <div className=" mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-12 text-center sm:text-left">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1a1e24] tracking-tight mb-3">
              Hardware Architecture Gallery
            </h2>
            <div className="w-16 h-1 bg-[#0da89e] rounded-full mx-auto sm:mx-0 mb-4" />
            <p className="text-gray-500 text-sm sm:text-base max-w-xl">
              Examine the specialized core acoustic hardware and distributed sub-units built for high-reliability rail operations.
            </p>
          </div>

          {/* Interactive Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {galleryImages.map((image, index) => (
              <div
                key={image.id}
                className="group cursor-pointer bg-white border border-[#e5e0d3]  overflow-hidden hover:border-[#0da89e]/30 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full"
                onClick={() => openModal(index)}
              >
                <div className="relative  sm:aspect-square bg-[#faf9f6] border-b border-[#e8e4d9] overflow-hidden  flex items-center justify-center">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="max-w-full max-h-full object-contain filter multiply opacity-85 group-hover:opacity-100 group-hover:scale-103 transition-all duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 flex-grow flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-extrabold text-[#1a1e24] text-lg group-hover:text-[#0da89e] transition-colors">
                      {image.title}
                    </h3>
                    <p className="text-gray-500 text-sm mt-1 leading-relaxed">
                      {image.description}
                    </p>
                  </div>
                  <div className="text-[#0da89e] text-xs font-bold tracking-wider uppercase flex items-center gap-1 pt-2">
                    View Hardware Blueprints &rarr;
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Elegant Lightbox Overlay */}
      {selectedImage !== null && (
        <div 
          className="fixed inset-0 z-50 bg-[#121417e6] backdrop-blur-md flex items-center justify-center p-4 transition-opacity duration-300"
          onClick={closeModal}
        >
          {/* Top Control Bar */}
          <div 
            className="absolute top-4 right-4 flex gap-2 bg-[#1e2229]/90 border border-gray-700 p-1.5 rounded-xl z-10 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleZoomOriginal => handleZoomOut()}
              className="p-2 text-gray-400 hover:text-white rounded-lg transition-colors"
              title="Zoom Out"
            >
              <ZoomOut className="w-5 h-5" />
            </button>
            <button
              onClick={handleZoomIn}
              className="p-2 text-gray-400 hover:text-white rounded-lg transition-colors"
              title="Zoom In"
            >
              <ZoomIn className="w-5 h-5" />
            </button>
            <button
              onClick={handleResetZoom}
              className="p-2 text-gray-400 hover:text-white rounded-lg transition-colors"
              title="Reset View"
            >
              <Move className="w-5 h-5" />
            </button>
            <div className="w-[1px] bg-gray-700 my-1 mx-0.5" />
            <button
              onClick={closeModal}
              className="p-2 text-gray-400 hover:text-rose-400 rounded-lg transition-colors"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Stepper Buttons */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className={`absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-[#1e2229]/80 border border-gray-700 text-white rounded-full transition-all z-10 ${selectedImage === 0 ? 'opacity-20 cursor-not-allowed' : 'opacity-100'}`}
            disabled={selectedImage === 0}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className={`absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-[#1e2229]/80 border border-gray-700 text-white rounded-full transition-all z-10 ${selectedImage === galleryImages.length - 1 ? 'opacity-20 cursor-not-allowed' : 'opacity-100'}`}
            disabled={selectedImage === galleryImages.length - 1}
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Core Image Viewer */}
          <div 
            ref={imageContainerRef}
            className="relative max-w-full max-h-[70vh] md:max-h-[80vh] overflow-hidden select-none"
            onClick={(e) => e.stopPropagation()}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            style={{ cursor: zoomLevel > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default' }}
          >
            <img
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].title}
              className="transition-transform duration-150 ease-out mx-auto rounded-xl bg-white p-4"
              style={{
                transform: `scale(${zoomLevel}) translate(${position.x / zoomLevel}px, ${position.y / zoomLevel}px)`,
                maxWidth: '85vw',
                maxHeight: '70vh',
                objectFit: 'contain'
              }}
              draggable={false}
            />
            
            {zoomLevel !== 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-gray-900/90 border border-gray-700 px-4 py-1.5 rounded-full text-xs text-gray-300">
                Scale: {Math.round(zoomLevel * 100)}% • Click & Drag to Move
              </div>
            )}
          </div>

          {/* Lightbox Footer Caption */}
          <div 
            className="absolute bottom-6 left-4 right-4 text-center text-white bg-[#1a1e24]/95 border border-gray-800 py-4 px-6 mx-auto max-w-xl rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-base font-bold text-[#0da89e] tracking-wide">{galleryImages[selectedImage].title}</p>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">{galleryImages[selectedImage].description}</p>
          </div>
        </div>
      )}
{/* ─── Compliance Quality Strip ─── */}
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
                {["ISO 9001:2015", "RDSO Approved", "IRIS Certified", "Make in India", "Railway Board Compliant"].map((cert, idx) => (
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