import type { SVGProps } from "react";

/** American football, drawn to match the lucide line icons (24px grid). */
export function FootballIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <g transform="rotate(-45 12 12)">
        <path d="M0.8 12C4 6.8 8 5.4 12 5.4S20 6.8 23.2 12C20 17.2 16 18.6 12 18.6S4 17.2 0.8 12Z" />
        <path d="M7.5 12h9" strokeWidth={1.25} />
        <path d="M9 10.2v3.6M12 10.2v3.6M15 10.2v3.6" strokeWidth={1.25} />
      </g>
    </svg>
  );
}
