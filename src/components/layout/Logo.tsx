import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-white/12 bg-[#111111] shadow-[0_0_20px_-6px_rgba(0,229,255,0.45)]",
        className,
      )}
    >
      <Image
        src="/images/logo-icon.png"
        alt="Bilgisayar Adam logosu"
        width={351}
        height={330}
        priority
        className="h-full w-full scale-[1.44] object-cover"
      />
    </span>
  );
}

export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Bilgisayar Adam ana sayfa"
      className={cn("group flex items-center gap-2.5", className)}
    >
      <LogoMark className="transition-transform duration-500 ease-(--ease-expo) group-hover:rotate-[-6deg] group-hover:scale-105" />
      <span className="font-display text-[1.05rem] font-semibold tracking-tight text-white">
        Bilgisayar<span className="text-gradient-accent">Adam</span>
      </span>
    </Link>
  );
}
