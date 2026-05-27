"use client";

import { useState } from "react";

// ─── Icons ──────────────────────────────────────────────────────────────────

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
  <svg className="w-3.5 h-3.5 ml-1" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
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
  <div className="flex items-center gap-2.5">
    {/* Stylised "VRDAM" wordmark */}
    <div className="flex flex-col items-center leading-none">
      <span
        className="font-black tracking-widest"
        style={{
          fontSize: "1.9rem",
          color: "#00b0b9",
          fontFamily: "'Georgia', serif",
          letterSpacing: "0.08em",
          lineHeight: 1,
        }}
      >
        VRDAM
      </span>
      <span
        className="font-semibold tracking-[0.25em] uppercase"
        style={{
          fontSize: "0.55rem",
          color: "#1a3a6b",
          letterSpacing: "0.28em",
        }}
      >
        VARDAAN INDUSTRIES
      </span>
    </div>
  </div>
);

// ─── ISO & Make-in-India badges ──────────────────────────────────────────────

// const IsoBadge = () => (
//   <div
//     className="flex items-center justify-center rounded-full border-2 w-14 h-14 flex-shrink-0"
//     style={{ borderColor: "#00b0b9" }}
//   >
//     <div className="text-center leading-none">
//       <div className="text-[9px] font-bold" style={{ color: "#1a3a6b" }}>
//         CERTIFIED
//       </div>
//       <div
//         className="font-black text-lg leading-none"
//         style={{ color: "#00b0b9" }}
//       >
//         ISO
//       </div>
//       <div className="text-[8px] font-semibold" style={{ color: "#1a3a6b" }}>
//         9001:2015
//       </div>
//     </div>
//   </div>
// );

// const MakeInIndiaBadge = () => (
//   <div className="flex items-center gap-1 flex-shrink-0">
//     {/* Lion silhouette placeholder */}
//     <div
//       className="w-12 h-12 flex items-center justify-center text-3xl select-none"
//       title="Make in India"
//     >
//       🦁
//     </div>
//     <div className="leading-none">
//       <div className="text-[9px] font-bold uppercase" style={{ color: "#f47920" }}>
//         Make in
//       </div>
//       <div className="text-[9px] font-bold uppercase" style={{ color: "#f47920" }}>
//         India
//       </div>
//     </div>
//   </div>
// );

// ─── Nav items ───────────────────────────────────────────────────────────────

interface NavItem {
  label: string;
  href: string;
  dropdown?: string[];
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Product Range",
    href: "/products",
    dropdown: [
      "Railway Components",
      "Electronic Assemblies",
      "Cable Harness",
      "Control Panels",
      "PCB Assemblies",
    ],
  },
  { label: "Customers", href: "/customers" },
  { label: "Career Us", href: "/career" },
  { label: "Contact Us", href: "/contact" },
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

  const toggleDropdown = (label: string) => {
    setOpenDropdown((prev) => (prev === label ? null : label));
  };

  return (
    <header className="w-full font-sans">
      {/* ── TOP BAR ─────────────────────────────────────────────────────── */}
      <div
        className="w-full"
        style={{ backgroundColor: "#00b0b9" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-9 sm:h-10">
            {/* Contact info */}
            <div className="flex items-center gap-4 sm:gap-6 text-white text-xs sm:text-sm">
              <a
                href="mailto:info@vardaanindustries.in"
                className="flex items-center gap-1.5 hover:text-white/80 transition-colors"
              >
                <MailIcon />
                <span className="hidden xs:inline sm:inline">
                  info@vardaanindustries.in
                </span>
                <span className="xs:hidden sm:hidden">Email Us</span>
              </a>
              <a
                href="tel:+919971598932"
                className="flex items-center gap-1.5 hover:text-white/80 transition-colors"
              >
                <PhoneIcon />
                <span>+91-9971598932</span>
              </a>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-1 sm:gap-2">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="text-white hover:text-white/70 transition-colors p-1 rounded"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── MAIN HEADER ─────────────────────────────────────────────────── */}
      <div className="w-full bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-3 sm:py-4">
            {/* Logo + Company name */}
            <a href="/" className="flex items-center gap-3 sm:gap-4 group">
              <VardaanLogo />
              <div className="hidden sm:block h-10 w-px bg-gray-200" />
              <div className="hidden sm:flex flex-col justify-center">
                <h1
                  className="font-bold leading-tight text-base sm:text-lg md:text-xl lg:text-2xl"
                  style={{ color: "#1a3a6b" }}
                >
                  Vardaan Electronics Industries Pvt. Ltd
                </h1>
              </div>
            </a>

            {/* Mobile: Company name centred below logo */}
            <div className="sm:hidden flex-1 ml-3">
              <h1
                className="font-bold text-sm leading-tight"
                style={{ color: "#1a3a6b" }}
              >
                Vardaan Electronics Industries Pvt. Ltd
              </h1>
            </div>

            {/* Badges + Mobile menu toggle */}
            <div className="flex items-center gap-2 sm:gap-4">
              {/* <div className="hidden md:flex items-center gap-3">
                <IsoBadge />
                <MakeInIndiaBadge />
              </div> */}

              {/* Mobile hamburger */}
              <button
                className="md:hidden p-2 rounded text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── NAVIGATION BAR ──────────────────────────────────────────────── */}
      <nav
        className="w-full hidden md:block"
        style={{ backgroundColor: "#1a3a6b" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="flex items-center gap-0">
            {NAV_ITEMS.map((item) => (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => item.dropdown && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <a
                  href={item.href}
                  className="flex items-center px-5 py-4 text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 transition-colors"
                  onClick={(e) => {
                    if (item.dropdown) {
                      e.preventDefault();
                      toggleDropdown(item.label);
                    }
                  }}
                >
                  {item.label}
                  {item.dropdown && <ChevronDownIcon />}
                </a>

                {/* Desktop Dropdown */}
                {item.dropdown && openDropdown === item.label && (
                  <div
                    className="absolute top-full left-0 z-50 min-w-[200px] bg-white shadow-lg border-t-2 rounded-b-sm overflow-hidden"
                    style={{ borderColor: "#00b0b9" }}
                  >
                    {item.dropdown.map((sub) => (
                      <a
                        key={sub}
                        href="#"
                        className="block px-5 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#00b0b9] border-b border-gray-100 last:border-0 transition-colors"
                      >
                        {sub}
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* ── MOBILE MENU ─────────────────────────────────────────────────── */}
      {mobileOpen && (
        <div
          className="md:hidden w-full border-t"
          style={{ backgroundColor: "#1a3a6b" }}
        >
          {/* Badges row in mobile */}
          <div className="flex items-center justify-center gap-4 px-4 py-3 border-b border-white/10">
            <IsoBadge />
            <MakeInIndiaBadge />
          </div>

          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className="border-b border-white/10">
                <div className="flex items-center justify-between">
                  <a
                    href={item.href}
                    className="flex-1 px-5 py-3.5 text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 transition-colors"
                    onClick={() => !item.dropdown && setMobileOpen(false)}
                  >
                    {item.label}
                  </a>
                  {item.dropdown && (
                    <button
                      className="px-4 py-3.5 text-white/80 hover:text-white transition-colors"
                      onClick={() =>
                        setMobileDropdown((prev) =>
                          prev === item.label ? null : item.label
                        )
                      }
                      aria-label={`Toggle ${item.label} submenu`}
                    >
                      <ChevronDownIcon />
                    </button>
                  )}
                </div>

                {/* Mobile sub-menu */}
                {item.dropdown && mobileDropdown === item.label && (
                  <div className="bg-[#142d54]">
                    {item.dropdown.map((sub) => (
                      <a
                        key={sub}
                        href="#"
                        className="block px-8 py-2.5 text-xs text-white/75 hover:text-white hover:bg-white/10 border-t border-white/10 transition-colors"
                        onClick={() => setMobileOpen(false)}
                      >
                        {sub}
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}