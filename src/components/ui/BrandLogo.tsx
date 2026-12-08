import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  size?: number;
  withFrame?: boolean;
  className?: string;
}

export function BrandLogo({
  size = 22,
  withFrame = true,
  className = "",
}: BrandLogoProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center ${
        withFrame
          ? "h-9 w-9 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-xs"
          : ""
      } ${className}`.trim()}
    >
      <Image
        src="/images/logo-dark.png"
        alt="Muhammadjon Merzaqulov Logo"
        width={size}
        height={size}
        priority
        className="logo-for-dark select-none object-contain"
      />
      <Image
        src="/images/logo-light.png"
        alt="Muhammadjon Merzaqulov Logo"
        width={size}
        height={size}
        priority
        className="logo-for-light select-none object-contain"
      />
    </span>
  );
}
