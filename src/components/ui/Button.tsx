import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Magnetic } from "./Magnetic";

type Variant = "primary" | "ghost" | "outline";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-medium tracking-tight transition-all duration-500 ease-(--ease-expo) disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-white text-void hover:shadow-[0_0_40px_-6px_rgba(0,229,255,0.7)] before:absolute before:inset-0 before:-z-0 before:translate-y-full before:bg-linear-to-r before:from-cyan before:to-violet before:transition-transform before:duration-500 before:ease-(--ease-expo) hover:before:translate-y-0 hover:text-white",
  ghost: "glass text-white hover:border-cyan/50 hover:bg-white/[0.06]",
  outline: "border border-line-strong text-white hover:border-cyan hover:text-cyan",
};

interface ButtonLinkProps extends Omit<ComponentProps<typeof Link>, "className"> {
  variant?: Variant;
  className?: string;
  magnetic?: boolean;
  children: ReactNode;
}

export function ButtonLink({
  variant = "primary",
  className,
  magnetic = true,
  children,
  ...props
}: ButtonLinkProps) {
  const link = (
    <Link className={cn(base, variants[variant], className)} {...props}>
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </Link>
  );
  return magnetic ? <Magnetic>{link}</Magnetic> : link;
}

interface ButtonProps extends ComponentProps<"button"> {
  variant?: Variant;
}

export function Button({ variant = "primary", className, children, ...props }: ButtonProps) {
  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
