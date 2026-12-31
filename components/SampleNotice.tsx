import { Info } from "lucide-react";

interface SampleNoticeProps {
  text: string;
  className?: string;
}

export default function SampleNotice({ text, className = "" }: SampleNoticeProps) {
  return (
    <div
      className={`flex items-start gap-3 border border-sand bg-cream/80 px-4 py-3 text-sm leading-relaxed text-stone ${className}`}
      role="note"
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <p>{text}</p>
    </div>
  );
}
