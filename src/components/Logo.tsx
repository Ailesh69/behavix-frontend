import { useId } from "react";
import Link from "next/link";

// App-icon mark: a cursor clicking inside a ring, since Behavix records clicks.
export function LogoMark({ size = 22 }: { size?: number }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3aa0ff" />
          <stop offset="1" stopColor="#0058d0" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="6.5" fill={`url(#${id})`} />
      <circle cx="8.6" cy="8.6" r="3.4" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.4" />
      <path d="M8.6 8.6 17.8 12.4 13.6 13.8 12 18Z" fill="#fff" stroke="#fff" strokeWidth="1" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-text-primary transition-opacity hover:opacity-80"
    >
      <LogoMark />
      Behavix
    </Link>
  );
}
