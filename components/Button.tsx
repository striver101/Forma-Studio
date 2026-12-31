"use client";

import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "light";
  className?: string;
  external?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
}

const variants = {
  primary:
    "bg-charcoal text-warm border border-charcoal hover:bg-[#3c3a34] hover:border-[#3c3a34]",
  secondary:
    "bg-transparent text-charcoal border border-charcoal/40 hover:border-charcoal hover:bg-charcoal/5",
  light:
    "bg-warm text-charcoal border border-warm hover:bg-white",
};

const base =
  "inline-flex min-h-[48px] items-center justify-center gap-2 px-6 py-3 text-[0.95rem] font-semibold leading-snug transition-colors duration-200 cursor-pointer";

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  external = false,
  type = "button",
  onClick,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
