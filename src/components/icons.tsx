import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22c-5 0-9-4.5-9-10S7 2 12 2s9 4.5 9 10-4 10-9 10Z" />
      <path d="M12 15a5.2 5.2 0 0 0 5-5 5.2 5.2 0 0 0-10 0c0 2.2 1.3 4 3.2 5" />
      <path d="M12 15v7" />
      <path d="M10 9c.2-.5.5-1 1-1.4" />
    </svg>
  );
}
