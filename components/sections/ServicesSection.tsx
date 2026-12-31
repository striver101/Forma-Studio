import { faqs, processSteps, services } from "@/data/content";
import FaqList from "@/components/FaqList";
import Reveal from "@/components/Reveal";
import SampleNotice from "@/components/SampleNotice";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";

export default function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-20 border-t border-sand bg-cream/60 py-14 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="সেবাসমূহ"
          title="বাসা থেকে বাণিজ্যিক স্পেস—প্রতিটি নকশার জন্য আলাদা যত্ন"
          description="আপনার স্পেসের উদ্দেশ্য ও আয়তন বুঝে আমরা নকশার ধাপ নির্ধারণ করি। নিচের প্রতিটি সেবায় কী কী অন্তর্ভুক্ত, সেটা সহজভাবে তুলে ধরা হয়েছে।"
        />

        <nav
          className="mt-7 flex flex-wrap gap-x-6 gap-y-2 border-b border-sand pb-3 text-xs font-semibold text-stone lg:hidden"
          aria-label="সেবা বিভাগে দ্রুত যান"
        >
          <a href="#steps" className="transition-colors hover:text-charcoal">
            কাজের ধাপ
          </a>
          <a href="#faq" className="transition-colors hover:text-charcoal">
            সাধারণ প্রশ্ন
          </a>
        </nav>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={(index % 3) * 80}>
              <ServiceCard service={service} contactHref="#contact" />
            </Reveal>
          ))}
        </div>

        <SampleNotice
          text="এই সেবার বিবরণ নমুনা উপস্থাপনার জন্য। প্রতিটি প্রজেক্টের কাজের পরিসর ও ধাপ স্পেস দেখে আলাদাভাবে নির্ধারণ করা হয়।"
          className="mt-8"
        />

        <div id="steps" className="mt-14 scroll-mt-24 lg:mt-20">
          <SectionHeading
            eyebrow="কাজের ধাপ"
            title="কীভাবে এগোই"
            description="প্রথম আলাপ থেকে বাস্তবায়নের শেষ দিন পর্যন্ত প্রতিটি ধাপ পরিষ্কার রাখি।"
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.step} delay={index * 80}>
                <div className="h-full border-t-2 border-charcoal pt-6">
                  <p className="font-serif-bn text-2xl text-stone">{step.step}</p>
                  <h3 className="mt-3 text-lg text-charcoal">{step.title}</h3>
                  <p className="mt-3 text-sm leading-[1.85] text-stone">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div id="faq" className="mt-14 scroll-mt-24 lg:mt-20">
          <SectionHeading
            eyebrow="সাধারণ প্রশ্ন"
            title="শুরু করার আগে কয়েকটি কথা"
            description="নিচের উত্তরগুলো কাল্পনিক নমুনা স্টুডিওর ধারণা অনুযায়ী লেখা। প্রশ্ন থাকলে সরাসরি যোগাযোগ করতে পারেন।"
          />
          <FaqList items={faqs} />
        </div>
      </div>
    </section>
  );
}
