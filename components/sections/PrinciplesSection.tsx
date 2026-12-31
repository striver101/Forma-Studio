import { principles } from "@/data/content";
import Reveal from "@/components/Reveal";

const formatNumber = new Intl.NumberFormat("bn-BD", { minimumIntegerDigits: 2 });

export default function PrinciplesSection() {
  return (
    <section className="border-y border-sand bg-cream/60" aria-label="আমাদের নকশার ভিত্তি">
      <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid gap-8 md:grid-cols-3 md:gap-0">
          {principles.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 90}
              className={
                index > 0
                  ? "md:border-l md:border-sand md:pl-8 lg:pl-12"
                  : "md:pr-8 lg:pr-12"
              }
            >
              <p className="eyebrow">{formatNumber.format(index + 1)}</p>
              <h2 className="mt-3 text-xl text-charcoal">{item.title}</h2>
              <p className="mt-3 text-sm leading-[1.85] text-stone">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
