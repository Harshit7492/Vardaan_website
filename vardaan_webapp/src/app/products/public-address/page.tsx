"use client";

import React, { useState, useRef } from "react";
import { X, ZoomIn, ZoomOut, Move, ChevronLeft, ChevronRight } from "lucide-react";

export default function PassengerInformationPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const imageContainerRef = useRef<HTMLDivElement>(null);

  // Gallery images data
  const galleryImages = [
    {
      id: 1,
      src: "/resources/product_images/1.png",
      title: "Passenger Information Display",
      description: "High-resolution LCD display showing real-time journey information"
    },
    {
      id: 2,
      src: "/resources/product_images/2.png",
      title: "Communication Controller",
      description: "Centralized media and communication management unit"
    },
    {
      id: 3,
      src: "/resources/product_images/3.png",
      title: "Onboard Announcement System",
      description: "Integrated public address system for clear audio communication"
    },
    {
      id: 4,
      src: "/resources/product_images/4.png",
      title: "Passenger Information Monitor",
      description: "Dynamic route mapping and station information display"
    },
    {
      id: 5,
      src: "/resources/product_images/5.png",
      title: "Emergency Communication Panel",
      description: "Critical alert and emergency broadcast interface"
    },
    {
      id: 6,
      src: "/resources/product_images/6.png",
      title: "System Integration Unit",
      description: "Seamless integration with train management systems"
    },
  ];

  const handleZoomIn = () => {
    if (zoomLevel < 3) {
      setZoomLevel(prev => prev + 0.25);
    }
  };

  const handleZoomOut = () => {
    if (zoomLevel > 0.5) {
      setZoomLevel(prev => prev - 0.25);
    }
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
    <div className="min-h-screen bg-white font-sans overflow-x-hidden">
      
      {/* Hero Section - No animations */}
      <section className="relative bg-gradient-to-br from-[#0a1628] via-[#0f2a4e] to-[#0da89e] text-white overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#0da89e]/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl" />
        </div>

        {/* Dot Pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1.5px, transparent 1.5px)`,
          backgroundSize: '40px 40px'
        }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 bg-[#0da89e] rounded-full" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Passenger Information System
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
                Passenger Announcement & 
                <span className="block bg-gradient-to-r from-[#0da89e] to-white bg-clip-text text-transparent">
                  Information System
                </span>
              </h1>
              
              <p className="text-white/80 text-base sm:text-lg mb-8 leading-relaxed">
                Medha's PAPIS is an integrated solution designed to enhance communication and 
                information dissemination within railway vehicles. Combining audio announcements 
                with visual displays for timely and accurate passenger information.
              </p>
            </div>

            {/* Right Content - Stats Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#0da89e]">24/7</div>
                  <div className="text-sm text-white/70">Operational Support</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#0da89e]">RDSO</div>
                  <div className="text-sm text-white/70">Approved</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#0da89e]">500+</div>
                  <div className="text-sm text-white/70">Installations</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#0da89e]">ISO</div>
                  <div className="text-sm text-white/70">9001:2015</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" fill="white" className="w-full">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"/>
          </svg>
        </div>
      </section>

      {/* Product Info Section */}
      <section className="bg-[#f5f5f5] py-12 lg:py-20">
        <div className="max-w-[1800px] mx-auto px-4 md:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

            {/* Left Side Image */}
            <div className="bg-[#dcdcdc] flex items-center justify-center min-h-[300px] md:min-h-[450px] lg:min-h-[550px] rounded-2xl">
              <div className="relative w-full h-[250px] sm:h-[320px] md:h-[400px]">
                <img
                  src="/resources/product_images/1.png"
                  alt="Passenger Information System"
                  className="object-contain w-full h-full"
                />
              </div>
            </div>

            {/* Right Side Content */}
            <div className="flex flex-col justify-center">

              {/* Teal Line (instead of red) */}
              <div className="w-24 h-[5px] bg-[#0da89e] mb-8"></div>

              {/* Heading */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#111111] leading-tight">
                Passenger Information System
              </h1>

              {/* Categories */}
              <div className="mt-8">
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                  <span className="font-bold text-[#111111]">
                    Categories:
                  </span>{" "}
                  Onboard Electronics, Passenger Information System
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="bg-[#f5f5f5] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Description Heading */}
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
              Description
            </h2>

            {/* Divider */}
            <div className="mt-8 relative border-b border-gray-300">
              <div className="absolute left-0 -bottom-[1px] h-[8px] w-28 bg-[#0da89e]"></div>
            </div>
          </div>

          {/* Description Content */}
          <div className="mb-14">
            <p className="text-lg md:text-[20px] leading-10 text-gray-600">
              Medha's Passenger Announcement and Passenger Information System
              (PAPIS) is an integrated solution designed to enhance communication
              and information dissemination within railway vehicles. By combining
              audio announcements with visual displays, PAPIS ensures passengers
              receive timely and accurate information throughout their journey.
            </p>
          </div>

          {/* Separator */}
          <div className="border-t border-gray-200 mb-10"></div>

          {/* Key Features */}
          <div>
            <h3 className="text-3xl font-semibold text-gray-900 mb-10">
              Key Features
            </h3>

            <ol className="space-y-6 list-decimal pl-8">
              <li className="text-lg md:text-[18px] leading-10 text-gray-600">
                <span className="font-bold text-[#0da89e]">
                  Integrated Communication Controller
                </span>
                <span className="text-gray-600">
                  : The system's core is the Communication and Media Controller, which manages both audio (Public Address) and visual (Passenger Information) functions, ensuring seamless operation and coordination.
                </span>
              </li>
              <li className="text-lg md:text-[18px] leading-10 text-gray-600">
                <span className="font-bold text-[#0da89e]">
                  Automatic and Manual Announcements
                </span>
                <span className="text-gray-600">
                  : PAPIS supports both pre-recorded automatic announcements and live manual messages, facilitating routine updates and real-time communication during emergencies or special situations.
                </span>
              </li>
              <li className="text-lg md:text-[18px] leading-10 text-gray-600">
                <span className="font-bold text-[#0da89e]">
                  Real-Time Information Updates
                </span>
                <span className="text-gray-600">
                  : The system can display dynamic information such as route details, upcoming stops, and safety messages, keeping passengers informed at all times.
                </span>
              </li>
              <li className="text-lg md:text-[18px] leading-10 text-gray-600">
                <span className="font-bold text-[#0da89e]">
                  Emergency Communication
                </span>
                <span className="text-gray-600">
                  : In critical situations, PAPIS enables immediate broadcasting of emergency messages, ensuring passenger safety and compliance.
                </span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Image Gallery Section */}
      <section className="bg-[#f5f5f5] py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Gallery Header */}
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Image Gallery
            </h2>
            <div className="w-24 h-[5px] bg-[#0da89e]"></div>
            <p className="text-gray-600 mt-4 text-lg">
              Explore our Passenger Information System components and installations
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div
                key={image.id}
                className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                onClick={() => openModal(index)}
              >
                <div className="relative aspect-square overflow-hidden bg-gray-100">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 text-lg">{image.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">{image.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal with Zoom */}
      {selectedImage !== null && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeModal}
        >
          <div 
            className="absolute top-4 right-4 flex gap-2 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleZoomOut}
              className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
              title="Zoom Out"
            >
              <ZoomOut className="w-5 h-5 text-white" />
            </button>
            <button
              onClick={handleZoomIn}
              className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
              title="Zoom In"
            >
              <ZoomIn className="w-5 h-5 text-white" />
            </button>
            <button
              onClick={handleResetZoom}
              className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
              title="Reset Zoom"
            >
              <Move className="w-5 h-5 text-white" />
            </button>
            <button
              onClick={closeModal}
              className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
              title="Close"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className={`absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10 ${selectedImage === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={selectedImage === 0}
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className={`absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10 ${selectedImage === galleryImages.length - 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={selectedImage === galleryImages.length - 1}
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Image Container with Zoom and Drag */}
          <div 
            ref={imageContainerRef}
            className="relative max-w-[90vw] max-h-[90vh] overflow-hidden cursor-grab active:cursor-grabbing"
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
              className="transition-transform duration-200"
              style={{
                transform: `scale(${zoomLevel}) translate(${position.x / zoomLevel}px, ${position.y / zoomLevel}px)`,
                maxWidth: '90vw',
                maxHeight: '90vh',
                objectFit: 'contain'
              }}
              draggable={false}
            />
            
            {/* Zoom Indicator */}
            {zoomLevel !== 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs text-white">
                Zoom: {Math.round(zoomLevel * 100)}% {zoomLevel > 1 && "• Drag to move"}
              </div>
            )}
          </div>

          {/* Caption */}
          <div 
            className="absolute bottom-4 left-0 right-0 text-center text-white bg-black/50 backdrop-blur-md py-3 mx-auto w-fit px-6 rounded-full"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm font-medium">{galleryImages[selectedImage].title}</p>
            <p className="text-xs text-white/70">{galleryImages[selectedImage].description}</p>
          </div>
        </div>
      )}

    </div>
  );
}