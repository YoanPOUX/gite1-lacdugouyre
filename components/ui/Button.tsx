import Link from "next/link";
import { type ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "inverted";
  className?: string;
};

export function Button({ href, children, variant = "primary", className = "" }: ButtonProps) {
  const base =
    "group inline-flex items-center gap-3 border px-6 py-3 label-mono transition-colors";
  const variants = {
    primary: "border-gold bg-gold text-ink hover:bg-gold-dark hover:border-gold-dark",
    secondary: "border-ink text-ink hover:bg-ink hover:text-paper",
    inverted: "border-paper/40 text-paper hover:border-gold hover:text-gold",
  };

  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}
