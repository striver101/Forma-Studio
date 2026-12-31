"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";
import { contactContent, siteInfo } from "@/data/content";
import {
  buildWhatsAppMessage,
  validateContactForm,
  type ContactErrors,
  type ContactFormValues,
} from "@/lib/validation";
import Button from "@/components/Button";

const initialValues: ContactFormValues = {
  name: "",
  phone: "",
  email: "",
  projectType: "",
  location: "",
  details: "",
};

const projectTypes = [
  "অ্যাপার্টমেন্ট / বাসার ইন্টেরিয়র",
  "বাড়ি / ডুপ্লেক্স স্থাপত্য নকশা",
  "অফিস ও কর্মস্থল",
  "রেস্টুরেন্ট / ক্যাফে ইন্টেরিয়র",
  "বাণিজ্যিক ভবন নকশা",
  "স্পেস প্ল্যানিং ও পরামর্শ",
];

const inputClass =
  "mt-2 w-full min-h-[48px] border border-sand bg-warm px-4 py-3 text-[0.95rem] text-charcoal placeholder:text-stone/70 transition-colors focus:border-charcoal focus:outline-none";
const labelClass = "block text-sm font-semibold text-charcoal";
const errorClass = "mt-1.5 text-xs font-medium text-[#8c3b2b]";

export default function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submittedValues, setSubmittedValues] = useState<ContactFormValues | null>(null);
  const fieldRefs = useRef<
    Partial<Record<keyof ContactFormValues, HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null>>
  >({});

  const update = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);

    const firstErrorField = (
      Object.keys(nextErrors) as (keyof ContactFormValues)[]
    )[0];

    if (firstErrorField) {
      fieldRefs.current[firstErrorField]?.focus();
      return;
    }

    setSubmittedValues(values);
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setSubmittedValues(null);
  };

  useEffect(() => {
    const isDirty = !submittedValues && Object.values(values).some((value) => value.trim() !== "");
    if (!isDirty) return;

    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [values, submittedValues]);

  if (submittedValues) {
    const whatsappUrl = `https://wa.me/${siteInfo.whatsappNumber}?text=${encodeURIComponent(
      buildWhatsAppMessage(submittedValues)
    )}`;

    return (
      <div className="border border-sand bg-cream p-7 sm:p-10" role="status" aria-live="polite">
        <CheckCircle2 className="h-9 w-9 text-charcoal" strokeWidth={1.5} aria-hidden="true" />
        <h3 className="mt-5 text-2xl text-charcoal">আপনার তথ্য প্রস্তুত হয়েছে</h3>
        <p className="mt-4 text-[0.98rem] leading-[1.9] text-stone">
          ধন্যবাদ, {submittedValues.name.trim()}। এখন নিচের হোয়াটসঅ্যাপ বাটনে ক্লিক করে তথ্যটি
          পাঠাতে পারেন, অথবা সরাসরি ফোন করুন। আমরা যত শীঘ্রই সম্ভব যোগাযোগ করব।
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-charcoal px-6 py-3 text-sm font-semibold text-warm transition-colors hover:bg-[#3c3a34]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            হোয়াটসঅ্যাপে পাঠান
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={siteInfo.phoneHref}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-charcoal/40 px-6 py-3 text-sm font-semibold text-charcoal transition-colors hover:border-charcoal"
          >
            ফোন করুন · {siteInfo.phoneDisplay}
          </a>
        </div>

        <button
          type="button"
          onClick={resetForm}
          className="mt-7 text-sm font-semibold text-stone underline underline-offset-4 transition-colors hover:text-charcoal"
        >
          নতুন তথ্য লিখুন
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-sand bg-cream p-6 sm:p-9"
      aria-label="পরামর্শের অনুরোধ ফর্ম"
    >
      <h3 className="text-xl text-charcoal">সংক্ষেপে আপনার প্রজেক্টের কথা জানান</h3>
      <p className="mt-2 text-sm text-stone">চিহ্নিত (*) ঘরগুলো পূরণ করা আবশ্যক।</p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            আপনার নাম *
          </label>
          <input
            id="contact-name"
            name="name"
            ref={(el) => { fieldRefs.current.name = el; }}
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="যেমন: তানভীর আহমেদ…"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "error-name" : undefined}
            className={inputClass}
          />
          {errors.name ? (
            <p id="error-name" role="alert" className={errorClass}>
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-phone" className={labelClass}>
            মোবাইল নম্বর *
          </label>
          <input
            id="contact-phone"
            name="phone"
            ref={(el) => { fieldRefs.current.phone = el; }}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            spellCheck={false}
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="01XXX-XXXXXX…"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "error-phone" : undefined}
            className={inputClass}
          />
          {errors.phone ? (
            <p id="error-phone" role="alert" className={errorClass}>
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-email" className={labelClass}>
            ইমেইল (ঐচ্ছিক)
          </label>
          <input
            id="contact-email"
            name="email"
            ref={(el) => { fieldRefs.current.email = el; }}
            type="email"
            autoComplete="email"
            spellCheck={false}
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="আপনার ইমেইল ঠিকানা…"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "error-email" : undefined}
            className={inputClass}
          />
          {errors.email ? (
            <p id="error-email" role="alert" className={errorClass}>
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-type" className={labelClass}>
            প্রজেক্টের ধরন *
          </label>
          <select
            id="contact-type"
            name="projectType"
            autoComplete="off"
            ref={(el) => { fieldRefs.current.projectType = el; }}
            value={values.projectType}
            onChange={(e) => update("projectType", e.target.value)}
            aria-invalid={Boolean(errors.projectType)}
            aria-describedby={errors.projectType ? "error-type" : undefined}
            className={inputClass}
          >
            <option value="">নির্বাচন করুন</option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.projectType ? (
            <p id="error-type" role="alert" className={errorClass}>
              {errors.projectType}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-location" className={labelClass}>
            এলাকা / শহর *
          </label>
          <input
            id="contact-location"
            name="location"
            autoComplete="address-level2"
            ref={(el) => { fieldRefs.current.location = el; }}
            type="text"
            value={values.location}
            onChange={(e) => update("location", e.target.value)}
            placeholder="যেমন: ধানমন্ডি, ঢাকা…"
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? "error-location" : undefined}
            className={inputClass}
          />
          {errors.location ? (
            <p id="error-location" role="alert" className={errorClass}>
              {errors.location}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-details" className={labelClass}>
            প্রজেক্ট সম্পর্কে সংক্ষিপ্তভাবে (ঐচ্ছিক)
          </label>
          <textarea
            id="contact-details"
            name="details"
            autoComplete="off"
            ref={(el) => { fieldRefs.current.details = el; }}
            rows={4}
            value={values.details}
            onChange={(e) => update("details", e.target.value)}
            placeholder="আয়তন, আনুমানিক বাজেট বা আপনার বিশেষ চাহিদা লিখতে পারেন…"
            className={`${inputClass} min-h-[120px] resize-y`}
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit">
          পরামর্শের অনুরোধ প্রস্তুত করুন
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Button>
        <a
          href={`https://wa.me/${siteInfo.whatsappNumber}?text=${encodeURIComponent(
            "আসসালামু আলাইকুম, ফর্মা স্টুডিও। আমি একটি প্রজেক্ট নিয়ে পরামর্শ চাই।"
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-charcoal underline decoration-sand underline-offset-4 transition-colors hover:decoration-charcoal"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          সরাসরি হোয়াটসঅ্যাপে কথা বলুন
        </a>
      </div>

      <p className="mt-6 border-t border-sand/80 pt-4 text-xs leading-[1.8] text-stone">
        {contactContent.formNote}
      </p>
    </form>
  );
}
