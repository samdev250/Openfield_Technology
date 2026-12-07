import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "gold"
  | "outline-dark"
  | "outline-light"
  | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

export function getButtonClasses({
  variant = "primary",
  size = "md",
  className,
}: ButtonStyleOptions = {}): string {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg font-medium tracking-tight transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-of-blue focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap";

  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-of-blue text-white shadow-sm hover:bg-of-blue/90 active:scale-[0.99]",
    secondary:
      "bg-of-navy text-white shadow-sm hover:bg-of-navy/90 active:scale-[0.99]",
    gold: "bg-of-gold text-of-navy font-semibold shadow-sm hover:bg-of-gold/90 active:scale-[0.99]",
    "outline-dark":
      "border border-of-navy/20 bg-white text-of-navy hover:border-of-blue hover:bg-of-light",
    "outline-light":
      "border border-white/30 bg-white/10 text-white hover:border-white/60 hover:bg-white/15",
    ghost: "text-of-navy hover:bg-of-light",
  };

  const sizes: Record<ButtonSize, string> = {
    sm: "h-9 px-3.5 text-xs",
    md: "h-11 px-5 text-sm",
    lg: "h-12 px-6 text-sm sm:text-base",
  };

  return cn(base, variants[variant], sizes[size], className);
}

interface ActionLinkProps extends ButtonStyleOptions {
  href: string;
  children: ReactNode;
}

export function ActionLink({
  href,
  children,
  variant,
  size,
  className,
}: ActionLinkProps) {
  return (
    <Link href={href} className={getButtonClasses({ variant, size, className })}>
      {children}
    </Link>
  );
}
