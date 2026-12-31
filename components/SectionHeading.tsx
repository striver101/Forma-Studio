interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <p className={`eyebrow ${light ? "text-sand" : ""}`}>{eyebrow}</p>
      <h2
        className={`mt-3 text-3xl leading-[1.35] sm:text-4xl lg:text-[2.6rem] ${
          light ? "text-warm" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 text-base sm:text-[1.0625rem] ${light ? "text-warm/80" : "text-stone"}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
