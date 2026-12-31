"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { navItems, siteInfo } from "@/data/content";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => el !== null);

    if (sections.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || menuOpen
          ? "border-sand bg-warm/95 backdrop-blur-sm"
          : "border-sand/70 bg-warm"
      }`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-10">
        <a href="#home" className="group flex flex-col leading-none" aria-label="FORMA STUDIO — হোম">
          <span
            translate="no"
            className="font-wordmark text-lg font-semibold text-charcoal sm:text-xl"
          >
            FORMA STUDIO
          </span>
          <span className="mt-1 text-[0.68rem] text-stone">স্থাপত্য ও ইন্টেরিয়র ডিজাইন</span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="প্রধান নেভিগেশন">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={activeSection === item.href ? "page" : undefined}
              className={`border-b-2 pb-0.5 text-[0.9rem] transition-colors ${
                activeSection === item.href
                  ? "border-charcoal font-semibold text-charcoal"
                  : "border-transparent text-stone hover:text-charcoal"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden min-h-[44px] items-center gap-2 bg-charcoal px-5 py-2.5 text-[0.9rem] font-semibold text-warm transition-colors hover:bg-[#3c3a34] lg:inline-flex"
        >
          প্রজেক্ট নিয়ে কথা বলুন
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
          className="inline-flex h-11 w-11 items-center justify-center border border-sand text-charcoal lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="মোবাইল নেভিগেশন"
          className="border-t border-sand bg-warm lg:hidden"
        >
          <div className="mx-auto flex max-w-[1200px] flex-col px-5 py-5 sm:px-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`border-b border-sand/70 py-3.5 text-base ${
                  activeSection === item.href ? "font-semibold text-charcoal" : "text-charcoal/80"
                }`}
              >
                {item.label}
              </a>
            ))}

            <div className="mt-6 flex flex-col gap-3">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-charcoal px-5 py-3 text-sm font-semibold text-warm"
              >
                প্রজেক্ট নিয়ে কথা বলুন
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={siteInfo.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-sand px-3 py-2 text-sm text-charcoal"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  ফোন করুন
                </a>
                <a
                  href={`https://wa.me/${siteInfo.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-sand px-3 py-2 text-sm text-charcoal"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  হোয়াটসঅ্যাপ
                </a>
              </div>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
