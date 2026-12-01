import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "outline";

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  children: ReactNode;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-colors duration-200";

const variants: Record<Variant, string> = {
  primary: "bg-gold text-ink hover:bg-gold-strong",
  outline: "border border-accent text-accent hover:bg-accent hover:text-ink",
};

const Button = ({ variant = "primary", className = "", children, ...rest }: ButtonProps) => (
  <a className={`${base} ${variants[variant]} ${className}`} {...rest}>
    {children}
  </a>
);

export default Button;
