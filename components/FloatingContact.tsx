import { ArrowUpRight, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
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
        className="fixed bottom-6 right-6 z-40 hidden h-13 w-13 items-center justify-center border border-sand/60 bg-charcoal text-warm transition-colors duration-200 hover:bg-[#3c3a34] md:inline-flex"
      >
        <WhatsAppIcon className="h-6 w-6" />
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
          <WhatsAppIcon className="h-6 w-6" />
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
