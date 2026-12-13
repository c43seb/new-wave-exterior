import Link from "next/link";
import { ReactNode, ButtonHTMLAttributes } from "react";

type Variant = "primary" | "ghost" | "light" | "glass";
type Size = "md" | "sm" | "lg";

const base =
  "group/btn tap-target inline-flex items-center justify-center gap-2.5 rounded-full font-body font-medium leading-none whitespace-nowrap transition-[background,border-color,color,transform,box-shadow] duration-300 ease-out active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-bg border border-ink hover:bg-accent-strong hover:border-accent-strong shadow-[0_1px_2px_rgba(17,26,30,.12),0_8px_20px_-8px_rgba(17,26,30,.45)]",
  ghost:
    "bg-transparent text-ink border border-line-strong hover:border-ink hover:bg-bg-raised",
  light: "bg-cream text-night border border-cream hover:bg-white hover:border-white",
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
        inverse ? "bg-ink text-bg" : "bg-bg text-ink"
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
