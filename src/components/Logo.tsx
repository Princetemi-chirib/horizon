import Link from "next/link";
import { site } from "@/lib/site";

type LogoProps = {
  className?: string;
  height?: number;
};

export function Logo({ className = "", height = 48 }: LogoProps) {
  const width = Math.round(height * (220 / 280));

  return (
    <Link
      href="/"
      className={`inline-flex shrink-0 items-center text-white ${className}`}
      aria-label={site.name}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 220 280"
        width={width}
        height={height}
        fill="none"
        className="block h-auto"
        style={{ height, width: "auto" }}
        aria-hidden="true"
      >
        <circle cx="110" cy="86" r="62" stroke="currentColor" strokeWidth="2.2" />
        <circle
          cx="110"
          cy="86"
          r="58"
          stroke="currentColor"
          strokeWidth="0.6"
          strokeDasharray="1.4 2.2"
          opacity="0.7"
        />
        <path d="M52 70H92" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path
          d="M52 82H88L104 66"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M52 94H90L118 72"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M52 106H92L112 90"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M104 66H132" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M118 72V58" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M112 90H146" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M90 94V124" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="132" cy="66" r="3.2" fill="currentColor" />
        <circle cx="118" cy="58" r="3.2" fill="currentColor" />
        <circle cx="146" cy="90" r="3.2" fill="currentColor" />
        <circle cx="90" cy="124" r="3.2" fill="currentColor" />
        <circle cx="104" cy="66" r="2.2" fill="currentColor" />
        <text
          x="110"
          y="188"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="28"
          fontWeight="700"
          letterSpacing="7"
        >
          HORIZON
        </text>
        <text
          x="110"
          y="214"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="12"
          fontWeight="500"
          letterSpacing="6"
        >
          ELECTRICAL
        </text>
      </svg>
    </Link>
  );
}
