import { testimonials } from "@/data/content";
import Reveal from "@/components/Reveal";
import SampleNotice from "@/components/SampleNotice";
import SectionHeading from "@/components/SectionHeading";
import TestimonialCard from "@/components/TestimonialCard";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="scroll-mt-20 border-t border-sand bg-cream/60 py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="মতামত"
          title="অভিজ্ঞতার কথা, নিজের ভাষায়"
          description="নিচের মন্তব্যগুলো নমুনা উপস্থাপনার জন্য কাল্পনিকভাবে লেখা। কোনো বাস্তব ক্লায়েন্টের মতামত নয়।"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={(index % 2) * 90}>
              <TestimonialCard testimonial={testimonial} />
            </Reveal>
          ))}
        </div>

        <SampleNotice
          text="উপরোক্ত সকল মতামত ও নাম কাল্পনিক নমুনা; কোনো বাস্তব গ্রাহক বা প্রকল্পের সঙ্গে যুক্ত নয়।"
          className="mt-8"
        />
      </div>
    </section>
  );
}
