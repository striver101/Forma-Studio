import Image from "next/image";
import { about, siteInfo, team } from "@/data/content";
import Reveal from "@/components/Reveal";
import SampleNotice from "@/components/SampleNotice";
import SectionHeading from "@/components/SectionHeading";

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 bg-warm py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <SectionHeading eyebrow={about.eyebrow} title={about.title} />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden bg-sand/30">
              <Image
                src={about.image}
                alt={about.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-sand pt-6">
              {about.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif-bn text-lg font-semibold text-charcoal sm:text-xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-stone">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={100}>
            <div className="space-y-5 text-[1rem] leading-[1.9] text-charcoal/85">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-9 border-t border-sand pt-7">
              <h3 className="text-lg text-charcoal">যে এলাকায় কাজ করি</h3>
              <p className="mt-3 text-sm leading-[1.9] text-stone">
                <span className="font-semibold text-charcoal">ঢাকা:</span>{" "}
                {siteInfo.dhakaAreas}
              </p>
              <p className="mt-2 text-sm leading-[1.9] text-stone">
                <span className="font-semibold text-charcoal">
                  অন্যান্য শহর:
                </span>{" "}
                {siteInfo.otherCities}
              </p>
            </div>

            <SampleNotice
              text="ফর্মা স্টুডিও, এর দল ও নিচে প্রদর্শিত সকল প্রজেক্ট কাল্পনিক নমুনা; কোনো বাস্তব প্রতিষ্ঠান বা ক্লায়েন্টের প্রজেক্ট নয়।"
              className="mt-8"
            />
          </Reveal>
        </div>

        {/* <div className="mt-16">
          <h3 className="text-xl text-charcoal">আমাদের নমুনা দল</h3>
          <p className="mt-2 text-sm text-stone">কাল্পনিক চরিত্র · শুধুমাত্র উপস্থাপনার জন্য</p>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {team.map((member, index) => (
              <Reveal key={member.name} delay={index * 80}>
                <div className="h-full border border-sand bg-cream p-6">
                  <div className="flex h-11 w-11 items-center justify-center border border-sand font-serif-bn text-base text-stone">
                    {member.name.charAt(0)}
                  </div>
                  <p className="mt-5 text-lg font-semibold text-charcoal">{member.name}</p>
                  <p className="mt-1 text-sm text-stone">{member.role}</p>
                  <p className="mt-4 border-t border-sand/80 pt-3 text-xs text-stone/90">
                    {member.note}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
}
