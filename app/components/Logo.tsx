import React from "react";

type Props = { className?: string };

// Same shape as app/icon.svg: a speech bubble with a voice waveform
const Logo = ({ className = "h-9 w-9" }: Props) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <path
      className="fill-accent"
      d="M10 2h12a8 8 0 0 1 8 8v8a8 8 0 0 1-8 8H12l-6.3 4.4A1.1 1.1 0 0 1 4 29.5V24A8 8 0 0 1 2 18v-8a8 8 0 0 1 8-8Z"
    />
    <path
      className="stroke-accent-ink"
      strokeWidth="2.8"
      strokeLinecap="round"
      d="M9.5 12.5v3M16 8.5v11M22.5 11v6"
    />
  </svg>
);

export default Logo;
