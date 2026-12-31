import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { siteInfo } from "@/data/content";

const whatsappHref = `https://wa.me/${siteInfo.whatsappNumber}?text=${encodeURIComponent(
  "আসসালামু আলাইকুম, ফর্মা স্টুডিও। আমি একটি প্রজেক্ট নিয়ে পরামর্শ চাই।"
)}`;

export default function FloatingContact() {
  return (
    <>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="হোয়াটসঅ্যাপে কথা বলুন"
        className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-4 z-40 inline-flex h-13 w-13 items-center justify-center border border-sand/60 bg-charcoal text-warm transition-colors duration-200 hover:bg-[#3c3a34] md:bottom-6 md:right-6"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
      </a>

      <nav
        aria-label="দ্রুত যোগাযোগ"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-sand bg-warm/95 backdrop-blur-sm md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <a
          href={siteInfo.phoneHref}
          className="inline-flex min-h-[60px] items-center justify-center gap-2 border-r border-sand text-xs font-semibold text-charcoal transition-colors hover:bg-cream"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          ফোন করুন
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[60px] items-center justify-center gap-2 border-r border-sand text-xs font-semibold text-charcoal transition-colors hover:bg-cream"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          হোয়াটসঅ্যাপ
        </a>
        <a
          href="#contact"
          className="inline-flex min-h-[60px] items-center justify-center gap-2 text-xs font-semibold text-charcoal transition-colors hover:bg-cream"
        >
          পরামর্শ নিন
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </nav>
    </>
  );
}
