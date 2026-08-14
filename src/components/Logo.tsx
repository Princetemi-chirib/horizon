import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

type LogoProps = {
  className?: string;
  height?: number;
  onDark?: boolean;
};

export function Logo({ className = "", height = 56, onDark = true }: LogoProps) {
  const width = Math.round(height * 2.15);

  return (
    <Link
      href="/"
      className={`relative block shrink-0 overflow-hidden ${className}`}
      style={{ height, width }}
      aria-label={site.name}
    >
      <Image
        src="/logo.png"
        alt=""
        fill
        sizes={`${width}px`}
        className={`object-contain object-center ${onDark ? "invert" : ""} origin-center scale-[5]`}
        priority
      />
    </Link>
  );
}
