// // "use client";

// // import { useState, useEffect } from "react";

// // // ─── Icons ──────────────────────────────────────────────────────────────────

// // const MailIcon = () => (
// //   <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
// //     <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
// //     <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
// //   </svg>
// // );

// // const PhoneIcon = () => (
// //   <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
// //     <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
// //   </svg>
// // );

// // const FacebookIcon = () => (
// //   <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
// //     <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
// //   </svg>
// // );

// // const TwitterIcon = () => (
// //   <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
// //     <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
// //   </svg>
// // );

// // const LinkedInIcon = () => (
// //   <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
// //     <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
// //     <circle cx="4" cy="4" r="2" />
// //   </svg>
// // );

// // const PinterestIcon = () => (
// //   <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
// //     <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
// //   </svg>
// // );

// // const GoogleIcon = () => (
// //   <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
// //     <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
// //   </svg>
// // );

// // const ChevronDownIcon = () => (
// //   <svg className="w-3.5 h-3.5 ml-1 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
// //     <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
// //   </svg>
// // );

// // const MenuIcon = () => (
// //   <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
// //     <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
// //   </svg>
// // );

// // const CloseIcon = () => (
// //   <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
// //     <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
// //   </svg>
// // );

// // // ─── Logo SVG ────────────────────────────────────────────────────────────────

// // const VardaanLogo = () => (
// //   <img
// //     src="/resources/header_images/logo1.png"
// //     alt="Vardaan Logo"
// //     className="h-12 sm:h-14 md:h-16  w-auto object-contain flex-shrink-0"
// //   />
// // );

// // // ─── ISO & Make-in-India badges (Desktop only) ──────────────────────────────

// // const IsoBadge = () => (
// //   <img
// //     src="/resources/header_images/iso.jpg"
// //     alt="ISO Certified"
// //     className="h-10 sm:h-12 md:h-14 w-auto object-contain flex-shrink-0"
// //   />
// // );

// // const MakeInIndiaBadge = () => (
// //   <img
// //     src="/resources/header_images/makeinIndia.webp"
// //     alt="Make in India"
// //     className="h-16 sm:h-18 md:h-20 w-auto object-contain flex-shrink-0"
// //   />
// // );

// // // ─── Nav items ───────────────────────────────────────────────────────────────

// // interface DropdownItem {
// //   label: string;
// //   href: string;
// // }

// // interface NavItem {
// //   label: string;
// //   href: string;
// //   dropdown?: DropdownItem[];
// // }

// // const NAV_ITEMS: NavItem[] = [
// //   { label: "Home", href: "/" },
// //   { label: "About Us", href: "/about-us" },
// //   {
// //     label: "Product Range",
// //     href: "#",
// //     dropdown: [
// //       { label: "Public Address (PA)", href: "/products/public-address" },
// //       { label: "Passenger Information System (PIS)", href: "/products/passenger-information-system" },
// //       { label: "CCTV", href: "/products/cctv" },
// //       { label: "Information On Board (IOB)", href: "/products/iob" },
// //     ],
// //   },
// //   { label: "Customers", href: "/customers" },
// //   { label: "Career", href: "/career" },
// //   { label: "Contact Us", href: "/contact-us" },
// // ];

// // const SOCIAL_LINKS = [
// //   { icon: <FacebookIcon />, label: "Facebook", href: "#" },
// //   { icon: <TwitterIcon />, label: "Twitter", href: "#" },
// //   { icon: <LinkedInIcon />, label: "LinkedIn", href: "#" },
// //   { icon: <PinterestIcon />, label: "Pinterest", href: "#" },
// //   { icon: <GoogleIcon />, label: "Google", href: "#" },
// // ];

// // // ─── Main Component ──────────────────────────────────────────────────────────

// // export default function VardaanHeader() {
// //   const [mobileOpen, setMobileOpen] = useState(false);
// //   const [openDropdown, setOpenDropdown] = useState<string | null>(null);
// //   const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
// //   const [scrolled, setScrolled] = useState(false);

// //   useEffect(() => {
// //     const handleScroll = () => {
// //       setScrolled(window.scrollY > 50);
// //     };
// //     window.addEventListener("scroll", handleScroll);
// //     return () => window.removeEventListener("scroll", handleScroll);
// //   }, []);

// //   // Prevent body scroll when mobile menu is open
// //   useEffect(() => {
// //     if (mobileOpen) {
// //       document.body.style.overflow = "hidden";
// //     } else {
// //       document.body.style.overflow = "unset";
// //     }
// //     return () => {
// //       document.body.style.overflow = "unset";
// //     };
// //   }, [mobileOpen]);

// //   const toggleDropdown = (label: string) => {
// //     setOpenDropdown((prev) => (prev === label ? null : label));
// //   };

// //   const closeMobileMenu = () => {
// //     setMobileOpen(false);
// //     setMobileDropdown(null);
// //   };

// //   return (
// //     <>
// //     <header
// //       className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 hidden md:block ${
// //         scrolled
// //           ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100"
// //           : "bg-white shadow-sm border-b border-gray-100"
// //       }`}
// //     >
// //       <div className=" mx-auto px-4 sm:px-6 lg:px-8">
// //         <div className="flex items-center justify-between h-18">
// //           {/* Logo */}
// //     <a href="/" className="flex flex-col items-center group shrink-0">
// //   <VardaanLogo />

// //   <span className=" text-sm font-semibold text-gray-800 group-hover:text-[#00b0b9] transition-colors text-center">
// //     Vardaan Electronics Industries
// //   </span>
// // </a>

// //           {/* Desktop Navigation */}
// //           <nav className="flex items-center gap-8">
// //             {NAV_ITEMS.map((item) => (
// //               <a
// //                 key={item.label}
// //                 href={item.href}
// //                 className="text-sm font-medium text-gray-700 hover:text-[#00b0b9] transition-colors relative group py-2"
// //               >
// //                 {item.label}
// //                 <span className="absolute -bottom-0 left-0 w-0 h-0.5 bg-[#00b0b9] transition-all duration-300 group-hover:w-full"></span>
// //               </a>
// //             ))}
// //           </nav>

// //           {/* Badges */}
// //           <div className="flex items-center gap-3">
// //             <IsoBadge />
// //             <MakeInIndiaBadge />
// //           </div>
// //         </div>
// //       </div>
// //     </header>

      

// //       {/* ── MOBILE SIDEBAR MENU (Left Side) ─────────────────────────────────── */}
// //       <>
// //         {/* Overlay */}
// //         <div
// //           className={`fixed inset-0 bg-black/50 z-50 transition-all duration-300 md:hidden ${
// //             mobileOpen ? "opacity-100 visible" : "opacity-0 invisible"
// //           }`}
// //           onClick={closeMobileMenu}
// //         />

// //         {/* Sidebar - No badges */}
// //         <div
// //           className={`fixed top-0 left-0 bottom-0 w-[280px] sm:w-[320px] bg-[#1a3a6b] z-50 shadow-2xl transform transition-transform duration-300 ease-out md:hidden flex flex-col ${
// //             mobileOpen ? "translate-x-0" : "-translate-x-full"
// //           }`}
// //         >
// //           {/* Sidebar Header */}
// //           <div className="flex items-center justify-between p-4 border-b border-white/20">
// //             <VardaanLogo />
// //             <button
// //               onClick={closeMobileMenu}
// //               className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-all duration-200"
// //               aria-label="Close menu"
// //             >
// //               <CloseIcon />
// //             </button>
// //           </div>

// //           {/* Navigation Links - No badges section */}
// //           <div className="flex-1 overflow-y-auto py-4">
// //             <ul>
// //               {NAV_ITEMS.map((item) => (
// //                 <li key={item.label} className="border-b border-white/10">
// //                   <div className="flex items-center justify-between">
// //                     <a
// //                       href={item.href}
// //                       className="flex-1 px-5 py-3.5 text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 transition-colors"
// //                       onClick={() => !item.dropdown && closeMobileMenu()}
// //                     >
// //                       {item.label}
// //                     </a>
// //                     {item.dropdown && (
// //                       <button
// //                         className="px-4 py-3.5 text-white/80 hover:text-white transition-colors"
// //                         onClick={() =>
// //                           setMobileDropdown((prev) =>
// //                             prev === item.label ? null : item.label
// //                           )
// //                         }
// //                         aria-label={`Toggle ${item.label} submenu`}
// //                       >
// //                         <ChevronDownIcon />
// //                       </button>
// //                     )}
// //                   </div>

// //                   {/* Mobile sub-menu */}
// //                   {item.dropdown && mobileDropdown === item.label && (
// //                     <div className="bg-[#0f2a4e] animate-slideDown">
// //                       {item.dropdown.map((sub) => (
// //                         <a
// //                           key={sub.label}
// //                           href={sub.href}
// //                           className="block px-8 py-3 text-xs text-white/75 hover:text-white hover:bg-white/10 border-t border-white/10 transition-colors"
// //                           onClick={closeMobileMenu}
// //                         >
// //                           {sub.label}
// //                         </a>
// //                       ))}
// //                     </div>
// //                   )}
// //                 </li>
// //               ))}
// //             </ul>
// //           </div>

// //           {/* Social Links in Sidebar */}
// //           <div className="p-4 border-t border-white/20">
// //             <p className="text-white/60 text-xs mb-3 text-center">Follow Us</p>
// //             <div className="flex items-center justify-center gap-4">
// //               {SOCIAL_LINKS.map((s) => (
// //                 <a
// //                   key={s.label}
// //                   href={s.href}
// //                   aria-label={s.label}
// //                   className="text-white/70 hover:text-[#00b0b9] transition-colors p-1"
// //                 >
// //                   {s.icon}
// //                 </a>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       </>

// //       {/* CSS Animations */}
// //       <style jsx>{`
// //         @keyframes fadeInDown {
// //           from {
// //             opacity: 0;
// //             transform: translateY(-10px);
// //           }
// //           to {
// //             opacity: 1;
// //             transform: translateY(0);
// //           }
// //         }
        
// //         @keyframes slideDown {
// //           from {
// //             opacity: 0;
// //             max-height: 0;
// //           }
// //           to {
// //             opacity: 1;
// //             max-height: 500px;
// //           }
// //         }
        
// //         .animate-fadeInDown {
// //           animation: fadeInDown 0.2s ease-out;
// //         }
        
// //         .animate-slideDown {
// //           animation: slideDown 0.3s ease-out;
// //         }
// //       `}</style>
// //     </>
// //   );
// // }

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

// // ─── Logo & Badges ──────────────────────────────────────────────────────────
// const VardaanLogo = () => (
//   <img
//     src="/resources/header_images/logo1.png"
//     alt="Vardaan Logo"
//     className="h-12 sm:h-14 md:h-16 w-auto object-contain flex-shrink-0"
//   />
// );

// const IsoBadge = () => (
//   <img
//     src="/resources/header_images/iso.jpg"
//     alt="ISO Certified"
//     className="h-10 sm:h-12 md:h-14 w-auto object-contain flex-shrink-0"
//   />
// );

// const MakeInIndiaBadge = () => (
//   <img
//     src="/resources/header_images/makeinIndia.webp"
//     alt="Make in India"
//     className="h-16 sm:h-18 md:h-20 w-auto object-contain flex-shrink-0"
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

//   // Desktop Dropdown Handlers
//   const handleMouseEnter = (label: string) => {
//     setOpenDropdown(label);
//   };

//   const handleMouseLeave = () => {
//     setOpenDropdown(null);
//   };

//   const closeMobileMenu = () => {
//     setMobileOpen(false);
//     setMobileDropdown(null);
//   };

//   return (
//     <>
//       <header
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 hidden md:block ${
//           scrolled
//             ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100"
//             : "bg-white shadow-sm border-b border-gray-100"
//         }`}
//       >
//         <div className="mx-auto px-4 sm:px-6 lg:px-8 py-2">
//           <div className="flex items-center justify-between h-18">
//             {/* Logo */}
//             <a href="/" className="flex flex-col items-center group shrink-0">
//               <VardaanLogo />
//               <span className="text-sm font-semibold text-gray-800 group-hover:text-[#00b0b9] transition-colors text-center">
//                 Vardaan Electronics Industries
//               </span>
//             </a>

//             {/* Desktop Navigation with Dropdown */}
//             <nav className="flex items-center gap-10">
//               {NAV_ITEMS.map((item) => (
//                 <div
//                   key={item.label}
//                   className="relative group"
//                   onMouseEnter={() => item.dropdown && handleMouseEnter(item.label)}
//                   onMouseLeave={handleMouseLeave}
//                 >
//                   <a
//                     href={item.href}
//                     className="text-sm font-medium text-gray-700 hover:text-[#00b0b9] transition-colors relative py-2 flex items-center"
//                   >
//                     {item.label}
//                     {item.dropdown && (
//                       <ChevronDownIcon />
//                     )}
//                     <span className="absolute -bottom-0 left-0 w-0 h-0.5 bg-[#00b0b9] transition-all duration-300 group-hover:w-full"></span>
//                   </a>

//                   {/* Desktop Dropdown Menu */}
//                   {item.dropdown && openDropdown === item.label && (
//                     <div className="absolute left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50">
//                       {item.dropdown.map((sub) => (
//                         <a
//                           key={sub.label}
//                           href={sub.href}
//                           className="block px-5 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#00b0b9] transition-colors"
//                         >
//                           {sub.label}
//                         </a>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               ))}
//             </nav>

//             {/* Badges */}
//             <div className="flex items-center gap-3">
//               <IsoBadge />
//               <MakeInIndiaBadge />
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* ── MOBILE SIDEBAR MENU ─────────────────────────────────── */}
//       <>
//         {/* Overlay */}
//         <div
//           className={`fixed inset-0 bg-black/50 z-50 transition-all duration-300 md:hidden ${
//             mobileOpen ? "opacity-100 visible" : "opacity-0 invisible"
//           }`}
//           onClick={closeMobileMenu}
//         />

//         {/* Sidebar */}
//         <div
//           className={`fixed top-0 left-0 bottom-0 w-[280px] sm:w-[320px] bg-[#1a3a6b] z-50 shadow-2xl transform transition-transform duration-300 ease-out md:hidden flex flex-col ${
//             mobileOpen ? "translate-x-0" : "-translate-x-full"
//           }`}
//         >
//           <div className="flex items-center justify-between p-4 border-b border-white/20">
//             <VardaanLogo />
//             <button
//               onClick={closeMobileMenu}
//               className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-all duration-200"
//             >
//               <CloseIcon />
//             </button>
//           </div>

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
//                       >
//                         <ChevronDownIcon />
//                       </button>
//                     )}
//                   </div>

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

//           <div className="p-4 border-t border-white/20">
//             <p className="text-white/60 text-xs mb-3 text-center">Follow Us</p>
//             <div className="flex items-center justify-center gap-4">
//               {SOCIAL_LINKS.map((s) => (
//                 <a
//                   key={s.label}
//                   href={s.href}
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
//           from { opacity: 0; transform: translateY(-10px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
        
//         @keyframes slideDown {
//           from { opacity: 0; max-height: 0; }
//           to { opacity: 1; max-height: 500px; }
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

import { useState, useEffect } from "react";

// ─── Icons ──────────────────────────────────────────────────────────────────
const ChevronDownIcon = () => (
  <svg className="w-3.5 h-3.5 ml-1 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const MenuIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const CloseIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);
 const MailIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
  </svg>
);

const PhoneIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
  </svg>
);

const FacebookIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const PinterestIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
  </svg>
);

const GoogleIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg className="w-3.5 h-3.5 ml-1 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const MenuIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const CloseIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

// ─── Logo SVG ────────────────────────────────────────────────────────────────

const VardaanLogo = () => (
  <img
    src="/resources/header_images/logo1.png"
    alt="Vardaan Logo"
    className="h-12 sm:h-14 md:h-16  w-auto object-contain flex-shrink-0"
  />
);

// ─── ISO & Make-in-India badges (Desktop only) ──────────────────────────────

const IsoBadge = () => (
  <img
    src="/resources/header_images/iso.jpg"
    alt="ISO Certified"
    className="h-10 sm:h-12 md:h-14 w-auto object-contain flex-shrink-0"
  />
);

const MakeInIndiaBadge = () => (
  <img
    src="/resources/header_images/makeinIndia.webp"
    alt="Make in India"
    className="h-16 sm:h-18 md:h-20 w-auto object-contain flex-shrink-0"
  />
);
const VardaanLogo = () => (
  <img
    src="/resources/header_images/logo1.png"
    alt="Vardaan Logo"
    className="h-12 sm:h-14 md:h-16 w-auto object-contain flex-shrink-0"
  />
);

const IsoBadge = () => (
  <img
    src="/resources/header_images/iso.jpg"
    alt="ISO Certified"
    className="h-10 sm:h-12 md:h-14 w-auto object-contain flex-shrink-0"
  />
);

const MakeInIndiaBadge = () => (
  <img
    src="/resources/header_images/makeinIndia.webp"
    alt="Make in India"
    className="h-16 sm:h-18 md:h-20 w-auto object-contain flex-shrink-0"
  />
);

// ─── Nav items ───────────────────────────────────────────────────────────────
interface DropdownItem {
  label: string;
  href: string;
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
      { label: "Public Address (PA)", href: "/products/public-address" },
      { label: "Passenger Information System (PIS)", href: "/products/passenger-information-system" },
      { label: "CCTV", href: "/products/cctv" },
      { label: "Information On Board (IOB)", href: "/products/iob" },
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

// ─── Main Component ──────────────────────────────────────────────────────────
export default function VardaanHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileOpen]);

  // Desktop Dropdown Handlers
  const handleMouseEnter = (label: string) => {
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    setOpenDropdown(null);
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileDropdown(null);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100"
            : "bg-white shadow-sm border-b border-gray-100"
        }`}
      >
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 md:h-18">
            {/* Logo */}
            <a href="/" className="flex flex-col items-center group shrink-0">
              <VardaanLogo />
              <span className="text-sm font-semibold text-gray-800 group-hover:text-[#00b0b9] transition-colors text-center">
                Vardaan Electronics Industries
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-10">
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="relative group"
                  onMouseEnter={() => item.dropdown && handleMouseEnter(item.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <a
                    href={item.href}
                    className="text-sm font-medium text-gray-700 hover:text-[#00b0b9] transition-colors relative py-2 flex items-center"
                  >
                    {item.label}
                    {item.dropdown && <ChevronDownIcon />}
                    <span className="absolute -bottom-0 left-0 w-0 h-0.5 bg-[#00b0b9] transition-all duration-300 group-hover:w-full"></span>
                  </a>

                  {/* Desktop Dropdown */}
                  {item.dropdown && openDropdown === item.label && (
                    <div className="absolute left-0 mt-3 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                      {item.dropdown.map((sub) => (
                        <a
                          key={sub.label}
                          href={sub.href}
                          className="block px-6 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#00b0b9] transition-colors"
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Badges - Desktop Only */}
            <div className="hidden md:flex items-center gap-3">
              <IsoBadge />
              <MakeInIndiaBadge />
            </div>

            {/* Mobile Hamburger Menu Button */}
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden p-2 text-gray-700 hover:text-[#00b0b9] transition-colors"
              aria-label="Open menu"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {/* ── MOBILE SIDEBAR MENU ─────────────────────────────────── */}
      <>
        {/* Overlay */}
        <div
          className={`fixed inset-0 bg-black/60 z-[60] transition-all duration-300 md:hidden ${
            mobileOpen ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
          onClick={closeMobileMenu}
        />

        {/* Sidebar */}
        <div
          className={`fixed top-0 left-0 bottom-0 w-[300px] bg-[#1a3a6b] z-[70] shadow-2xl transform transition-transform duration-300 ease-out md:hidden flex flex-col ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-5 border-b border-white/20">
            <VardaanLogo />
            <button
              onClick={closeMobileMenu}
              className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-all duration-200"
            >
              <CloseIcon />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 overflow-y-auto py-4">
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.label} className="border-b border-white/10">
                  <div className="flex items-center justify-between">
                    <a
                      href={item.href}
                      className="flex-1 px-6 py-4 text-base font-medium text-white/90 hover:text-white hover:bg-white/10 transition-colors"
                      onClick={() => !item.dropdown && closeMobileMenu()}
                    >
                      {item.label}
                    </a>
                    {item.dropdown && (
                      <button
                        className="px-6 py-4 text-white/80 hover:text-white transition-colors"
                        onClick={() =>
                          setMobileDropdown((prev) =>
                            prev === item.label ? null : item.label
                          )
                        }
                      >
                        <ChevronDownIcon />
                      </button>
                    )}
                  </div>

                  {/* Mobile Dropdown */}
                  {item.dropdown && mobileDropdown === item.label && (
                    <div className="bg-[#0f2a4e] animate-slideDown">
                      {item.dropdown.map((sub) => (
                        <a
                          key={sub.label}
                          href={sub.href}
                          className="block px-10 py-3.5 text-sm text-white/75 hover:text-white hover:bg-white/10 border-t border-white/10 transition-colors"
                          onClick={closeMobileMenu}
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="p-5 border-t border-white/20">
            <p className="text-white/60 text-xs mb-4 text-center">Follow Us</p>
            <div className="flex items-center justify-center gap-5">
              {SOCIAL_LINKS.map((s:any, index) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="text-white/70 hover:text-[#00b0b9] transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes slideDown {
          from { opacity: 0; max-height: 0; }
          to { opacity: 1; max-height: 500px; }
        }
        
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </>
  );
}