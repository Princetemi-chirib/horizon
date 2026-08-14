import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

type LogoProps = {
  className?: string;
  height?: number;
};

export function Logo({ className = "", height = 56 }: LogoProps) {
  const width = Math.round(height * (320 / 400));

  return (
    <Link href="/" className={`inline-flex items-center ${className}`}>
      <Image
        src="/logo.png"
        alt={site.name}
        width={width}
        height={height}
        className="h-auto w-auto max-h-14 object-contain object-left mix-blend-screen sm:max-h-16"
        priority
      />
    </Link>
  );
}
