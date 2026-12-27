import React from "react";

interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function Logo({ variant = "dark", className = "" }: LogoProps) {
  const isLight = variant === "light";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="40"
          height="40"
          rx="11"
          fill={isLight ? "rgba(37, 99, 235, 0.2)" : "url(#detLogoGrad)"}
          stroke={isLight ? "rgba(147, 197, 253, 0.35)" : "none"}
        />
        <path
          d="M11 26.5L18.5 19L23 23L29.5 13.5"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M24.2 13.5H29.5V18.8"
          stroke="#93C5FD"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="11" cy="26.5" r="2.3" fill="#93C5FD" />
        <circle cx="18.5" cy="19" r="2" fill="#FFFFFF" />
        <circle cx="23" cy="23" r="2" fill="#BFDBFE" />
        <path
          d="M11 29.5H29"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient
            id="detLogoGrad"
            x1="0"
            y1="0"
            x2="40"
            y2="40"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#2563EB" />
            <stop offset="1" stopColor="#0A192F" />
          </linearGradient>
        </defs>
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-[18px] font-extrabold tracking-tight ${
            isLight ? "text-white" : "text-[#0A192F]"
          }`}
        >
          DET{" "}
          <span className={isLight ? "text-blue-400" : "text-[#2563EB]"}>
            Technology
          </span>
        </span>
        <span
          className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
            isLight ? "text-slate-400" : "text-slate-500"
          }`}
        >
          Digital Growth Agency
        </span>
      </span>
    </span>
  );
}
