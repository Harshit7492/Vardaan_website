// "use client";

// import { useState, useRef, useCallback } from "react";

// // ─── Product Catalog ──────────────────────────────────────────────────────────
// // Maps image index (1-based) to product name, category, and description.
// // Update these entries to match your actual product line.

// const PRODUCT_CATALOG: Record<
//   number,
//   { name: string; category: string; description: string }
// > = {
//   1:  { name: "Passenger Display Unit – Interior",     category: "PIS Display",  description: "High-brightness LCD panel for in-coach passenger information. Displays next station, route map, and live train status updates." },
//   2:  { name: "LED Destination Board",                 category: "PIS Display",  description: "Full-colour RGB LED matrix for exterior destination display. Weather-sealed for all operating conditions." },
//   3:  { name: "PA Control Panel",                      category: "PA System",    description: "Central touch-based control panel for managing zone-wise audio announcements across the entire train consist." },
//   4:  { name: "Digital Route Map Display",             category: "IPIS",         description: "Dynamic route map with real-time train position highlighting and next-stop blinking indicator." },
//   5:  { name: "Onboard Server Unit",                   category: "IPIS",         description: "Industrial-grade embedded server managing live data feeds, GPS integration, and display network synchronisation." },
//   6:  { name: "CCTV IP Camera – Wide Angle",           category: "CCTV",         description: "2MP wide-angle IP camera with night vision and H.265 compression optimised for rolling stock vibration environments." },
//   7:  { name: "Zone Amplifier Module",                 category: "PA System",    description: "100V line amplifier providing crystal-clear audio output for up to 8 coaches with independent volume control per zone." },
//   8:  { name: "Passenger Information Controller",      category: "IPIS",         description: "Edge computing unit that aggregates GPS, TIMS, and schedule data to drive all passenger-facing displays in real time." },
//   9:  { name: "Overhead LCD Display",                  category: "PIS Display",  description: "Compact 10-inch ceiling-mount display delivering bilingual station announcements and travel alerts to passengers." },
//   10: { name: "NVR Recording Unit",                    category: "CCTV",         description: "32-channel Network Video Recorder with 4TB storage, loop recording, and remote access capability for fleet management." },
//   11: { name: "Speaker Horn Unit",                     category: "PA System",    description: "IP-rated horn speaker for vestibule and inter-coach areas. Delivers 100dB clarity in high-ambient-noise environments." },
//   12: { name: "Timetable Display Board",               category: "PIS Display",  description: "Large-format 21-inch panel showing real-time departure/arrival timetable, platform allocation, and delay notifications." },
//   13: { name: "PTZ Surveillance Camera",               category: "CCTV",         description: "Pan-tilt-zoom camera for platform coverage with motion detection and auto-tracking for security monitoring." },
//   14: { name: "Audio Announcement System",             category: "PA System",    description: "Pre-recorded and live announcement playback system supporting 8 languages with automatic GPS-triggered station calls." },
//   15: { name: "Display Network Switch",                category: "IPIS",         description: "Ruggedised managed Ethernet switch for onboard display network backbone — rated for -40°C to +70°C operation." },
//   16: { name: "Touchscreen Infotainment Unit",         category: "Infotainment", description: "15-inch passenger-facing interactive display with entertainment, travel info, and onboard service booking integration." },
//   17: { name: "Driver Advisory System Display",        category: "IPIS",         description: "Cab-mounted display unit providing speed advisories, signal status, and route information directly to the loco pilot." },
//   18: { name: "Compact Dome Camera",                   category: "CCTV",         description: "Vandal-resistant dome camera for in-coach surveillance with 120° wide-angle lens and tamper detection alert." },
//   19: { name: "PA Microphone Station",                 category: "PA System",    description: "Guard cabin microphone unit with noise-cancellation, priority override, and all-coach or zone-specific broadcast modes." },
//   20: { name: "End-of-Train Display Panel",            category: "PIS Display",  description: "Rear-facing exterior display showing train number, destination, and coach class identifier — IP65 rated." },
//   21: { name: "GPS Antenna Module",                    category: "IPIS",         description: "Multi-constellation GNSS antenna providing centimetre-accurate positioning data for real-time passenger information." },
//   22: { name: "Video Management Software",             category: "CCTV",         description: "Cloud-integrated VMS for centralised monitoring, incident replay, and automated report generation across the entire fleet." },
//   23: { name: "Passenger Call Unit",                   category: "PA System",    description: "Coach-end intercom enabling passengers to communicate directly with the guard in emergency situations." },
//   24: { name: "Digital Ticker Display",                category: "PIS Display",  description: "Scrolling LED ticker for real-time news, weather, and travel alerts — designed for narrow fascia mounting." },
//   25: { name: "Fibre Media Converter",                 category: "IPIS",         description: "Industrial SFP converter for extending the onboard data network over optical fibre between coaches." },
//   26: { name: "In-Coach Wi-Fi Router",                 category: "Infotainment", description: "High-throughput Wi-Fi 6 router providing passenger internet access via LTE/5G with captive-portal branding support." },
//   27: { name: "Platform Detection Sensor",             category: "IPIS",         description: "Infrared proximity sensor detecting platform entry for automatic station-announcement triggering." },
//   28: { name: "Coach Number Display",                  category: "PIS Display",  description: "Single-character exterior alphanumeric display for coach identification — sunlight readable at 3000cd/m²." },
//   29: { name: "Surveillance DVR Unit",                 category: "CCTV",         description: "Mobile DVR with 8-channel recording, shock-hardened SSD storage, and 4G remote live-view capability." },
//   30: { name: "Multizone Speaker Panel",               category: "PA System",    description: "Flush-mount in-ceiling speaker panel with individual DSP processing per zone for intelligibility-optimised audio." },
//   31: { name: "Train Management Terminal",             category: "IPIS",         description: "Crew-facing terminal for managing display content, diagnostics, and communication across all onboard systems." },
//   32: { name: "Berth Information Display",             category: "PIS Display",  description: "Small OLED display above each berth showing passenger name, PNR, and coach position — plug-and-play installation." },
//   33: { name: "CCTV Power Supply Unit",                category: "CCTV",         description: "24V DC centralised power supply with battery backup, surge protection, and individual camera circuit breakers." },
//   34: { name: "Wireless PA Transceiver",               category: "PA System",    description: "DECT-band wireless microphone transceiver enabling untethered announcements from any coach in the consist." },
//   35: { name: "Multi-Protocol Display Gateway",        category: "IPIS",         description: "Protocol converter bridging TIMS, GPS-N, and EtherNet/IP data sources to the passenger display network." },
//   36: { name: "High-Speed Dome Camera",                category: "CCTV",         description: "60fps full-HD dome camera for fast-motion capture at entry/exit doors and gangways between coaches." },
//   37: { name: "LCD Driver Board",                      category: "PIS Display",  description: "Custom LCD driver PCB with auto-brightness control, CAN-bus input, and 500cd/m² peak luminance support." },
//   38: { name: "Rack Mount Server",                     category: "IPIS",         description: "2U rack-mount server for locomotive-end data aggregation, with dual redundant power and RAID storage." },
//   39: { name: "Vehicle Tracking Unit",                 category: "IPIS",         description: "Combined GPS + GSM/4G unit for fleet-wide real-time tracking and remote diagnostics over cellular network." },
//   40: { name: "Audio Matrix Router",                   category: "PA System",    description: "16×16 digital audio router enabling flexible source-to-zone assignment with failover and priority interrupt." },
//   41: { name: "Colour LED Strip Display",              category: "PIS Display",  description: "Full-colour LED strip for door-adjacent route indicators — supports animated graphics and multilingual text." },
//   42: { name: "Fisheye Panoramic Camera",              category: "CCTV",         description: "360° fisheye camera providing full-coach situational awareness from a single ceiling-mount installation point." },
//   43: { name: "PA Chime Generator",                    category: "PA System",    description: "Programmable chime synthesiser generating platform-approach tones, departure whistles, and attention signals." },
//   44: { name: "Door Status Display",                   category: "PIS Display",  description: "Compact display at each door showing open/close status, next station name, and side-of-platform indicator." },
//   45: { name: "Coach LAN Hub",                         category: "IPIS",         description: "8-port Gigabit hub providing structured cabling connectivity for all displays, cameras, and PA nodes per coach." },
//   46: { name: "Analogue-to-IP Encoder",                category: "CCTV",         description: "4-channel H.265 encoder for upgrading legacy analogue CCTV installations to IP network without camera replacement." },
//   47: { name: "Departure Indicator Board",             category: "PIS Display",  description: "Two-line departure board for station-facing exterior display of train number, destination, and delay status." },
//   48: { name: "Train Intercom System",                 category: "PA System",    description: "End-to-end digital intercom network connecting loco pilot, guard, and all coach-end stations simultaneously." },
//   49: { name: "HDMI Signal Extender",                  category: "IPIS",         description: "Cat6-based 4K HDMI extender supporting up to 70m runs — ideal for long inter-coach display cable runs." },
//   50: { name: "IR Night Vision Camera",                category: "CCTV",         description: "IR-cut dual-mode camera with 30m night vision range for monitoring passenger areas in fully-dark conditions." },
//   51: { name: "System Health Monitor",                 category: "IPIS",         description: "Hardware watchdog and health-monitor unit providing real-time diagnostic alerts for onboard electronic subsystems." },
//   52: { name: "Overhead Announcement Speaker",         category: "PA System",    description: "Slim-profile overhead speaker with 8W continuous output and high-clarity tweeter for crowded coach environments." },
//   53: { name: "Coach Indicator Light",                 category: "PIS Display",  description: "Externally-mounted multi-colour LED indicator showing reservation status and accessibility designation per coach." },
//   54: { name: "CCTV Junction Box",                     category: "CCTV",         description: "IP67-rated junction box for waterproof camera cabling terminations at bogie frame and under-frame locations." },
//   55: { name: "Emergency PA Override Unit",            category: "PA System",    description: "Hardwired emergency override that cuts all audio and pushes a live alert announcement to every speaker immediately." },
//   56: { name: "Multi-Screen Video Controller",         category: "Infotainment", description: "Video wall controller driving up to 6 screens from a single source with independent content zones and scheduling." },
//   57: { name: "Passenger Counting Sensor",             category: "IPIS",         description: "Bi-directional IR/ToF sensor at each door counting boarding and alighting passengers for occupancy analytics." },
//   58: { name: "Integrated Display Power Supply",       category: "PIS Display",  description: "DIN-rail PSU providing isolated 24V DC to up to 12 display units with per-channel overcurrent protection." },
// };

// const PA_PRODUCTS: Record<
//   string,
//   { name: string; category: string; description: string }
// > = {
//   Emergency_Push_Button:    { name: "Emergency Push Button",      category: "PA System", description: "Hardened stainless-steel emergency call button for immediate guard notification with tamper-proof housing." },
//   Driver_Desk:              { name: "Driver Desk PA Console",     category: "PA System", description: "Integrated loco-pilot console combining PA microphone, intercom handset, and zone-select controls in one unit." },
//   Main_Processing_unit:     { name: "Main Processing Unit",       category: "PA System", description: "Central processor managing all PA, PIS, and IPIS subsystems — dual-redundant with hot-standby failover." },
//   Emergency_talk_back_unit: { name: "Emergency Talk-Back Unit",   category: "PA System", description: "Passenger-activated emergency talkback station allowing two-way voice communication directly to the guard cabin." },
// };

// // ─── Image Source Helpers ─────────────────────────────────────────────────────

// function buildProductImages() {
//   return Array.from({ length: 58 }, (_, i) => {
//     const num = i + 1;
//     if (num === 2)  return { src: "/resources/product_images/2 (1).png",  id: `prod-${num}`,   index: num };
//     if (num === 17) return { src: "/resources/product_images/17 (2).png", id: `prod-${num}`,   index: num };
//     return               { src: `/resources/product_images/${num}.png`,   id: `prod-${num}`,   index: num };
//   });
// }

// const paKeys = ["Emergency_Push_Button", "Driver_Desk", "Main_Processing_unit", "Emergency_talk_back_unit"] as const;

// const MARQUEE_ITEMS = [
//   ...buildProductImages().map((p) => ({
//     src: p.src,
//     id: p.id,
//     meta: PRODUCT_CATALOG[p.index] ?? {
//       name:        `Product ${p.index}`,
//       category:    "Railway Electronics",
//       description: "High-quality railway electronics component engineered for rolling stock applications.",
//     },
//   })),
//   ...paKeys.map((key) => ({
//     src:  `/resources/pa/${key}.png`,
//     id:   `pa-${key}`,
//     meta: PA_PRODUCTS[key],
//   })),
// ];

// // ─── Category Colour Map ──────────────────────────────────────────────────────

// const CATEGORY_COLORS: Record<string, { bg: string; text: string; dot: string }> = {
//   "PA System":    { bg: "bg-blue-50",   text: "text-blue-700",   dot: "bg-blue-500"   },
//   "PIS Display":  { bg: "bg-teal-50",   text: "text-teal-700",   dot: "bg-teal-500"   },
//   "IPIS":         { bg: "bg-indigo-50", text: "text-indigo-700", dot: "bg-indigo-500" },
//   "CCTV":         { bg: "bg-amber-50",  text: "text-amber-700",  dot: "bg-amber-500"  },
//   "Infotainment": { bg: "bg-purple-50", text: "text-purple-700", dot: "bg-purple-500" },
// };

// function getCategoryStyle(category: string) {
//   return CATEGORY_COLORS[category] ?? { bg: "bg-gray-50", text: "text-gray-700", dot: "bg-gray-500" };
// }

// // ─── Popover Component ────────────────────────────────────────────────────────

// interface PopoverProps {
//   name: string;
//   category: string;
//   description: string;
//   visible: boolean;
// }

// function ProductPopover({ name, category, description, visible }: PopoverProps) {
//   const { bg, text, dot } = getCategoryStyle(category);
//   return (
//     <div
//       className={`
//         absolute bottom-[calc(100%+14px)] left-1/2 -translate-x-1/2
//         w-[240px] z-99999 pointer-events-none
//         transition-all duration-200 ease-out
//         ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}
//       `}
//     >
//       {/* Card */}
//       <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
//         {/* Top accent bar */}
//         <div className="h-[3px] bg-gradient-to-r from-[#00b0b9] to-[#0097a7]" />

//         <div className="p-4">
//           {/* Category pill */}
//           <span className={`inline-flex items-center gap-1.5 text-[10px] font-700 tracking-wide uppercase px-2.5 py-1 rounded-full mb-3 ${bg} ${text}`}>
//             <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
//             {category}
//           </span>

//           {/* Product name */}
//           <p className="text-[13.5px] font-bold text-[#0f2a4e] leading-snug mb-2">
//             {name}
//           </p>

//           {/* Description */}
//           <p className="text-[11.5px] text-gray-500 leading-relaxed">
//             {description}
//           </p>
//         </div>
//       </div>

//       {/* Arrow */}
//       <div className="flex justify-center">
//         <div className="w-3 h-3 bg-white border-r border-b border-gray-100 rotate-45 -mt-[7px] shadow-sm" />
//       </div>
//     </div>
//   );
// }

// // ─── Single Marquee Item ──────────────────────────────────────────────────────

// interface MarqueeItemProps {
//   src: string;
//   meta: { name: string; category: string; description: string };
//   uniqueKey: string;
//   onHover: (key: string | null) => void;
//   isHovered: boolean;
//   isPaused: boolean;
// }

// function MarqueeItem({ src, meta, uniqueKey, onHover, isHovered, isPaused }: MarqueeItemProps) {
//   return (
//     <div
//       className="relative flex-shrink-0 group/item"
//       onMouseEnter={() => onHover(uniqueKey)}
//       onMouseLeave={() => onHover(null)}
//     >
//       {/* Popover */}
//       <ProductPopover
//         name={meta.name}
//         category={meta.category}
//         description={meta.description}
//         visible={isHovered}
//       />

//       {/* Image card */}
//       <div
//         className={`
//           relative h-28 sm:h-36 w-auto flex items-center justify-center
//           bg-white rounded-xl border
//           transition-all duration-250 ease-out
//           ${isHovered
//             ? "border-[#00b0b9] shadow-lg shadow-[#00b0b9]/15 scale-110 z-20"
//             : "border-gray-100 hover:border-gray-200"
//           }
//         `}
//       >
//         <img
//           src={src}
//           alt={meta.name}
//           className="h-full w-auto object-contain p-2 select-none"
//           draggable={false}
//         />

//         {/* Teal glow ring on hover */}
//         {isHovered && (
//           <div className="absolute inset-0 rounded-xl ring-2 ring-[#00b0b9]/40 ring-offset-0 pointer-events-none" />
//         )}
//       </div>
//     </div>
//   );
// }

// // ─── Main Component ───────────────────────────────────────────────────────────

// export default function ProductShowCase() {
//   const [hoveredKey, setHoveredKey] = useState<string | null>(null);
//   const isPaused = hoveredKey !== null;

//   const handleHover = useCallback((key: string | null) => {
//     setHoveredKey(key);
//   }, []);

//   return (
//     <>
//       <style>{`
//         @keyframes marquee-scroll {
//           from { transform: translateX(0); }
//           to   { transform: translateX(-50%); }
//         }

//         .marquee-track {
//           display: flex;
//           gap: 28px;
//           align-items: center;
//           width: max-content;
//           animation: marquee-scroll 60s linear infinite;
//           will-change: transform;
//         }

//         .marquee-track--paused {
//           animation-play-state: paused;
//         }

//         /* Fade masks on left & right edges */
//         .marquee-wrapper::before,
//         .marquee-wrapper::after {
//           content: '';
//           position: absolute;
//           top: 0; bottom: 0;
//           width: 100px;
//           z-index: 10;
//           pointer-events: none;
//         }
//         .marquee-wrapper::before {
//           left: 0;
//           background: linear-gradient(to right, white, transparent);
//         }
//         .marquee-wrapper::after {
//           right: 0;
//           background: linear-gradient(to left, white, transparent);
//         }
//       `}</style>

//       <section className="w-full py-14 bg-white">

//         {/* ── Section Header ── */}
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-8">
//           <div className="flex items-end justify-between gap-4 flex-wrap">
//             <div>
//               {/* Eyebrow */}
//               <div className="flex items-center gap-2 mb-3">
//                 <span className="block w-5 h-[2px] bg-[#00b0b9] rounded" />
//                 <span className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#00b0b9]">
//                   Our Products
//                 </span>
//               </div>
//               <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a3a6b] tracking-tight leading-tight">
//                 Products Showcase
//               </h2>
//               <p className="mt-2 text-sm text-gray-400 font-medium">
//                 Hover over any product to view details
//               </p>
//             </div>

//             {/* Live count badge */}
//             <div className="flex items-center gap-2 bg-[#edfcfd] border border-[#b6eef1] rounded-full px-4 py-2 flex-shrink-0">
//               <span className="w-2 h-2 rounded-full bg-[#00b0b9] animate-pulse" />
//               <span className="text-xs font-bold text-[#007a82]">
//                 {MARQUEE_ITEMS.length}+ Products Available
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* ── Marquee Strip ── */}
//         <div
//           className="
//             marquee-wrapper
//             relative w-full overflow-hidden
//             py-4
//             border-y border-gray-100
//             bg-gradient-to-b from-gray-50/60 to-white
//           "
//         >
//           <div
//             className={`marquee-track ${isPaused ? "marquee-track--paused" : ""}`}
//           >
//             {/* Original set */}
//             {MARQUEE_ITEMS.map((item) => (
//               <MarqueeItem
//                 key={`orig-${item.id}`}
//                 uniqueKey={`orig-${item.id}`}
//                 src={item.src}
//                 meta={item.meta}
//                 onHover={handleHover}
//                 isHovered={hoveredKey === `orig-${item.id}`}
//                 isPaused={isPaused}
//               />
//             ))}

//             {/* Duplicate set — seamless loop */}
//             {MARQUEE_ITEMS.map((item) => (
//               <MarqueeItem
//                 key={`dup-${item.id}`}
//                 uniqueKey={`dup-${item.id}`}
//                 src={item.src}
//                 meta={item.meta}
//                 onHover={handleHover}
//                 isHovered={hoveredKey === `dup-${item.id}`}
//                 isPaused={isPaused}
//               />
//             ))}
//           </div>
//         </div>

//         {/* ── Category Legend ── */}
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-6">
//           <div className="flex flex-wrap gap-3">
//             {Object.entries(CATEGORY_COLORS).map(([cat, style]) => (
//               <span
//                 key={cat}
//                 className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${style.bg} ${style.text}`}
//               >
//                 <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
//                 {cat}
//               </span>
//             ))}
//           </div>
//         </div>

//       </section>
//     </>
//   );
// }

"use client";

import { useState, useRef, useCallback } from "react";

// ─── Product Catalog ──────────────────────────────────────────────────────────

const PRODUCT_CATALOG: Record<
  number,
  { name: string; category: string; description: string }
> = {
  1:  { name: "Passenger Display Unit – Interior",     category: "PIS Display",  description: "High-brightness LCD panel for in-coach passenger information. Displays next station, route map, and live train status updates." },
  2:  { name: "LED Destination Board",                 category: "PIS Display",  description: "Full-colour RGB LED matrix for exterior destination display. Weather-sealed for all operating conditions." },
  3:  { name: "PA Control Panel",                      category: "PA System",    description: "Central touch-based control panel for managing zone-wise audio announcements across the entire train consist." },
  4:  { name: "Digital Route Map Display",             category: "IPIS",         description: "Dynamic route map with real-time train position highlighting and next-stop blinking indicator." },
  5:  { name: "Onboard Server Unit",                   category: "IPIS",         description: "Industrial-grade embedded server managing live data feeds, GPS integration, and display network synchronisation." },
  6:  { name: "CCTV IP Camera – Wide Angle",           category: "CCTV",         description: "2MP wide-angle IP camera with night vision and H.265 compression optimised for rolling stock vibration environments." },
  7:  { name: "Zone Amplifier Module",                 category: "PA System",    description: "100V line amplifier providing crystal-clear audio output for up to 8 coaches with independent volume control per zone." },
  8:  { name: "Passenger Information Controller",      category: "IPIS",         description: "Edge computing unit that aggregates GPS, TIMS, and schedule data to drive all passenger-facing displays in real time." },
  9:  { name: "Overhead LCD Display",                  category: "PIS Display",  description: "Compact 10-inch ceiling-mount display delivering bilingual station announcements and travel alerts to passengers." },
  10: { name: "NVR Recording Unit",                    category: "CCTV",         description: "32-channel Network Video Recorder with 4TB storage, loop recording, and remote access capability for fleet management." },
  11: { name: "Speaker Horn Unit",                     category: "PA System",    description: "IP-rated horn speaker for vestibule and inter-coach areas. Delivers 100dB clarity in high-ambient-noise environments." },
  12: { name: "Timetable Display Board",               category: "PIS Display",  description: "Large-format 21-inch panel showing real-time departure/arrival timetable, platform allocation, and delay notifications." },
  13: { name: "PTZ Surveillance Camera",               category: "CCTV",         description: "Pan-tilt-zoom camera for platform coverage with motion detection and auto-tracking for security monitoring." },
  14: { name: "Audio Announcement System",             category: "PA System",    description: "Pre-recorded and live announcement playback system supporting 8 languages with automatic GPS-triggered station calls." },
  15: { name: "Display Network Switch",                category: "IPIS",         description: "Ruggedised managed Ethernet switch for onboard display network backbone — rated for -40°C to +70°C operation." },
  16: { name: "Touchscreen Infotainment Unit",         category: "Infotainment", description: "15-inch passenger-facing interactive display with entertainment, travel info, and onboard service booking integration." },
  17: { name: "Driver Advisory System Display",        category: "IPIS",         description: "Cab-mounted display unit providing speed advisories, signal status, and route information directly to the loco pilot." },
  18: { name: "Compact Dome Camera",                   category: "CCTV",         description: "Vandal-resistant dome camera for in-coach surveillance with 120° wide-angle lens and tamper detection alert." },
  19: { name: "PA Microphone Station",                 category: "PA System",    description: "Guard cabin microphone unit with noise-cancellation, priority override, and all-coach or zone-specific broadcast modes." },
  20: { name: "End-of-Train Display Panel",            category: "PIS Display",  description: "Rear-facing exterior display showing train number, destination, and coach class identifier — IP65 rated." },
  21: { name: "GPS Antenna Module",                    category: "IPIS",         description: "Multi-constellation GNSS antenna providing centimetre-accurate positioning data for real-time passenger information." },
  22: { name: "Video Management Software",             category: "CCTV",         description: "Cloud-integrated VMS for centralised monitoring, incident replay, and automated report generation across the entire fleet." },
  23: { name: "Passenger Call Unit",                   category: "PA System",    description: "Coach-end intercom enabling passengers to communicate directly with the guard in emergency situations." },
  24: { name: "Digital Ticker Display",                category: "PIS Display",  description: "Scrolling LED ticker for real-time news, weather, and travel alerts — designed for narrow fascia mounting." },
  25: { name: "Fibre Media Converter",                 category: "IPIS",         description: "Industrial SFP converter for extending the onboard data network over optical fibre between coaches." },
  26: { name: "In-Coach Wi-Fi Router",                 category: "Infotainment", description: "High-throughput Wi-Fi 6 router providing passenger internet access via LTE/5G with captive-portal branding support." },
  27: { name: "Platform Detection Sensor",             category: "IPIS",         description: "Infrared proximity sensor detecting platform entry for automatic station-announcement triggering." },
  28: { name: "Coach Number Display",                  category: "PIS Display",  description: "Single-character exterior alphanumeric display for coach identification — sunlight readable at 3000cd/m²." },
  29: { name: "Surveillance DVR Unit",                 category: "CCTV",         description: "Mobile DVR with 8-channel recording, shock-hardened SSD storage, and 4G remote live-view capability." },
  30: { name: "Multizone Speaker Panel",               category: "PA System",    description: "Flush-mount in-ceiling speaker panel with individual DSP processing per zone for intelligibility-optimised audio." },
  31: { name: "Train Management Terminal",             category: "IPIS",         description: "Crew-facing terminal for managing display content, diagnostics, and communication across all onboard systems." },
  32: { name: "Berth Information Display",             category: "PIS Display",  description: "Small OLED display above each berth showing passenger name, PNR, and coach position — plug-and-play installation." },
  33: { name: "CCTV Power Supply Unit",                category: "CCTV",         description: "24V DC centralised power supply with battery backup, surge protection, and individual camera circuit breakers." },
  34: { name: "Wireless PA Transceiver",               category: "PA System",    description: "DECT-band wireless microphone transceiver enabling untethered announcements from any coach in the consist." },
  35: { name: "Multi-Protocol Display Gateway",        category: "IPIS",         description: "Protocol converter bridging TIMS, GPS-N, and EtherNet/IP data sources to the passenger display network." },
  36: { name: "High-Speed Dome Camera",                category: "CCTV",         description: "60fps full-HD dome camera for fast-motion capture at entry/exit doors and gangways between coaches." },
  37: { name: "LCD Driver Board",                      category: "PIS Display",  description: "Custom LCD driver PCB with auto-brightness control, CAN-bus input, and 500cd/m² peak luminance support." },
  38: { name: "Rack Mount Server",                     category: "IPIS",         description: "2U rack-mount server for locomotive-end data aggregation, with dual redundant power and RAID storage." },
  39: { name: "Vehicle Tracking Unit",                 category: "IPIS",         description: "Combined GPS + GSM/4G unit for fleet-wide real-time tracking and remote diagnostics over cellular network." },
  40: { name: "Audio Matrix Router",                   category: "PA System",    description: "16x16 digital audio router enabling flexible source-to-zone assignment with failover and priority interrupt." },
  41: { name: "Colour LED Strip Display",              category: "PIS Display",  description: "Full-colour LED strip for door-adjacent route indicators — supports animated graphics and multilingual text." },
  42: { name: "Fisheye Panoramic Camera",              category: "CCTV",         description: "360 degree fisheye camera providing full-coach situational awareness from a single ceiling-mount installation point." },
  43: { name: "PA Chime Generator",                    category: "PA System",    description: "Programmable chime synthesiser generating platform-approach tones, departure whistles, and attention signals." },
  44: { name: "Door Status Display",                   category: "PIS Display",  description: "Compact display at each door showing open/close status, next station name, and side-of-platform indicator." },
  45: { name: "Coach LAN Hub",                         category: "IPIS",         description: "8-port Gigabit hub providing structured cabling connectivity for all displays, cameras, and PA nodes per coach." },
  46: { name: "Analogue-to-IP Encoder",                category: "CCTV",         description: "4-channel H.265 encoder for upgrading legacy analogue CCTV installations to IP network without camera replacement." },
  47: { name: "Departure Indicator Board",             category: "PIS Display",  description: "Two-line departure board for station-facing exterior display of train number, destination, and delay status." },
  48: { name: "Train Intercom System",                 category: "PA System",    description: "End-to-end digital intercom network connecting loco pilot, guard, and all coach-end stations simultaneously." },
  49: { name: "HDMI Signal Extender",                  category: "IPIS",         description: "Cat6-based 4K HDMI extender supporting up to 70m runs — ideal for long inter-coach display cable runs." },
  50: { name: "IR Night Vision Camera",                category: "CCTV",         description: "IR-cut dual-mode camera with 30m night vision range for monitoring passenger areas in fully-dark conditions." },
  51: { name: "System Health Monitor",                 category: "IPIS",         description: "Hardware watchdog and health-monitor unit providing real-time diagnostic alerts for onboard electronic subsystems." },
  52: { name: "Overhead Announcement Speaker",         category: "PA System",    description: "Slim-profile overhead speaker with 8W continuous output and high-clarity tweeter for crowded coach environments." },
  53: { name: "Coach Indicator Light",                 category: "PIS Display",  description: "Externally-mounted multi-colour LED indicator showing reservation status and accessibility designation per coach." },
  54: { name: "CCTV Junction Box",                     category: "CCTV",         description: "IP67-rated junction box for waterproof camera cabling terminations at bogie frame and under-frame locations." },
  55: { name: "Emergency PA Override Unit",            category: "PA System",    description: "Hardwired emergency override that cuts all audio and pushes a live alert announcement to every speaker immediately." },
  56: { name: "Multi-Screen Video Controller",         category: "Infotainment", description: "Video wall controller driving up to 6 screens from a single source with independent content zones and scheduling." },
  57: { name: "Passenger Counting Sensor",             category: "IPIS",         description: "Bi-directional IR/ToF sensor at each door counting boarding and alighting passengers for occupancy analytics." },
  58: { name: "Integrated Display Power Supply",       category: "PIS Display",  description: "DIN-rail PSU providing isolated 24V DC to up to 12 display units with per-channel overcurrent protection." },
};

const PA_PRODUCTS: Record<string, { name: string; category: string; description: string }> = {
  Emergency_Push_Button:    { name: "Emergency Push Button",    category: "PA System", description: "Hardened stainless-steel emergency call button for immediate guard notification with tamper-proof housing." },
  Driver_Desk:              { name: "Driver Desk PA Console",   category: "PA System", description: "Integrated loco-pilot console combining PA microphone, intercom handset, and zone-select controls in one unit." },
  Main_Processing_unit:     { name: "Main Processing Unit",     category: "PA System", description: "Central processor managing all PA, PIS, and IPIS subsystems with dual-redundant hot-standby failover." },
  Emergency_talk_back_unit: { name: "Emergency Talk-Back Unit", category: "PA System", description: "Passenger-activated emergency talkback station allowing two-way voice communication directly to the guard cabin." },
};

const paKeys = ["Emergency_Push_Button", "Driver_Desk", "Main_Processing_unit", "Emergency_talk_back_unit"];

const MARQUEE_ITEMS = [
  ...Array.from({ length: 58 }, (_, i) => {
    const num = i + 1;
    const src =
      num === 2  ? "/resources/product_images/2 (1).png"  :
      num === 17 ? "/resources/product_images/17 (2).png" :
                   `/resources/product_images/${num}.png`;
    return {
      id: `prod-${num}`,
      src,
      meta: PRODUCT_CATALOG[num] ?? {
        name: `Product ${num}`,
        category: "Railway Electronics",
        description: "High-quality railway electronics component for rolling stock applications.",
      },
    };
  }),
  ...paKeys.map((key) => ({
    id:   `pa-${key}`,
    src:  `/resources/pa/${key}.png`,
    meta: PA_PRODUCTS[key],
  })),
];

const CATEGORY_COLORS: Record<string, { bg: string; text: string; dot: string }> = {
  "PA System":    { bg: "bg-blue-50",   text: "text-blue-700",   dot: "bg-blue-500"   },
  "PIS Display":  { bg: "bg-teal-50",   text: "text-teal-700",   dot: "bg-teal-500"   },
  "IPIS":         { bg: "bg-indigo-50", text: "text-indigo-700", dot: "bg-indigo-500" },
  "CCTV":         { bg: "bg-amber-50",  text: "text-amber-700",  dot: "bg-amber-500"  },
  "Infotainment": { bg: "bg-purple-50", text: "text-purple-700", dot: "bg-purple-500" },
};

function getCategoryStyle(cat: string) {
  return CATEGORY_COLORS[cat] ?? { bg: "bg-gray-50", text: "text-gray-700", dot: "bg-gray-500" };
}

interface PopoverState {
  visible: boolean;
  // position relative to the <section> (position:relative)
  x: number;
  y: number;
  meta: { name: string; category: string; description: string };
}

export default function ProductShowCase() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const [paused,  setPaused]  = useState(false);
  const [popover, setPopover] = useState<PopoverState>({
    visible: false, x: 0, y: 0,
    meta: { name: "", category: "", description: "" },
  });

  const handleEnter = useCallback(
    (e: React.MouseEvent<HTMLDivElement>, meta: typeof MARQUEE_ITEMS[0]["meta"]) => {
      const cardRect = e.currentTarget.getBoundingClientRect();
      const secRect  = sectionRef.current?.getBoundingClientRect() ?? { left: 0, top: 0 };

      // Centre of the card horizontally, top edge of the card vertically — both relative to section
      const x = cardRect.left + cardRect.width / 2 - secRect.left;
      const y = cardRect.top                        - secRect.top;

      setPaused(true);
      setPopover({ visible: true, x, y, meta });
    },
    []
  );

  const handleLeave = useCallback(() => {
    setPaused(false);
    setPopover((p) => ({ ...p, visible: false }));
  }, []);

  const { bg, text, dot } = getCategoryStyle(popover.meta.category);

  return (
    <>
      <style>{`
        @keyframes marquee-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .marquee-track {
          display: flex;
          gap: 24px;
          align-items: center;
          width: max-content;
          animation: marquee-scroll 60s linear infinite;
          will-change: transform;
        }
        .marquee-track.paused {
          animation-play-state: paused;
        }
        .marquee-fade::before,
        .marquee-fade::after {
          content: '';
          position: absolute;
          top: 0; bottom: 0;
          width: 80px;
          z-index: 10;
          pointer-events: none;
        }
        .marquee-fade::before {
          left: 0;
          background: linear-gradient(to right, white, transparent);
        }
        .marquee-fade::after {
          right: 0;
          background: linear-gradient(to left, white, transparent);
        }
      `}</style>

      {/*
        ──────────────────────────────────────────────────────────────
        THE FIX: <section> is position:relative.
        The shared popover div lives here — a sibling of the marquee
        strip, NOT a child of it — so overflow:hidden on the strip
        cannot clip the popover.
        ──────────────────────────────────────────────────────────────
      */}
      <section ref={sectionRef} className="relative w-full py-14 bg-white">

        {/* ── Section Header ─────────────────────────────────────────── */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-8">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="block w-5 h-[2px] bg-[#00b0b9] rounded" />
                <span className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#00b0b9]">
                  Our Products
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a3a6b] tracking-tight leading-tight">
                Products Showcase
              </h2>
              <p className="mt-1.5 text-sm text-gray-400 font-medium">
                Hover any product to pause &amp; view details
              </p>
            </div>

            <div className="flex items-center gap-2 bg-[#edfcfd] border border-[#b6eef1] rounded-full px-4 py-2 flex-shrink-0">
              <span className="w-2 h-2 rounded-full bg-[#00b0b9] animate-pulse" />
              <span className="text-xs font-bold text-[#007a82]">
                {MARQUEE_ITEMS.length}+ Products Available
              </span>
            </div>
          </div>
        </div>

        {/* ── Shared Popover ─────────────────────────────────────────────
              Lives OUTSIDE overflow:hidden — absolute within <section>.
              x = horizontal centre of hovered card (relative to section).
              y = top edge of hovered card (relative to section).
        ──────────────────────────────────────────────────────────────── */}
        <div
          aria-hidden="true"
          style={{
            position:      "absolute",
            left:           popover.x,
            top:            popover.y - 12,     // 12px gap above the card
            transform:     "translate(-50%, -100%)",
            zIndex:         50,
            pointerEvents: "none",
            opacity:        popover.visible ? 1 : 0,
            transform:     `translate(-50%, calc(-100% + ${popover.visible ? "0px" : "8px"}))`,
            transition:    "opacity 160ms ease, transform 160ms ease",
          }}
        >
          {/* Popover card */}
          <div className="w-[240px] bg-white rounded-2xl border border-gray-100 overflow-hidden"
            style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.13), 0 2px 8px rgba(0,176,185,0.08)" }}
          >
            {/* Teal accent bar */}
            <div className="h-[3px]" style={{ background: "linear-gradient(to right, #00b0b9, #0097a7)" }} />

            <div className="p-4">
              {/* Category badge */}
              <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full mb-3 ${bg} ${text}`}>
                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dot}`} />
                {popover.meta.category}
              </span>

              {/* Product name */}
              <p className="text-[13.5px] font-bold text-[#0f2a4e] leading-snug mb-2">
                {popover.meta.name}
              </p>

              {/* Description */}
              <p className="text-[11.5px] text-gray-500 leading-relaxed">
                {popover.meta.description}
              </p>
            </div>
          </div>

          {/* Arrow tip */}
          <div className="flex justify-center">
            <div
              className="w-3 h-3 bg-white border-r border-b border-gray-100 rotate-45 -mt-[7px]"
              style={{ boxShadow: "2px 2px 4px rgba(0,0,0,0.06)" }}
            />
          </div>
        </div>

        {/* ── Marquee Strip ──────────────────────────────────────────────
              overflow:hidden here — the popover is a sibling, not a
              descendant, so it is never clipped by this overflow.
        ──────────────────────────────────────────────────────────────── */}
        <div
          className="
            marquee-fade relative overflow-hidden
            py-5 border-y border-gray-100
            bg-gradient-to-b from-gray-50/60 to-white
          "
        >
          <div className={`marquee-track${paused ? " paused" : ""}`}>
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <div
                key={`${item.id}-${i}`}
                onMouseEnter={(e) => handleEnter(e, item.meta)}
                onMouseLeave={handleLeave}
                className={`
                  relative flex-shrink-0 cursor-pointer
                  h-28 sm:h-36 flex items-center justify-center
                  bg-white rounded-xl border p-2
                  transition-all duration-200 ease-out
                  ${
                    popover.visible && popover.meta.name === item.meta.name
                      ? "border-[#00b0b9] scale-110 z-20"
                      : "border-gray-100 hover:border-[#00b0b9]/40 hover:scale-105"
                  }
                `}
                style={
                  popover.visible && popover.meta.name === item.meta.name
                    ? { boxShadow: "0 8px 24px rgba(0,176,185,0.18)" }
                    : {}
                }
              >
                <img
                  src={item.src}
                  alt={item.meta.name}
                  className="h-full w-auto object-contain select-none"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>

        {/* ── Category Legend ────────────────────────────────────────────── */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-6">
          <div className="flex flex-wrap gap-3">
            {Object.entries(CATEGORY_COLORS).map(([cat, style]) => (
              <span
                key={cat}
                className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${style.bg} ${style.text}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                {cat}
              </span>
            ))}
          </div>
        </div>

      </section>
    </>
  );
}