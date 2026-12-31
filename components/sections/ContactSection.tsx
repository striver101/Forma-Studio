import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { contactContent, siteInfo } from "@/data/content";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import SampleNotice from "@/components/SampleNotice";
import SectionHeading from "@/components/SectionHeading";

export default function ContactSection() {
  const whatsappUrl = `https://wa.me/${siteInfo.whatsappNumber}?text=${encodeURIComponent(
    "আসসালামু আলাইকুম, ফর্মা স্টুডিও। আমি একটি প্রজেক্ট নিয়ে পরামর্শ চাই।"
  )}`;

  return (
    <section id="contact" className="scroll-mt-20 bg-warm py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow={contactContent.eyebrow}
          title={contactContent.title}
          description={contactContent.lead}
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-stone" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-charcoal">ফোন (নমুনা)</p>
                  <a
                    href={siteInfo.phoneHref}
                    className="mt-1 inline-block text-base text-charcoal underline decoration-sand underline-offset-4 hover:decoration-charcoal"
                  >
                    {siteInfo.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MessageCircle
                  className="mt-1 h-5 w-5 shrink-0 text-stone"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-charcoal">হোয়াটসঅ্যাপ</p>
                  <p className="mt-1 text-sm leading-[1.8] text-stone">
                    ছবি, ফ্লোর প্ল্যান বা প্রজেক্টের ধারণা সহজেই পাঠাতে পারেন।
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex min-h-[44px] items-center gap-2 border border-charcoal/40 px-4 py-2 text-sm font-semibold text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal/5"
                  >
                    হোয়াটসঅ্যাপে কথা বলুন
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-stone" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-charcoal">স্টুডিওর ঠিকানা (নমুনা)</p>
                  <p className="mt-1 text-sm leading-[1.8] text-stone">{siteInfo.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-stone" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-charcoal">অফিস সময়</p>
                  <p className="mt-1 text-sm leading-[1.8] text-stone">{siteInfo.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-stone" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-charcoal">ইমেইল (নমুনা)</p>
                  <a
                    href={`mailto:${siteInfo.email}`}
                    className="mt-1 inline-block break-all text-sm text-charcoal underline decoration-sand underline-offset-4 hover:decoration-charcoal"
                  >
                    {siteInfo.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-9 border-t border-sand pt-6">
              <p className="text-sm font-semibold text-charcoal">যে এলাকায় সেবা দিই</p>
              <p className="mt-2 text-sm leading-[1.9] text-stone">
                ঢাকা: {siteInfo.dhakaAreas}
              </p>
              <p className="mt-2 text-sm leading-[1.9] text-stone">
                অন্যান্য শহর: {siteInfo.otherCities}
              </p>
            </div>

            <SampleNotice
              text="এই ঠিকানা, ফোন নম্বর ও ইমেইল কাল্পনিক নমুনা তথ্য। কোনো বাস্তব যোগাযোগের মাধ্যম নয়।"
              className="mt-7"
            />
          </Reveal>

          <Reveal className="lg:col-span-7" delay={100}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
