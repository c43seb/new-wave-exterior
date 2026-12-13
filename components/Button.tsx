import Link from "next/link";
import { ReactNode, ButtonHTMLAttributes } from "react";

type Variant = "primary" | "ghost" | "light" | "glass";
type Size = "md" | "sm" | "lg";

const base =
  "group/btn tap-target inline-flex items-center justify-center gap-2.5 rounded-full font-body font-medium leading-none whitespace-nowrap transition-[background,border-color,color,transform,box-shadow] duration-300 ease-out active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-b from-[#4aa8ff] to-[#1f74e0] text-white border border-[#6bb8ff]/60 hover:from-[#5cb4ff] hover:to-[#2a82f0] shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_10px_30px_-8px_rgba(59,156,255,.7)]",
  ghost:
    "bg-white/[0.03] text-ink border border-line-strong hover:border-accent hover:bg-accent/10",
  light: "bg-cream text-[#061423] border border-cream hover:bg-white hover:border-white shadow-[0_10px_30px_-10px_rgba(190,225,255,.5)]",
  glass:
    "bg-white/10 text-white border border-white/25 backdrop-blur-md hover:bg-white/20",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-[10px] text-[13.5px]",
  md: "px-6 py-[14px] text-[14.5px]",
  lg: "pl-7 pr-2 py-2 text-[15px] min-h-[56px]",
};

/** Arrow in a small disc that nudges on hover. */
export function ArrowDisc({ inverse = false }: { inverse?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 ease-out group-hover/btn:-rotate-45 ${
        inverse ? "bg-[#061423] text-white" : "bg-white text-[#0b3a6b]"
      }`}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

type LinkButtonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  href: string;
  external?: boolean;
  onClick?: () => void;
};

type NativeButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  href?: undefined;
};

export function LinkButton({
  children,
  variant = "primary",
  size = "md",
  className = "",
  href,
  external,
  onClick,
}: LinkButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const isProtocolLink =
    href.startsWith("tel:") || href.startsWith("sms:") || href.startsWith("mailto:");

  if (external || isProtocolLink) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick}>
      {children}
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...buttonProps
}: NativeButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
