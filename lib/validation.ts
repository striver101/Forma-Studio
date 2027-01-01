export interface ContactFormValues {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  location: string;
  details: string;
}

export type ContactErrors = Partial<Record<keyof ContactFormValues, string>>;

const BENGALI_DIGITS = "০১২৩৪৫৬৭৮৯";

export function toAsciiDigits(value: string): string {
  return value.replace(/[০-৯]/g, (digit) => String(BENGALI_DIGITS.indexOf(digit)));
}

export function normalizeBdPhone(value: string): string {
  let cleaned = toAsciiDigits(value).replace(/[\s\-().]/g, "");
  if (cleaned.startsWith("+880")) {
    cleaned = `0${cleaned.slice(4)}`;
  } else if (cleaned.startsWith("880")) {
    cleaned = `0${cleaned.slice(3)}`;
  }
  return cleaned;
}

export function validateContactForm(values: ContactFormValues): ContactErrors {
  const errors: ContactErrors = {};

  if (!values.name.trim()) {
    errors.name = "অনুগ্রহ করে আপনার নাম লিখুন।";
  }

  const phone = normalizeBdPhone(values.phone);
  if (!phone) {
    errors.phone = "অনুগ্রহ করে আপনার মোবাইল নম্বর দিন।";
  } else if (!/^01[3-9]\d{8}$/.test(phone)) {
    errors.phone = "সঠিক বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 01712345678)।";
  }

  const email = values.email.trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "ইমেইল ঠিকানাটি সঠিক নয়।";
  }

  if (!values.projectType) {
    errors.projectType = "অনুগ্রহ করে প্রজেক্টের ধরন নির্বাচন করুন।";
  }

  if (!values.location.trim()) {
    errors.location = "অনুগ্রহ করে এলাকা বা শহর লিখুন।";
  }

  return errors;
}

export function buildWhatsAppMessage(values: ContactFormValues): string {
  const lines = [
    "আসসালামু আলাইকুম, ফর্মা স্টুডিও।",
    "আমি একটি প্রজেক্ট নিয়ে পরামর্শ চাই।",
    "",
    `নাম: ${values.name.trim()}`,
    `মোবাইল: ${normalizeBdPhone(values.phone)}`,
  ];

  if (values.email.trim()) {
    lines.push(`ইমেইল: ${values.email.trim()}`);
  }

  lines.push(`প্রজেক্টের ধরন: ${values.projectType}`);
  lines.push(`এলাকা / শহর: ${values.location.trim()}`);

  if (values.details.trim()) {
    lines.push(`বিবরণ: ${values.details.trim()}`);
  }

  return lines.join("\n");
}
