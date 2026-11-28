import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light" | "text";
  showIcon?: boolean;
  className?: string;
}

export default function Button({
  href,
  children,
  variant = "primary",
  showIcon = true,
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`tech-button tech-button--${variant} ${className}`}
    >
      <span>{children}</span>
      {showIcon && <ArrowUpRight size={17} strokeWidth={1.7} />}
    </Link>
  );
}
