import React from "react";
import Image from "next/image";

interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function Logo({ variant = "dark", className = "" }: LogoProps) {
  const isLight = variant === "light";

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <Image
        src={isLight ? "/images/det-logo-light.png" : "/images/det-logo-dark.png"}
        alt="DET Technology — Innovate | Transform | Lead"
        width={600}
        height={272}
        priority={!isLight}
        className={`w-auto object-contain ${
          isLight ? "h-[54px] sm:h-[58px]" : "h-[46px] sm:h-[52px]"
        }`}
      />
    </span>
  );
}
