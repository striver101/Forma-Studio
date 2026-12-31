import { Quote } from "lucide-react";
import type { Testimonial } from "@/data/content";

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col border border-sand bg-cream p-6 sm:p-8">
      <Quote className="h-6 w-6 text-stone" strokeWidth={1.5} aria-hidden="true" />
      <blockquote className="mt-5 flex-1 text-[0.98rem] leading-[1.9] text-charcoal">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-6 border-t border-sand/80 pt-4">
        <p className="text-sm font-semibold text-charcoal">{testimonial.name}</p>
        <p className="mt-1 text-xs leading-relaxed text-stone">
          {testimonial.projectType} · {testimonial.location}
        </p>
        <p className="mt-2 text-[0.7rem] tracking-wide text-stone/80">কাল্পনিক নমুনা মতামত</p>
      </figcaption>
    </figure>
  );
}
