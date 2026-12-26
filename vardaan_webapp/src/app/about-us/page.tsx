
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
import Link from "next/link";
import { button } from "framer-motion/m";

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
      <section className="relative h-screen flex items-center overflow-hidden">
        {/* Railway Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1474487548417-781cb71495f3?q=80&w=2070&auto=format&fit=crop"
            alt="Indian Railway"
            className="w-full h-full object-cover"
          />

          {/* Fade from left for content readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 via-40% to-transparent" />
        </div>

        {/* Content */}
        <div
          className={`relative z-10  mx-auto w-full px-6 md:px-12 lg:px-20 transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
        >
          <div className="max-w-2xl">


            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Engineering
              <br />
              Reliability
              <br />
              for Railways
            </h1>

            <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-xl leading-relaxed">
              Advanced railway electronics designed for safety,
              durability, and seamless operations across India's
              rolling stock network.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/products/public-address"  >
              <button className="px-8 py-4 rounded-full bg-white cursor-pointer text-black font-medium hover:bg-gray-100 transition">
                Explore Products
              </button>
              </Link>
              <Link href="/contact-us"  >
                <button className="px-8 py-4 rounded-full border cursor-pointer border-white/30 text-white hover:bg-white/10 transition">
                  Contact Us
                </button>
              </Link>

            </div>
          </div>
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
                  At <span className="font-semibold text-gray-900">Vardaan Electronics Industries Pvt. Ltd.</span>,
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

      {/* Centralized Software Management Platform */}
      <section className="relative bg-[#faf9f6] py-20 sm:py-28 overflow-hidden border-t border-[#e5e0d3]">
        {/* Subtle Architectural Grid Wire */}


        <div className=" 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">



            {/* Right Column: Architectural Functional Features */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {[
                {
                  title: "Master Authority Override",
                  desc: "Grant absolute master controller authority to network administrators to push high-priority emergency broadcasts globally or to isolated target zones instantly."
                },
                {
                  title: "Dynamic PIS Board Matrix",
                  desc: "Remotely manage and update real-time passenger information displays, TFT arrays, and platform indicators via centralized scheduling engines."
                },
                {
                  title: "Hardware Telemetry Sync",
                  desc: "Live system health monitoring directly linked with our onboard processors, dropping diagnostics data straight into the operator control panel."
                },
                {
                  title: "Tailored Multi-Zone Partitioning",
                  desc: "Partition rolling stock arrays down to individual coaches or platform zones, distributing tailored information streams simultaneously without cross-talk."
                }
              ].map((feat, idx) => (
                <div key={idx} className="bg-white border border-[#e5e0d3] rounded-2xl p-6 hover:border-[#0da89e]/30 hover:shadow-md transition-all duration-300 text-left flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-bold text-[#0da89e] tracking-wider uppercase mb-2">0{idx + 1}</div>
                    <h3 className="text-lg font-bold text-[#1a1e24] tracking-tight mb-2">{feat.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            {/* Left Column: Context & Typography */}

            <div className="lg:col-span-6 space-y-6 text-left">
              <div className="flex justify-start">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white border border-[#e5e0d3] rounded-md text-[10px] font-bold tracking-widest uppercase text-gray-500 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0da89e] animate-pulse" />
                  Centralized Control • Proprietary Suite
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.15] text-[#1a1e24]">
                Unified Command Software &{" "}
                <span className="text-[#0da89e] block lg:inline">Telemetry Control</span>
              </h2>

              <p className="text-gray-500 text-sm sm:text-base lg:text-lg font-medium leading-relaxed max-w-xl">
                Beyond rugged hardware, we engineer tailor-made centralized management software that hands full authority back to operators. Oversee, schedule, and override live media across extensive rolling stock networks from a single dashboard.
              </p>

              <div className="pt-4 border-t border-[#e5e0d3]/60 max-w-lg">
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-3">Custom Configurations Available</p>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Our architecture can be fully adapted to existing telemetry nodes or expanded into high-level cloud arrays, meeting precise regulatory and local network criteria.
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