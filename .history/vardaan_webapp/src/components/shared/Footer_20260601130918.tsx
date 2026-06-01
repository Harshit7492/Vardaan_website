"use client";

// ─── Social Icons ─────────────────────────────────────────────────────────────

const FacebookIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const SkypeIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12.072 1.761a10.072 10.072 0 100 20.144 10.072 10.072 0 000-20.144zm5.018 14.196c-.622.924-1.536 1.625-2.693 2.032-1.02.358-2.21.46-3.32.282a6.063 6.063 0 01-2.36-.88 4.007 4.007 0 01-.952-.916 1.525 1.525 0 01-.282-.878c0-.413.152-.763.453-1.043.3-.28.681-.421 1.135-.421.373 0 .695.101.959.3.257.196.476.49.652.875.194.42.406.768.63 1.035.22.263.529.483.92.654.392.171.908.258 1.534.258.872 0 1.584-.195 2.116-.58.527-.382.784-.836.784-1.38 0-.437-.128-.787-.386-1.065-.264-.282-.619-.498-1.058-.643-.445-.147-1.074-.3-1.87-.456a16.57 16.57 0 01-2.6-.713 4.3 4.3 0 01-1.727-1.18c-.45-.527-.677-1.215-.677-2.048 0-.795.224-1.49.668-2.066.44-.573 1.071-1.013 1.879-1.308.8-.292 1.737-.44 2.788-.44.85 0 1.59.104 2.206.308.62.207 1.137.49 1.54.843.403.352.7.724.882 1.106.184.384.277.76.277 1.12 0 .404-.149.759-.444 1.053-.295.293-.672.441-1.12.441-.405 0-.722-.097-.943-.288-.212-.183-.42-.468-.623-.847a3.473 3.473 0 00-.794-1.076c-.297-.266-.796-.4-1.484-.4-.756 0-1.375.168-1.838.5-.456.327-.68.7-.68 1.13 0 .275.079.505.241.695.165.193.39.36.673.497.288.14.575.247.854.323.283.076.76.192 1.42.344.83.185 1.587.387 2.255.6.671.215 1.242.487 1.702.81.464.327.824.736 1.074 1.22.251.483.378 1.074.378 1.758 0 .867-.22 1.635-.65 2.28z"/>
  </svg>
);

const GoogleIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
  </svg>
);

const MapPinIcon = () => (
  <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const PhoneIcon = () => (
  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const MailIcon = () => (
  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const GlobeIcon = () => (
  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" />
  </svg>
);

// ─── Data ─────────────────────────────────────────────────────────────────────

const SOCIAL_LINKS = [
  { icon: <FacebookIcon />, label: "Facebook",  href: "#" },
  { icon: <TwitterIcon />,  label: "Twitter",   href: "#" },
  { icon: <LinkedInIcon />, label: "LinkedIn",  href: "#" },
  { icon: <SkypeIcon />,    label: "Skype",     href: "#" },
  { icon: <GoogleIcon />,   label: "Google",    href: "#" },
];

// ─── Section Heading ─────────────────────────────────────────────────────────

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <div className="mb-4">
    <h3
      className="text-sm font-bold tracking-widest uppercase pb-2 border-b"
      style={{ color: "#00b0b9", borderColor: "#d1d5db" }}
    >
      {children}
    </h3>
  </div>
);

// ─── Contact Row ─────────────────────────────────────────────────────────────

const ContactRow = ({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) => (
  <div className="flex items-start gap-3 mb-4">
    <span className="mt-0.5" style={{ color: "#00b0b9" }}>
      {icon}
    </span>
    <p className="text-sm leading-relaxed text-gray-700">
      <span className="font-bold text-gray-900">{label}:&nbsp;</span>
      {children}
    </p>
  </div>
);

// ─── Main Footer ─────────────────────────────────────────────────────────────

export default function VardaanFooter() {
  return (
   <footer className="w-full font-sans">
  {/* Main Footer */}
  <div className="bg-white border-t border-gray-200">
    <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-10 md:py-14">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">

        {/* About */}
        <div>
          <SectionHeading>About Us</SectionHeading>

          <p className="text-sm md:text-base leading-7 text-gray-600 mb-8">
            Vardaan Electronics Industries Pvt. Ltd. is an ISO 9001 certified
            company established in 2021 for manufacturing IPIS, PA, PIS,
            Infotainment Systems and CCTV Systems for rolling stock
            applications.
          </p>

          <SectionHeading>Follow Us</SectionHeading>

          <div className="flex flex-wrap gap-3">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-105"
                style={{ backgroundColor: "#1a3a6b" }}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <SectionHeading>Contact Us</SectionHeading>

          <ContactRow icon={<MapPinIcon />} label="Address">
            Vardaan Electronics Industries Pvt Ltd
            <br />
            A-184, A Block, Sector 63,
            <br />
            Noida, Uttar Pradesh - 201301, India
          </ContactRow>

          <ContactRow icon={<PhoneIcon />} label="Phone">
            <a href="tel:+919971598932" className="hover:text-[#1a3a6b]">
              +91 99715 98932
            </a>
          </ContactRow>

          <ContactRow icon={<MailIcon />} label="Email">
            <a
              href="mailto:info@vardaanindustries.in"
              className="hover:text-[#1a3a6b]"
            >
              info@vardaanindustries.in
            </a>
          </ContactRow>

          <ContactRow icon={<GlobeIcon />} label="Website">
            <a
              href="https://www.vardaanindustries.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1a3a6b]"
            >
              www.vardaanindustries.com
            </a>
          </ContactRow>
        </div>
      </div>
    </div>
  </div>

  {/* Footer Navigation */}
  <div className="border-t border-gray-200 bg-gray-50">
    <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 py-5">
      <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-3 text-sm">

        <a
          href="/privacy-policy"
          className="text-gray-600 hover:text-[#1a3a6b] transition-colors"
        >
          Privacy Policy
        </a>

        <a
          href="/terms-and-conditions"
          className="text-gray-600 hover:text-[#1a3a6b] transition-colors"
        >
          Terms & Conditions
        </a>

        <a
          href="/cookie-policy"
          className="text-gray-600 hover:text-[#1a3a6b] transition-colors"
        >
          Cookie Policy
        </a>

        <a
          href="/sitemap"
          className="text-gray-600 hover:text-[#1a3a6b] transition-colors"
        >
          Sitemap
        </a>

        <a
          href="/disclaimer"
          className="text-gray-600 hover:text-[#1a3a6b] transition-colors"
        >
          Disclaimer
        </a>
      </div>
    </div>
  </div>

  {/* Copyright */}
  <div
    className="w-full py-4 px-4 text-center"
    style={{ backgroundColor: "#1a3a6b" }}
  >
    <p className="text-xs sm:text-sm text-white/90 leading-6">
      © {new Date().getFullYear()}
      <span className="font-semibold text-white">
        {" "}
        Vardaan Electronics Industries Pvt. Ltd.
      </span>
      . All Rights Reserved.
    </p>
  </div>
</footer>
  );
}