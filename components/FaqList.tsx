import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/content";

const formatNumber = new Intl.NumberFormat("bn-BD", { minimumIntegerDigits: 2 });

interface FaqListProps {
  items: FaqItem[];
}

export default function FaqList({ items }: FaqListProps) {
  if (items.length === 0) return null;

  return (
    <div className="mt-8 border-t border-sand">
      {items.map((item, index) => (
        <details key={item.question} className="group border-b border-sand">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-4 text-left transition-colors duration-200 hover:bg-cream/70 focus-visible:bg-cream/70 [&::-webkit-details-marker]:hidden sm:gap-8 sm:py-5">
            <span className="flex items-start gap-4 sm:gap-6">
              <span className="eyebrow pt-1">{formatNumber.format(index + 1)}</span>
              <h3 className="font-bn text-base font-semibold leading-[1.6] text-charcoal sm:text-lg">
                {item.question}
              </h3>
            </span>
            <ChevronDown
              className="h-4 w-4 shrink-0 text-stone transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="pb-5 pl-10 pr-6 text-[0.95rem] leading-[1.85] text-stone sm:pb-6 sm:pl-16 sm:pr-12">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
