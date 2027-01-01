import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { hero, siteInfo } from "@/data/content";
import Reveal from "@/components/Reveal";

export default function HeroSection() {
  return (
    <section id="home" className="scroll-mt-20 bg-warm">
      <div className="mx-auto max-w-[1200px] px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:px-10 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1 className="mt-5 text-[2.35rem] leading-[1.3] text-charcoal sm:text-5xl lg:text-[3.35rem]">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-[1.9] text-stone sm:text-[1.0625rem]">
              {hero.lead}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={hero.primaryCta.href}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 bg-charcoal px-6 py-3 text-[0.95rem] font-semibold text-warm transition-colors hover:bg-[#3c3a34]"
              >
                {hero.primaryCta.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex min-h-[50px] items-center justify-center border border-charcoal/40 px-6 py-3 text-[0.95rem] font-semibold text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal/5"
              >
                {hero.secondaryCta.label}
              </a>
            </div>

            <a
              href={`https://wa.me/${siteInfo.whatsappNumber}?text=${encodeURIComponent(
                "আসসালামু আলাইকুম, ফর্মা স্টুডিও। আমি একটি প্রজেক্ট নিয়ে পরামর্শ চাই।"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-charcoal/85 underline decoration-sand underline-offset-4 transition-colors hover:text-charcoal hover:decoration-charcoal"
            >
              <WhatsAppIcon className="h-4 w-4" />
              হোয়াটসঅ্যাপে কথা বলুন
            </a>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-sand pt-5 text-xs text-stone">
              <span>{siteInfo.baseCity}</span>
              <span className="hidden h-3 w-px bg-sand sm:block" aria-hidden="true" />
              <span>নমুনা পোর্টফোলিও · কাল্পনিক প্রজেক্ট</span>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={120}>
            <div className="relative aspect-[4/3] overflow-hidden bg-sand/30 sm:aspect-[5/4] lg:aspect-[4/4.4]">
              <Image
                src={hero.image}
                alt={hero.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-right text-xs text-stone">
              নমুনা চিত্র · আধুনিক আবাসিক ইন্টেরিয়র
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
