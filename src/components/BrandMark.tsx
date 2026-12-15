import React from "react";

export function BrandMark({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="10" fill="#0B3B2E" />
      <rect
        x="3"
        y="3"
        width="42"
        height="42"
        rx="7.5"
        stroke="#FAF8F5"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
      {/* Stylised African shield & clinical pulse */}
      <path
        d="M17 11.5C21.5 10.5 27.5 11.2 30.8 14.5C34 17.7 34.5 22.4 32.5 26.5C30.8 30 28.4 33.8 25.4 37.2C24.5 38.2 23 38 22.3 36.8C20.3 33.4 19.8 29.5 18.2 26.8C16.5 24 14 22.5 13.8 19C13.6 15.2 14.8 12 17 11.5Z"
        fill="#176B53"
        stroke="#FAF8F5"
        strokeOpacity="0.35"
        strokeWidth="1.2"
      />
      <path
        d="M9 24.5H16.5L19.5 18L23.5 31L27.2 21.5L29.8 24.5H39"
        stroke="#FAF8F5"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="35.5" cy="14" r="3" fill="#C2542D" />
    </svg>
  );
}
