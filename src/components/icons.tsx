import type { SVGProps } from "react";

const paths = {
  shield: (
    <>
      <path d="M12 3.2 19 6v5.1c0 4.4-2.8 7.5-7 8.9-4.2-1.4-7-4.5-7-8.9V6l7-2.8Z" />
      <path d="m9.2 11.7 2 2 3.6-3.9" />
    </>
  ),
  document: (
    <>
      <path d="M14 3.2H8.2A1.2 1.2 0 0 0 7 4.4v15.2a1.2 1.2 0 0 0 1.2 1.2h7.6a1.2 1.2 0 0 0 1.2-1.2V6.5Z" />
      <path d="M13.9 3.3v3.3h3.2" />
      <path d="M9.6 12.2h4.8M9.6 15.4h4.8" />
    </>
  ),
  camera: (
    <>
      <path d="M4.2 8.4h3.1l1.3-2h6.8l1.3 2h3.1v10.4H4.2Z" />
      <circle cx="12" cy="13.6" r="3" />
    </>
  ),
  building: (
    <>
      <path d="M5.4 20.8V4.8a1 1 0 0 1 1-1h7.2a1 1 0 0 1 1 1v16" />
      <path d="M14.6 9.6h3a1 1 0 0 1 1 1v10.2" />
      <path d="M3.6 20.8h16.8" />
      <path d="M8.2 7.8h3.6M8.2 11.4h3.6M8.2 15h3.6" />
    </>
  ),
  map: (
    <>
      <path d="M12 21c3.6-4.2 5.4-7.3 5.4-9.4A5.4 5.4 0 0 0 6.6 11.6c0 2.1 1.8 5.2 5.4 9.4Z" />
      <circle cx="12" cy="11.4" r="2.1" />
    </>
  ),
  drain: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 4v16M4.6 9.4h14.8M4.6 14.6h14.8" />
    </>
  ),
  pipe: (
    <>
      <path d="M3.4 8.2h8.4a4.4 4.4 0 0 1 4.4 4.4v8" />
      <path d="M3.4 5.6v5.2M13.6 20.6h5.2" />
    </>
  ),
  jet: (
    <>
      <path d="M3.6 12h6.2l2.4-2.6v5.2L9.8 12" />
      <path d="M14.6 9.4c1.6.7 2.6 1.5 2.6 2.6s-1 1.9-2.6 2.6" />
      <path d="M17.8 6.8c2.4 1.3 3.8 3.1 3.8 5.2s-1.4 3.9-3.8 5.2" />
    </>
  ),
  root: (
    <>
      <path d="M12 3.4v17.2" />
      <path d="M12 9.2 7.4 6M12 13.6l4.8-3.2M12 17.4l-3.8-2.6" />
    </>
  ),
  calendar: (
    <>
      <rect x="4.2" y="5.6" width="15.6" height="15.2" rx="1.2" />
      <path d="M4.2 10.2h15.6M8.6 3.4v4M15.4 3.4v4" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="8.4" r="3.6" />
      <path d="M5.4 20.6a6.6 6.6 0 0 1 13.2 0" />
    </>
  ),
  invoice: (
    <>
      <path d="M6.2 3.4h11.6v17.2l-2.9-1.8-2.9 1.8-2.9-1.8-2.9 1.8Z" />
      <path d="M9.4 8h5.2M9.4 12h5.2" />
    </>
  ),
  phone: (
    <path d="M8.1 4.2H5.4a1.5 1.5 0 0 0-1.5 1.6c.3 6.9 5.9 12.5 12.8 12.8a1.5 1.5 0 0 0 1.6-1.5v-2.7l-3.9-1.3-1.7 1.7a13.4 13.4 0 0 1-3.6-3.6l1.7-1.7Z" />
  ),
  mail: (
    <>
      <rect x="3.4" y="5.6" width="17.2" height="12.8" rx="1.4" />
      <path d="m3.8 6.6 8.2 6 8.2-6" />
    </>
  ),
  check: <path d="m5.2 12.4 4.4 4.4 9.2-9.6" />,
  arrowRight: <path d="M4.4 12h14.4m-5-5.2 5.2 5.2-5.2 5.2" />,
  menu: <path d="M4 7.2h16M4 12h16M4 16.8h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
} as const;

export type IconName = keyof typeof paths;

export function Icon({
  name,
  ...props
}: { name: IconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
