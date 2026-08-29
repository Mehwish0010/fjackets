"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const HIDE_LAYOUT_ROUTES = ["/dashboard", "/studio", "/login"];

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideLayout = HIDE_LAYOUT_ROUTES.some((route) => pathname.startsWith(route));

  if (hideLayout) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/923091287697"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
        className="fixed bottom-5 right-5 z-[9999] bg-[#25D366] hover:bg-[#1ebe57] text-white rounded-full w-16 h-16 md:w-18 md:h-18 flex items-center justify-center shadow-2xl transition-all duration-200 hover:scale-110 ring-4 ring-green-200 ring-opacity-50"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          fill="currentColor"
          className="w-9 h-9 md:w-10 md:h-10"
        >
          <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.118-1.962A15.9 15.9 0 0 0 16.004 32C24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.31 22.594c-.39 1.1-1.932 2.014-3.164 2.28-.844.18-1.946.324-5.66-1.216-4.748-1.97-7.804-6.78-8.04-7.094-.226-.314-1.9-2.53-1.9-4.826s1.2-3.426 1.628-3.894c.39-.426 1.036-.638 1.654-.638.2 0 .38.01.54.018.468.02.702.048 1.012.784.386.918 1.326 3.232 1.44 3.466.116.234.232.548.076.862-.146.322-.274.522-.508.8-.234.278-.456.49-.69.79-.214.262-.454.542-.194.99.26.448 1.156 1.904 2.482 3.084 1.706 1.518 3.144 1.99 3.592 2.21.35.172.768.134 1.038-.156.342-.37.764-.98 1.194-1.582.306-.43.692-.484 1.08-.328.394.148 2.496 1.176 2.924 1.39.428.216.712.324.818.502.104.178.104 1.032-.286 2.132z" />
        </svg>
      </a>
    </>
  );
}
