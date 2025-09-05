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
        <path d="M10.4 2.2c-.3.2-.5.5-.6.9l-2.3 6.9c-.2.5-.1 1.1.3 1.5l5.3 5.3c.4.4 1 .5 1.5.3l6.9-2.3c.4-.1.7-.4.9-.6" />
        <path d="m9.9 10.5 4.6-4.6" />
        <path d="M12.4 2.2c-.3.2-.5.5-.6.9l-2.3 6.9c-.2.5-.1 1.1.3 1.5l5.3 5.3c.4.4 1 .5 1.5.3l6.9-2.3c.4-.1.7-.4.9-.6" />
        <path d="M2.2 12.4c.2.3.5.5.9.6l6.9 2.3c.5.2 1.1.1 1.5-.3l5.3-5.3c.4-.4.5-1 .3-1.5l-2.3-6.9c-.1-.4-.4-.7-.6-.9" />
    </svg>
  );
}
