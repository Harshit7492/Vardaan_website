// "use client";

// import { useState, useEffect } from "react";

// // ─── Icons ──────────────────────────────────────────────────────────────────

// const MailIcon = () => (
//   <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
//     <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
//     <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
//   </svg>
// );

// const PhoneIcon = () => (
//   <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
//     <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
//   </svg>
// );

// const FacebookIcon = () => (
//   <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
//     <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
//   </svg>
// );

// const TwitterIcon = () => (
//   <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
//     <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
//   </svg>
// );

// const LinkedInIcon = () => (
//   <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
//     <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
//     <circle cx="4" cy="4" r="2" />
//   </svg>
// );

// const PinterestIcon = () => (
//   <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
//     <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
//   </svg>
// );

// const GoogleIcon = () => (
//   <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
//     <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
//   </svg>
// );

// const ChevronDownIcon = () => (
//   <svg className="w-3.5 h-3.5 ml-1 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
//   </svg>
// );

// const MenuIcon = () => (
//   <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
//   </svg>
// );

// const CloseIcon = () => (
//   <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
//   </svg>
// );

// // ─── Logo SVG ────────────────────────────────────────────────────────────────

// const VardaanLogo = () => (
//   <img
//     src="/resources/header_images/logo1.png"
//     alt="Vardaan Logo"
//     className="h-12 sm:h-14 md:h-16  w-auto object-contain flex-shrink-0"
//   />
// );

// // ─── ISO & Make-in-India badges (Desktop only) ──────────────────────────────

// const IsoBadge = () => (
//   <img
//     src="/resources/header_images/iso.jpg"
//     alt="ISO Certified"
//     className="h-10 sm:h-12 md:h-14 w-auto object-contain flex-shrink-0"
//   />
// );

// const MakeInIndiaBadge = () => (
//   <img
//     src="/resources/header_images/make_in_india.PNG"
//     alt="Make in India"
//     className="h-8 sm:h-10 md:h-12 w-auto object-contain flex-shrink-0"
//   />
// );

// // ─── Nav items ───────────────────────────────────────────────────────────────

// interface DropdownItem {
//   label: string;
//   href: string;
// }

// interface NavItem {
//   label: string;
//   href: string;
//   dropdown?: DropdownItem[];
// }

// const NAV_ITEMS: NavItem[] = [
//   { label: "Home", href: "/" },
//   { label: "About Us", href: "/about-us" },
//   {
//     label: "Product Range",
//     href: "#",
//     dropdown: [
//       { label: "Public Address (PA)", href: "/products/public-address" },
//       { label: "Passenger Information System (PIS)", href: "/products/passenger-information-system" },
//       { label: "CCTV", href: "/products/cctv" },
//       { label: "Information On Board (IOB)", href: "/products/iob" },
//     ],
//   },
//   { label: "Customers", href: "/customers" },
//   { label: "Career", href: "/career" },
//   { label: "Contact Us", href: "/contact-us" },
// ];

// const SOCIAL_LINKS = [
//   { icon: <FacebookIcon />, label: "Facebook", href: "#" },
//   { icon: <TwitterIcon />, label: "Twitter", href: "#" },
//   { icon: <LinkedInIcon />, label: "LinkedIn", href: "#" },
//   { icon: <PinterestIcon />, label: "Pinterest", href: "#" },
//   { icon: <GoogleIcon />, label: "Google", href: "#" },
// ];

// // ─── Main Component ──────────────────────────────────────────────────────────

// export default function VardaanHeader() {
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState<string | null>(null);
//   const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 50);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   // Prevent body scroll when mobile menu is open
//   useEffect(() => {
//     if (mobileOpen) {
//       document.body.style.overflow = "hidden";
//     } else {
//       document.body.style.overflow = "unset";
//     }
//     return () => {
//       document.body.style.overflow = "unset";
//     };
//   }, [mobileOpen]);

//   const toggleDropdown = (label: string) => {
//     setOpenDropdown((prev) => (prev === label ? null : label));
//   };

//   const closeMobileMenu = () => {
//     setMobileOpen(false);
//     setMobileDropdown(null);
//   };

//   return (
//     <>
//       <header className="w-full font-sans fixed top-0 left-0 right-0 z-50">
       
//         {/* ── MAIN HEADER ─────────────────────────────────────────────────── */}
//         <div
//           className={`w-full bg-white transition-all duration-300 ${
//             scrolled ? "shadow-lg" : "shadow-sm"
//           } border-b border-gray-100`}
//         >
//           <div className="mx-auto px-3 sm:px-6 lg:px-8">
//             <div className="flex items-center justify-between py-2 sm:py-3 md:py-4">
//               {/* Logo */}
//               <a href="/" className="flex items-center gap-2 sm:gap-3 group">
//                 <VardaanLogo />
// {/* <span className="font-bold text-blue-600">Vardaan</span> */}
//               </a>

//               {/* Badges (Desktop only) + Mobile menu toggle */}
//               <div className="flex items-center gap-2 sm:gap-4">
//                 {/* Badges - visible only on desktop (md and above) */}
//                 <div className="hidden md:flex items-center gap-2 lg:gap-3">
//                   <IsoBadge />
//                   <MakeInIndiaBadge />
//                 </div>

//                 {/* Mobile hamburger */}
//                 <button
//                   className="md:hidden p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#00b0b9]"
//                   onClick={() => setMobileOpen(true)}
//                   aria-label="Open menu"
//                 >
//                   <MenuIcon />
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ── DESKTOP NAVIGATION ──────────────────────────────────────────────── */}
//         <nav
//           className="w-full hidden md:block relative"
//           style={{ backgroundColor: "#1a3a6b" }}
//         >
//           <div className=" mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
//             <ul className="flex items-center gap-4 lg:gap-8 text-base lg:text-lg font-semibold">
//               {NAV_ITEMS.map((item) => (
//                 <li
//                   key={item.label}
//                   className="relative"
//                   onMouseEnter={() => item.dropdown && setOpenDropdown(item.label)}
//                   onMouseLeave={() => setOpenDropdown(null)}
//                 >
//                   <a
//                     href={item.href}
//                     className="flex items-center gap-1 px-4 py-4 text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 transition-all duration-200"
//                     onClick={(e) => {
//                       if (item.dropdown) {
//                         e.preventDefault();
//                         toggleDropdown(item.label);
//                       }
//                     }}
//                   >
//                     {item.label}
//                     {item.dropdown && <ChevronDownIcon />}
//                   </a>

//                   {/* Desktop Dropdown */}
//                   {item.dropdown && openDropdown === item.label && (
//                     <div
//                       className="absolute top-full left-0 z-50 min-w-[220px] bg-white shadow-xl rounded-b-lg overflow-hidden animate-fadeInDown"
//                       style={{ borderTop: "3px solid #00b0b9" }}
//                     >
//                       {item.dropdown.map((sub) => (
//                         <a
//                           key={sub.label}
//                           href={sub.href}
//                           className="block px-5 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#00b0b9] border-b border-gray-100 last:border-0 transition-all duration-200"
//                         >
//                           {sub.label}
//                         </a>
//                       ))}
//                     </div>
//                   )}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </nav>
//       </header>

//       {/* Spacer to prevent content from hiding under fixed header */}
//       <div className="h-[100px] sm:h-[110px] md:h-[130px]"></div>

//       {/* ── MOBILE SIDEBAR MENU (Left Side) ─────────────────────────────────── */}
//       <>
//         {/* Overlay */}
//         <div
//           className={`fixed inset-0 bg-black/50 z-50 transition-all duration-300 md:hidden ${
//             mobileOpen ? "opacity-100 visible" : "opacity-0 invisible"
//           }`}
//           onClick={closeMobileMenu}
//         />

//         {/* Sidebar - No badges */}
//         <div
//           className={`fixed top-0 left-0 bottom-0 w-[280px] sm:w-[320px] bg-[#1a3a6b] z-50 shadow-2xl transform transition-transform duration-300 ease-out md:hidden flex flex-col ${
//             mobileOpen ? "translate-x-0" : "-translate-x-full"
//           }`}
//         >
//           {/* Sidebar Header */}
//           <div className="flex items-center justify-between p-4 border-b border-white/20">
//             <VardaanLogo />
//             <button
//               onClick={closeMobileMenu}
//               className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-all duration-200"
//               aria-label="Close menu"
//             >
//               <CloseIcon />
//             </button>
//           </div>

//           {/* Navigation Links - No badges section */}
//           <div className="flex-1 overflow-y-auto py-4">
//             <ul>
//               {NAV_ITEMS.map((item) => (
//                 <li key={item.label} className="border-b border-white/10">
//                   <div className="flex items-center justify-between">
//                     <a
//                       href={item.href}
//                       className="flex-1 px-5 py-3.5 text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 transition-colors"
//                       onClick={() => !item.dropdown && closeMobileMenu()}
//                     >
//                       {item.label}
//                     </a>
//                     {item.dropdown && (
//                       <button
//                         className="px-4 py-3.5 text-white/80 hover:text-white transition-colors"
//                         onClick={() =>
//                           setMobileDropdown((prev) =>
//                             prev === item.label ? null : item.label
//                           )
//                         }
//                         aria-label={`Toggle ${item.label} submenu`}
//                       >
//                         <ChevronDownIcon />
//                       </button>
//                     )}
//                   </div>

//                   {/* Mobile sub-menu */}
//                   {item.dropdown && mobileDropdown === item.label && (
//                     <div className="bg-[#0f2a4e] animate-slideDown">
//                       {item.dropdown.map((sub) => (
//                         <a
//                           key={sub.label}
//                           href={sub.href}
//                           className="block px-8 py-3 text-xs text-white/75 hover:text-white hover:bg-white/10 border-t border-white/10 transition-colors"
//                           onClick={closeMobileMenu}
//                         >
//                           {sub.label}
//                         </a>
//                       ))}
//                     </div>
//                   )}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Social Links in Sidebar */}
//           <div className="p-4 border-t border-white/20">
//             <p className="text-white/60 text-xs mb-3 text-center">Follow Us</p>
//             <div className="flex items-center justify-center gap-4">
//               {SOCIAL_LINKS.map((s) => (
//                 <a
//                   key={s.label}
//                   href={s.href}
//                   aria-label={s.label}
//                   className="text-white/70 hover:text-[#00b0b9] transition-colors p-1"
//                 >
//                   {s.icon}
//                 </a>
//               ))}
//             </div>
//           </div>
//         </div>
//       </>

//       {/* CSS Animations */}
//       <style jsx>{`
//         @keyframes fadeInDown {
//           from {
//             opacity: 0;
//             transform: translateY(-10px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
        
//         @keyframes slideDown {
//           from {
//             opacity: 0;
//             max-height: 0;
//           }
//           to {
//             opacity: 1;
//             max-height: 500px;
//           }
//         }
        
//         .animate-fadeInDown {
//           animation: fadeInDown 0.2s ease-out;
//         }
        
//         .animate-slideDown {
//           animation: slideDown 0.3s ease-out;
//         }
//       `}</style>
//     </>
//   );
// }

"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";

// ─── Icons ───────────────────────────────────────────────────────────────────

const MailIcon = () => (
  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
  </svg>
);

const PhoneIcon = () => (
  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
  </svg>
);

const FacebookIcon = () => (
  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const PinterestIcon = () => (
  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
  </svg>
);

const GoogleIcon = () => (
  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
  </svg>
);

const ChevronIcon = ({ open }: { open: boolean }) => (
  <motion.svg
    className="w-3 h-3 ml-1"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    viewBox="0 0 24 24"
    animate={{ rotate: open ? 180 : 0 }}
    transition={{ duration: 0.2 }}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </motion.svg>
);

const MenuIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const CloseIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

// ─── Logo & Badges ───────────────────────────────────────────────────────────

const VardaanLogo = ({ small = false }: { small?: boolean }) => (
  <img
    src="/resources/header_images/logo1.png"
    alt="Vardaan Logo"
    className={`${small ? "h-9" : "h-12 sm:h-14"} w-auto object-contain flex-shrink-0`}
  />
);

const IsoBadge = () => (
  <img
    src="/resources/header_images/iso.jpg"
    alt="ISO Certified"
    className="h-10 w-auto object-contain flex-shrink-0 opacity-90"
  />
);

const MakeInIndiaBadge = () => (
  <img
    src="/resources/header_images/make_in_india.PNG"
    alt="Make in India"
    className="h-9 w-auto object-contain flex-shrink-0 opacity-90"
  />
);

// ─── Types & Data ────────────────────────────────────────────────────────────

interface DropdownItem {
  label: string;
  href: string;
  description?: string;
}

interface NavItem {
  label: string;
  href: string;
  dropdown?: DropdownItem[];
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  {
    label: "Product Range",
    href: "#",
    dropdown: [
      { label: "Public Address (PA)", href: "/products/public-address", description: "Advanced PA systems for public spaces" },
      { label: "Passenger Information System", href: "/products/passenger-information-system", description: "Real-time PIS solutions" },
      { label: "CCTV", href: "/products/cctv", description: "Surveillance & security systems" },
      { label: "Information On Board (IOB)", href: "/products/iob", description: "In-vehicle information displays" },
    ],
  },
  { label: "Customers", href: "/customers" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact-us" },
];

const SOCIAL_LINKS = [
  { icon: <FacebookIcon />, label: "Facebook", href: "#" },
  { icon: <TwitterIcon />, label: "Twitter", href: "#" },
  { icon: <LinkedInIcon />, label: "LinkedIn", href: "#" },
  { icon: <PinterestIcon />, label: "Pinterest", href: "#" },
  { icon: <GoogleIcon />, label: "Google", href: "#" },
];

// ─── Dropdown Menu ───────────────────────────────────────────────────────────

const DropdownMenu = ({ items }: { items: DropdownItem[] }) => (
  <motion.div
    initial={{ opacity: 0, y: 8, scale: 0.97 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 8, scale: 0.97 }}
    transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
    className="absolute top-[calc(100%+8px)] left-0 z-50 w-64 rounded-xl overflow-hidden"
    style={{
      background: "rgba(255,255,255,0.97)",
      backdropFilter: "blur(20px)",
      boxShadow: "0 20px 60px rgba(26,58,107,0.18), 0 4px 16px rgba(0,176,185,0.08)",
      border: "1px solid rgba(26,58,107,0.08)",
    }}
  >
    {/* Accent line */}
    <div className="h-0.5 w-full" style={{ background: "linear-gradient(90deg, #00b0b9, #1a3a6b)" }} />
    <div className="py-2">
      {items.map((item, i) => (
        <motion.a
          key={item.label}
          href={item.href}
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05, duration: 0.18 }}
          className="group flex flex-col px-4 py-3 hover:bg-slate-50 transition-colors duration-150 border-b border-slate-50 last:border-0"
        >
          <span className="text-sm font-semibold text-[#1a3a6b] group-hover:text-[#00b0b9] transition-colors duration-150 font-['Outfit',sans-serif]">
            {item.label}
          </span>
          {item.description && (
            <span className="text-xs text-slate-400 mt-0.5 font-['Outfit',sans-serif]">{item.description}</span>
          )}
        </motion.a>
      ))}
    </div>
  </motion.div>
);

// ─── Main Component ──────────────────────────────────────────────────────────

export default function VardaanHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  // Scroll behavior
  const { scrollY } = useScroll();
  const [headerState, setHeaderState] = useState<"top" | "scrolled" | "hidden">("top");
  const lastScrollY = useRef(0);

  useMotionValueEvent(scrollY, "change", (current) => {
    const prev = lastScrollY.current;
    const diff = current - prev;

    if (current < 60) {
      setHeaderState("top");
    } else if (diff > 4 && current > 120) {
      // Scrolling down fast → hide
      setHeaderState("hidden");
    } else if (diff < -4) {
      // Scrolling up → show compact
      setHeaderState("scrolled");
    }
    lastScrollY.current = current;
  });

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [mobileOpen]);

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileDropdown(null);
  };

  const isTop = headerState === "top";
  const isHidden = headerState === "hidden";

  return (
    <>
      {/* ── Google Font import ─────────────────────────────────────── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
        * { font-family: 'Outfit', sans-serif; }
      `}</style>

      <motion.header
        className="fixed top-0 left-0 right-0 z-50 w-full"
        animate={{ y: isHidden ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* ── TOP INFO BAR (only at page top) ──────────────────────── */}
        <AnimatePresence>
          {isTop && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="w-full overflow-hidden"
              style={{ background: "linear-gradient(90deg, #0f2a4e 0%, #1a3a6b 50%, #0d3460 100%)" }}
            >
              <div className="mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-1.5">
                {/* Contact info */}
                <div className="flex items-center gap-4">
                  <a
                    href="tel:+911234567890"
                    className="flex items-center gap-1.5 text-white/70 hover:text-[#00b0b9] transition-colors text-xs"
                  >
                    <PhoneIcon />
                    <span>+91 12345 67890</span>
                  </a>
                  <a
                    href="mailto:info@vardaan.com"
                    className="hidden sm:flex items-center gap-1.5 text-white/70 hover:text-[#00b0b9] transition-colors text-xs"
                  >
                    <MailIcon />
                    <span>info@vardaan.com</span>
                  </a>
                </div>

                {/* Social links */}
                <div className="flex items-center gap-2">
                  {SOCIAL_LINKS.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className="w-6 h-6 flex items-center justify-center rounded text-white/50 hover:text-[#00b0b9] hover:bg-white/5 transition-all duration-200"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── MAIN HEADER BAND ─────────────────────────────────────── */}
        <motion.div
          className="w-full relative"
          animate={{
            background: isTop
              ? "rgba(255,255,255,1)"
              : "rgba(255,255,255,0.92)",
            backdropFilter: isTop ? "none" : "blur(20px)",
            boxShadow: isTop
              ? "0 1px 0 rgba(0,0,0,0.06)"
              : "0 4px 32px rgba(26,58,107,0.12)",
          }}
          transition={{ duration: 0.3 }}
        >
          {/* Thin accent line at top of main header */}
          <div
            className="absolute top-0 left-0 right-0 h-0.5"
            style={{ background: "linear-gradient(90deg, #00b0b9 0%, #1a3a6b 60%, transparent 100%)" }}
          />

          <div className="mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between py-3 md:py-4">
              {/* Logo */}
              <motion.a
                href="/"
                className="flex items-center gap-3 flex-shrink-0"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <VardaanLogo small={!isTop} />
              </motion.a>

              {/* Desktop: Badges + Nav is below — just badges here */}
              <div className="hidden md:flex items-center gap-4">
                <AnimatePresence>
                  {isTop && (
                    <motion.div
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                    >
                      <IsoBadge />
                      <div className="w-px h-8 bg-slate-200" />
                      <MakeInIndiaBadge />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* CTA Button */}
                <motion.a
                  href="/contact-us"
                  className="hidden lg:flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold text-white transition-all duration-200"
                  style={{ background: "linear-gradient(135deg, #00b0b9, #0098a0)" }}
                  whileHover={{ scale: 1.04, boxShadow: "0 6px 20px rgba(0,176,185,0.4)" }}
                  whileTap={{ scale: 0.97 }}
                >
                  Get a Quote
                </motion.a>
              </div>

              {/* Mobile hamburger */}
              <motion.button
                className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg text-[#1a3a6b] hover:bg-slate-50 transition-colors"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                whileTap={{ scale: 0.92 }}
              >
                <MenuIcon />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* ── DESKTOP NAVIGATION BAR ───────────────────────────────── */}
        <nav
          className="w-full hidden md:block relative"
          style={{ background: "linear-gradient(90deg, #1a3a6b 0%, #0f2a4e 40%, #1a3a6b 100%)" }}
        >
          {/* Subtle noise texture overlay */}
          <div
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            }}
          />
          <div className="mx-auto px-4 sm:px-6 lg:px-8 relative">
            <ul className="flex items-center justify-center gap-1">
              {NAV_ITEMS.map((item) => (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.dropdown && setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <motion.a
                    href={item.href}
                    className="relative flex items-center gap-1 px-4 py-3.5 text-sm font-medium text-white/80 hover:text-white transition-colors duration-150 group"
                    onClick={(e) => {
                      if (item.dropdown) e.preventDefault();
                    }}
                    whileHover="hover"
                  >
                    {item.label}
                    {item.dropdown && (
                      <ChevronIcon open={openDropdown === item.label} />
                    )}
                    {/* Underline indicator */}
                    <motion.span
                      className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full"
                      style={{ background: "#00b0b9" }}
                      initial={{ scaleX: 0, opacity: 0 }}
                      variants={{ hover: { scaleX: 1, opacity: 1 } }}
                      transition={{ duration: 0.2 }}
                    />
                  </motion.a>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {item.dropdown && openDropdown === item.label && (
                      <DropdownMenu items={item.dropdown} />
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </motion.header>

      {/* Spacer */}
      <div className="h-[120px] sm:h-[130px] md:h-[150px]" />

      {/* ── MOBILE SIDEBAR ───────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Overlay */}
            <motion.div
              className="fixed inset-0 z-50 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              style={{ background: "rgba(10,20,40,0.6)", backdropFilter: "blur(4px)" }}
              onClick={closeMobileMenu}
            />

            {/* Sidebar panel */}
            <motion.div
              className="fixed top-0 left-0 bottom-0 w-[300px] z-50 md:hidden flex flex-col overflow-hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
              style={{
                background: "linear-gradient(160deg, #1a3a6b 0%, #0f2347 100%)",
                boxShadow: "12px 0 48px rgba(0,0,0,0.4)",
              }}
            >
              {/* Top accent */}
              <div className="h-1 w-full" style={{ background: "linear-gradient(90deg, #00b0b9, #1a3a6b)" }} />

              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <VardaanLogo />
                <motion.button
                  onClick={closeMobileMenu}
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-all"
                  whileTap={{ scale: 0.9 }}
                  aria-label="Close"
                >
                  <CloseIcon />
                </motion.button>
              </div>

              {/* Nav links */}
              <div className="flex-1 overflow-y-auto py-3">
                {NAV_ITEMS.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.06, duration: 0.25 }}
                  >
                    <div className="flex items-center border-b border-white/8">
                      <a
                        href={item.href}
                        className="flex-1 px-5 py-3.5 text-sm font-medium text-white/85 hover:text-white hover:bg-white/8 transition-colors"
                        onClick={() => !item.dropdown && closeMobileMenu()}
                      >
                        {item.label}
                      </a>
                      {item.dropdown && (
                        <button
                          className="px-4 py-3.5 text-white/60 hover:text-white transition-colors"
                          onClick={() =>
                            setMobileDropdown((p) => (p === item.label ? null : item.label))
                          }
                        >
                          <ChevronIcon open={mobileDropdown === item.label} />
                        </button>
                      )}
                    </div>

                    {/* Sub items */}
                    <AnimatePresence>
                      {item.dropdown && mobileDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className="overflow-hidden"
                          style={{ background: "rgba(0,0,0,0.2)" }}
                        >
                          {item.dropdown.map((sub, si) => (
                            <motion.a
                              key={sub.label}
                              href={sub.href}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: si * 0.04 }}
                              className="flex items-center gap-2 pl-8 pr-5 py-3 text-xs text-white/65 hover:text-[#00b0b9] hover:bg-white/5 border-b border-white/5 transition-all"
                              onClick={closeMobileMenu}
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                                style={{ background: "#00b0b9" }}
                              />
                              {sub.label}
                            </motion.a>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>

              {/* Badges in mobile sidebar */}
              <div className="px-5 py-4 border-t border-white/10 flex items-center gap-3">
                <IsoBadge />
                <MakeInIndiaBadge />
              </div>

              {/* Social + CTA */}
              <div className="px-5 pb-5 pt-3 border-t border-white/10 space-y-4">
                <div className="flex items-center gap-3">
                  {SOCIAL_LINKS.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-white/50 hover:text-[#00b0b9] hover:bg-white/10 transition-all"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
                <a
                  href="/contact-us"
                  className="w-full flex items-center justify-center py-2.5 rounded-xl text-sm font-semibold text-white transition-all"
                  style={{ background: "linear-gradient(135deg, #00b0b9, #0098a0)" }}
                  onClick={closeMobileMenu}
                >
                  Get a Quote
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}