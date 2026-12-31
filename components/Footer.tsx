import { MessageCircle, Phone } from "lucide-react";
import { navItems, siteInfo } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-warm">
      <div className="mx-auto max-w-[1200px] px-5 pb-28 pt-14 sm:px-8 md:pb-14 lg:px-10 lg:pb-20 lg:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p translate="no" className="font-wordmark text-xl font-semibold">
              FORMA STUDIO
            </p>
            <p className="mt-2 text-sm text-sand">{siteInfo.tagline}</p>
            <p className="mt-6 max-w-sm text-sm leading-[1.85] text-warm/75">
              ফর্মা স্টুডিও একটি কাল্পনিক স্থাপত্য ও ইন্টেরিয়র ডিজাইন স্টুডিও, যা ঢাকা ও
              বাংলাদেশের বিভিন্ন শহরের বাসা, অফিস, ক্যাফে ও বাণিজ্যিক স্পেসের নকশার নমুনা
              উপস্থাপন করে।
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-bn text-sm font-semibold text-sand">দ্রুত লিংক</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-warm/75 transition-colors hover:text-warm">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-bn text-sm font-semibold text-sand">যোগাযোগ (নমুনা)</h3>
            <ul className="mt-5 space-y-3 text-sm text-warm/75">
              <li>{siteInfo.address}</li>
              <li>
                <a
                  href={siteInfo.phoneHref}
                  className="inline-flex items-center gap-2 transition-colors hover:text-warm"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {siteInfo.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${siteInfo.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-warm"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  হোয়াটসঅ্যাপে কথা বলুন
                </a>
              </li>
              <li>{siteInfo.hours}</li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-bn text-sm font-semibold text-sand">কার্যস্থল</h3>
            <p className="mt-5 text-sm leading-[1.85] text-warm/75">
              <span className="block text-warm">ঢাকা:</span>
              {siteInfo.dhakaAreas}
            </p>
            <p className="mt-4 text-sm leading-[1.85] text-warm/75">
              <span className="block text-warm">অন্যান্য শহর:</span>
              {siteInfo.otherCities}
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-warm/15 pt-6">
          <p className="text-xs leading-[1.8] text-sand/80">{siteInfo.sampleDisclaimer}</p>
          <div className="mt-4 flex flex-col gap-2 text-xs text-warm/55 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()}
              {"\u00A0"}
              <span translate="no">FORMA STUDIO</span> · নমুনা ওয়েবসাইট
            </p>
            <p>ঢাকা, বাংলাদেশ</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
