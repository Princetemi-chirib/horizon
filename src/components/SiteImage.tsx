import Image from "next/image";

type SiteImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function SiteImage({ src, alt, className = "", sizes, priority }: SiteImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
      className={`object-cover grayscale contrast-[1.05] ${className}`}
    />
  );
}
