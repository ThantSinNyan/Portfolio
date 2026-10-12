import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

// Brand symbols are kept local; Lucide supplies the interface icons.
export function Github({ size = 20, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 .75a11.25 11.25 0 0 0-3.558 21.923c.562.103.768-.244.768-.542 0-.267-.01-.974-.016-1.912-3.13.68-3.79-1.509-3.79-1.509-.512-1.3-1.25-1.646-1.25-1.646-1.023-.7.078-.686.078-.686 1.13.08 1.726 1.159 1.726 1.159 1.006 1.723 2.64 1.225 3.282.937.102-.728.394-1.225.716-1.506-2.499-.284-5.126-1.25-5.126-5.566 0-1.23.44-2.236 1.16-3.024-.117-.285-.503-1.43.11-2.98 0 0 .945-.303 3.094 1.155a10.79 10.79 0 0 1 5.632 0c2.148-1.458 3.091-1.155 3.091-1.155.615 1.55.229 2.695.112 2.98.721.788 1.158 1.794 1.158 3.024 0 4.328-2.631 5.279-5.138 5.558.404.349.765 1.035.765 2.087 0 1.507-.014 2.723-.014 3.093 0 .301.202.651.774.541A11.252 11.252 0 0 0 12 .75Z" />
    </svg>
  );
}

export function Linkedin({ size = 20, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="3" />
      <path d="M7 10v7M11 17v-7m0 3a3 3 0 0 1 6 0v4" />
      <circle cx="7" cy="7" r=".7" fill="currentColor" stroke="none" />
    </svg>
  );
}
