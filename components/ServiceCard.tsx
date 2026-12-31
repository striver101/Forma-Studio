import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Check,
  Coffee,
  Compass,
  Home,
  Landmark,
  type LucideIcon,
} from "lucide-react";
import type { Service } from "@/data/content";

const iconMap: Record<Service["icon"], LucideIcon> = {
  home: Home,
  building: Building2,
  briefcase: Briefcase,
  coffee: Coffee,
  landmark: Landmark,
  compass: Compass,
};

interface ServiceCardProps {
  service: Service;
  contactHref?: string;
}

export default function ServiceCard({
  service,
  contactHref = "#contact",
}: ServiceCardProps) {
  const Icon = iconMap[service.icon];

  return (
    <article className="group flex h-full flex-col border border-sand bg-cream p-5 transition-colors duration-200 hover:border-charcoal/50 focus-within:border-charcoal/60 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <span className="eyebrow pt-2">{service.number}</span>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-sand text-charcoal transition-colors duration-200 group-hover:border-charcoal/50">
          <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
        </span>
      </div>

      <h3 className="mt-6 min-h-[3.5rem] text-xl leading-[1.4] text-charcoal">
        {service.title}
      </h3>
      <p className="mt-3 text-[0.95rem] leading-[1.85] text-stone">
        {service.description}
      </p>

      <div className="mt-6 border-t border-sand/80 pt-5">
        <h4 className="font-bn text-xs font-semibold text-charcoal">
          এই সেবায় অন্তর্ভুক্ত
        </h4>
        <ul className="mt-3 space-y-2.5 text-sm leading-[1.75] text-charcoal/85">
          {service.points.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <Check className="mt-1 h-4 w-4 shrink-0 text-stone" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto border-t border-sand/80 pt-5">
        <a
          href={contactHref}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-charcoal underline-offset-4 transition-colors duration-200 hover:underline hover:decoration-sand focus-visible:underline focus-visible:decoration-charcoal"
        >
          এই সেবা নিয়ে কথা বলুন
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  );
}
