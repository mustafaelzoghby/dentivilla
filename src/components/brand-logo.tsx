import React from "react";

export function BrandLogo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="30"
        className="fill-[var(--surface)] stroke-[var(--gold)]"
        strokeWidth="2"
      />
      <circle
        cx="32"
        cy="32"
        r="25"
        className="stroke-[var(--teal)]/35"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <path
        d="M21.5 23.5C21.5 18.6 25.1 16 28.4 16C30.3 16 31.3 17.2 32 17.2C32.7 17.2 33.7 16 35.6 16C38.9 16 42.5 18.6 42.5 23.5C42.5 28.5 39.8 32.3 38.7 37.3C37.7 41.8 37.4 47.5 34.7 47.5C32.8 47.5 32.6 42.4 32 39.4C31.4 42.4 31.2 47.5 29.3 47.5C26.6 47.5 26.3 41.8 25.3 37.3C24.2 32.3 21.5 28.5 21.5 23.5Z"
        className="fill-[var(--forest)]"
      />
      <path
        d="M26.5 22.8C26.5 20.6 28 19.6 29.4 19.6"
        stroke="#C99E52"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="38.5" cy="19.5" r="2.2" fill="#C99E52" />
    </svg>
  );
}
