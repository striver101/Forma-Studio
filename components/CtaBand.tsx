import { ArrowUpRight } from "lucide-react";
import { contactContent } from "@/data/content";
import Reveal from "@/components/Reveal";

export default function CtaBand() {
  const { eyebrow, title, description, cta } = contactContent.ctaBand;

  return (
    <section className="bg-charcoal text-warm" aria-labelledby="cta-band-title">
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow text-sand">{eyebrow}</p>
            <h2 id="cta-band-title" className="mt-3 text-3xl sm:text-4xl lg:text-[2.6rem]">
              {title}
            </h2>
            <p className="mt-5 text-base leading-[1.85] text-warm/75">{description}</p>
          </div>
          <a
            href={cta.href}
            className="inline-flex min-h-[52px] w-fit items-center justify-center gap-2 bg-warm px-7 py-3.5 text-[0.95rem] font-semibold text-charcoal transition-colors hover:bg-white"
          >
            {cta.label}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
