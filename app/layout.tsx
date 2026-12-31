import type { Metadata, Viewport } from "next";
import { Hind_Siliguri, Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-noto-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FORMA STUDIO | স্থাপত্য ও ইন্টেরিয়র ডিজাইন স্টুডিও, ঢাকা",
  description:
    "ঢাকা ও বাংলাদেশের জন্য আবাসিক, অফিস, ক্যাফে ও বাণিজ্যিক স্পেসের স্থাপত্য ও ইন্টেরিয়র ডিজাইনের নমুনা পোর্টফোলিও। সব প্রজেক্ট ও তথ্য কাল্পনিক নমুনা।",
};

export const viewport: Viewport = {
  themeColor: "#F5F2EC",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bn" className={`${hindSiliguri.variable} ${notoSerifBengali.variable}`}>
      <body className="font-bn">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-charcoal focus:px-4 focus:py-2 focus:text-sm focus:text-warm"
        >
          মূল বিষয়বস্তুতে যান
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
