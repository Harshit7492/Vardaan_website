
"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Cpu,
  GraduationCap,
  Users,
  Globe,
  Train,
  Zap,
} from "lucide-react";

const benefits = [
  {
    icon: Cpu,
    title: "Environment to Innovate",
    description:
      "Work on advanced railway electronics, passenger information systems, communication solutions, and smart mobility technologies that create real-world impact.",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    description:
      "Grow your expertise through hands-on projects, technical training, and opportunities to work with industry-leading technologies.",
  },
  {
    icon: Users,
    title: "Collaborative Culture",
    description:
      "Be part of a dynamic team where innovation, teamwork, and knowledge sharing drive success.",
  },
  {
    icon: Globe,
    title: "Industry Reach",
    description:
      "Contribute to projects that support railway modernization and infrastructure development across India.",
  },
  {
    icon: Train,
    title: "Shape the Future of Mobility",
    description:
      "Help build intelligent transportation solutions that enhance passenger experience, safety, and operational efficiency.",
  },
];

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
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c83137?q=80&w=2070"
          alt="Vardaan Electronics"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="absolute inset-0 bg-black/5" />

        <div className={`relative z-10 mx-auto px-4 sm:px-6 text-center transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex flex-wrap items-center justify-center gap-2 mb-6 px-4 sm:px-6 py-2 sm:py-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs sm:text-sm tracking-widest text-white">
            <span>ISO 9001:2015 CERTIFIED</span>
            <span className="hidden xs:inline-block">•</span>
            <span>EST. 2021</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight mb-4 sm:mb-6">
            Precision Engineered
            <br />
            for Indian Railways
          </h1>

          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-2">
            Indigenous railway electronics engineered for safety, reliability, and operational excellence across India's rolling stock network.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-8 md:py-12 lg:py-14">
        <div className="mx-auto ">

          {/* Accent Line */}
          <div className="w-16 md:w-20 h-1 bg-blue-600  mb-4 md:mb-6"></div>

          {/* Content */}
          <div className="bg-gradient-to-r from-slate-50 to-blue-50 border border-blue-100 p-5 sm:p-6 md:p-8 lg:p-10 rounded-lg hover:shadow-md transition-shadow duration-300">

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
              <span className="text-blue-700">Vardaan</span> Electronics Industries Pvt. Ltd.
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-7 md:leading-8 max-w-5xl">
              <span className="font-semibold text-gray-900">
                Vardaan Electronics Industries Pvt. Ltd.
              </span>{" "}
              is a technology-driven company specializing in advanced electronic
              solutions for the railway and transportation sector. We deliver
              innovative systems for <strong>Rolling Stock</strong> and{" "}
              <strong>Railway Infrastructure</strong>, enhancing passenger experience,
              operational efficiency, and safety.
              <br />
              <br />
              Our expertise includes Passenger Information Systems (PIS), Integrated
              Platform Information Systems (IPIS), infotainment solutions,
              communication systems, and customized electronic products. Through
              innovation, quality, and engineering excellence, we continue to support
              the future of smart transportation.
            </p>
          </div>

        </div>
      </section>

      <section className="py-5">
        <div className=" mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-20 items-center">

            {/* Left Image */}
            <div className="order-1">
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2070"
                alt="Work With Us"
                className="w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-[500px] object-cover "
              />
            </div>

            {/* Right Content */}
            <div className="order-2">
              {/* Accent Line */}
              <div className="w-16 md:w-20 h-1 bg-[#00b0b9] mb-4 md:mb-6"></div>

              {/* Heading */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#0f2a4e] mb-4 md:mb-6">
                Work with us
              </h2>

              {/* Intro */}
              <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-7 md:leading-8 mb-6">
                At{" "}
                <span className="font-semibold text-[#0f2a4e]">
                  Vardaan Electronics Industries Pvt. Ltd.
                </span>
                , we foster a culture of innovation, collaboration, and continuous
                learning. We provide opportunities for talented individuals to grow,
                contribute, and make a meaningful impact in the railway technology
                sector.
              </p>

              {/* Benefits */}
              <div className="space-y-4 md:space-y-5">

                <div className="flex items-start gap-3">
                  <span className="text-[#00b0b9] text-lg mt-1">●</span>
                  <p className="text-sm sm:text-base md:text-lg text-[#0f2a4e] leading-7">
                    <strong>Environment to Innovate:</strong> Work on advanced
                    railway and transportation technologies.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-[#00b0b9] text-lg mt-1">●</span>
                  <p className="text-sm sm:text-base md:text-lg text-[#0f2a4e] leading-7">
                    <strong>Continuous Learning:</strong> Access training and
                    development opportunities to grow your career.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-[#00b0b9] text-lg mt-1">●</span>
                  <p className="text-sm sm:text-base md:text-lg text-[#0f2a4e] leading-7">
                    <strong>Collaborative Culture:</strong> Thrive in a workplace
                    that values teamwork and fresh ideas.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-[#00b0b9] text-lg mt-1">●</span>
                  <p className="text-sm sm:text-base md:text-lg text-[#0f2a4e] leading-7">
                    <strong>Industry Impact:</strong> Contribute to projects shaping
                    the future of railway infrastructure.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-[#00b0b9] text-lg mt-1">●</span>
                  <p className="text-sm sm:text-base md:text-lg text-[#0f2a4e] leading-7">
                    <strong>Build the Future:</strong> Help create innovative
                    passenger information and communication systems.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      
      {/* Expertise Section */}
      <section id="expertise" className=" bg-white">
        <div className="mx-auto px-4 sm:px-6 lg:px-12">

          {/* HEADER */}
          <div className="mb-14 sm:mb-16 lg:mb-20 text-left">
            <div className="w-16 sm:w-20 h-1 bg-[#00b0b9] mb-5 sm:mb-6"></div>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-[#0f2a4e]">
              Core Expertise
            </h2>

            <p className="max-w-3xl mt-4 sm:mt-6 text-sm sm:text-lg text-gray-600 leading-6 sm:leading-8">
              Delivering advanced railway electronics and passenger communication
              solutions that enhance safety, operational efficiency, and passenger
              experience across modern transportation networks.
            </p>
          </div>

          <div className="space-y-14 sm:space-y-20 lg:space-y-24">

            {/* PA SYSTEM */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-20 items-center">

              <div className="w-full">
                <img
                  src="/resources/pa/Main_Processing_unit.png"
                  alt="Public Address System"
                  className="w-full max-h-[280px] sm:max-h-[350px] lg:max-h-[400px] object-contain"
                />
              </div>

              <div>
                <span className="text-[#00b0b9] uppercase tracking-widest font-semibold text-xs sm:text-sm">
                  PA System
                </span>

                <h3 className="text-xl sm:text-3xl lg:text-4xl font-bold text-[#0f2a4e] mt-2 sm:mt-3 mb-4 sm:mb-6">
                  Public Address Systems
                </h3>

                <p className="text-gray-600 text-sm sm:text-lg leading-6 sm:leading-8 lg:leading-9">
                  High-intelligibility audio systems designed for railway coaches,
                  stations, and public spaces. Our solutions ensure crystal-clear
                  announcements, emergency broadcasting capabilities, and reliable
                  multi-zone communication for passenger safety.
                </p>
              </div>
            </div>

            {/* PIS */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-20 items-center">

              <div className="order-2 lg:order-1">
                <span className="text-[#00b0b9] uppercase tracking-widest font-semibold text-xs sm:text-sm">
                  PIS Display
                </span>

                <h3 className="text-xl sm:text-3xl lg:text-4xl font-bold text-[#0f2a4e] mt-2 sm:mt-3 mb-4 sm:mb-6">
                  Passenger Information Systems
                </h3>

                <p className="text-gray-600 text-sm sm:text-lg leading-6 sm:leading-8 lg:leading-9">
                  Real-time information display solutions featuring TFT and LED
                  technologies. Designed to deliver accurate route information,
                  destination details, and travel updates for enhanced passenger
                  convenience.
                </p>
              </div>

              <div className="order-1 lg:order-2 w-full">
                <img
                  src="/resources/product_images/1.png"
                  alt="Passenger Information System"
                  className="w-full max-h-[280px] sm:max-h-[350px] lg:max-h-[400px] object-contain"
                />
              </div>
            </div>

            {/* IPIS */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-20 items-center">

              <div className="w-full">
                <img
                  src="/resources/product_images/5.png"
                  alt="IPIS"
                  className="w-full max-h-[280px] sm:max-h-[350px] lg:max-h-[400px] object-contain"
                />
              </div>

              <div>
                <span className="text-[#00b0b9] uppercase tracking-widest font-semibold text-xs sm:text-sm">
                  IPIS
                </span>

                <h3 className="text-xl sm:text-3xl lg:text-4xl font-bold text-[#0f2a4e] mt-2 sm:mt-3 mb-4 sm:mb-6">
                  Integrated Platform Information Systems
                </h3>

                <p className="text-gray-600 text-sm sm:text-lg leading-6 sm:leading-8 lg:leading-9">
                  Advanced platform information systems providing real-time train
                  schedules, platform assignments, and operational updates. Designed
                  for seamless integration with modern railway infrastructure.
                </p>
              </div>
            </div>

            {/* CCTV */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-20 items-center">

              <div className="order-2 lg:order-1">
                <span className="text-[#00b0b9] uppercase tracking-widest font-semibold text-xs sm:text-sm">
                  CCTV
                </span>

                <h3 className="text-xl sm:text-3xl lg:text-4xl font-bold text-[#0f2a4e] mt-2 sm:mt-3 mb-4 sm:mb-6">
                  CCTV Surveillance Solutions
                </h3>

                <p className="text-gray-600 text-sm sm:text-lg leading-6 sm:leading-8 lg:leading-9">
                  High-definition surveillance systems engineered for demanding
                  railway environments. Our CCTV solutions improve passenger safety,
                  security monitoring, and incident management with reliable
                  performance under harsh operating conditions.
                </p>
              </div>

              <div className="order-1 lg:order-2 w-full">
                <img
                  src="/resources/CCTV/CCTV2.png"
                  alt="CCTV Surveillance"
                  className="w-full max-h-[280px] sm:max-h-[350px] lg:max-h-[400px] object-contain"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-7 sm:py-10 lg:py-24">
        <div className="mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-20 items-center">

            {/* LEFT IMAGE */}
            <div className="w-full">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070"
                alt="Social Procurement"
                className="w-full h-[240px] sm:h-[380px] md:h-[450px] lg:h-[550px] object-cover shadow-lg rounded-lg"
              />
            </div>

            {/* RIGHT CONTENT */}
            <div>

              {/* Accent Line */}
              <div className="w-16 md:w-20 h-1 bg-[#00b0b9] mb-4 md:mb-6"></div>

              {/* Heading */}
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 sm:mb-8">
                Social Procurement
              </h2>

              {/* Content */}
              <div className="space-y-4 sm:space-y-6 text-sm sm:text-lg leading-7 sm:leading-9 text-gray-600">

                <p>
                  At <span className="font-semibold text-gray-900">Vardaan Electronics</span>,
                  we are committed to conducting business responsibly and
                  sustainably by integrating ethical procurement practices
                  throughout our supply chain.
                </p>

                <p>
                  We collaborate with suppliers and partners who share our
                  commitment to quality, transparency, environmental
                  responsibility, and community development. Through responsible
                  sourcing, we aim to create long-term value for customers,
                  stakeholders, and society.
                </p>

                <p>
                  Our procurement approach promotes fair business practices,
                  supports local industries, encourages innovation, and
                  contributes to sustainable economic growth while maintaining the
                  highest standards of operational excellence.
                </p>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Values Bar */}
      <section className="bg-[#0f2a4e] py-4 sm:py-6 md:py-8 text-white">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 text-center">
            <div className="flex flex-col items-center">
              <div className="text-4xl sm:text-5xl font-light mb-3 md:mb-4 text-[#00b0b9]">
                01
              </div>
              <h4 className="text-lg sm:text-xl font-medium mb-2">
                Make in India
              </h4>
              <p className="text-sm sm:text-base text-gray-400 max-w-xs">
                Proudly designed and manufactured in India
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="text-4xl sm:text-5xl font-light mb-3 md:mb-4 text-[#00b0b9]">
                02
              </div>
              <h4 className="text-lg sm:text-xl font-medium mb-2">
                Reliability First
              </h4>
              <p className="text-sm sm:text-base text-gray-400 max-w-xs">
                Built to withstand extreme railway environments
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="text-4xl sm:text-5xl font-light mb-3 md:mb-4 text-[#00b0b9]">
                03
              </div>
              <h4 className="text-lg sm:text-xl font-medium mb-2">
                Customer Centric
              </h4>
              <p className="text-sm sm:text-base text-gray-400 max-w-xs">
                From concept to after-sales support
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}