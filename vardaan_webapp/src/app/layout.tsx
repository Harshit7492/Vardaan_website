import type { Metadata } from "next";
import { Inter, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import Header from "../components/shared/Header";
import Footer from "../components/shared/Footer";

// ── Font Configuration ─────────────────────────────────────────────────────
const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vardaan Electronics Industries Pvt. Ltd. - Railway Electronics Systems",
  description: "ISO 9001 certified manufacturer of IPIS, PA, PIS, Infotainment and CCTV solutions for Rolling Stock.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${ibmPlexSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Header />
        {/* Add padding-top to account for fixed header height */}
        <main className="flex-grow flex flex-col w-full pt-[80px] md:pt-[72px]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}