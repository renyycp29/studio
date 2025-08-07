import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 160 40"
      width="128"
      height="32"
      {...props}
    >
      <text
        x="0"
        y="28"
        fontFamily="'Space Grotesk', sans-serif"
        fontSize="28"
        fontWeight="bold"
        fill="hsl(var(--primary))"
      >
        Easy
        <tspan fill="hsl(var(--foreground))">Work</tspan>
      </text>
    </svg>
  );
}
