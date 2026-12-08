import type { SVGProps } from "react";

// Simple stroke icons drawn for this site. Abstract by design: no device detail.
type P = SVGProps<SVGSVGElement> & { size?: number };

function Base({ size = 24, children, ...rest }: P & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const IconMonitor = (p: P) => (
  <Base {...p}>
    <path d="M12 21v-7" />
    <circle cx="12" cy="10" r="2.2" />
    <path d="M8.2 6.6a5.3 5.3 0 0 1 7.6 0M5.6 4a9 9 0 0 1 12.8 0" />
    <path d="M4 21h16" />
  </Base>
);
export const IconAnalyse = (p: P) => (
  <Base {...p}>
    <path d="M4 19V5M4 19h16" />
    <path d="m7 15 3.5-4 3 2.5L19 7" />
  </Base>
);
export const IconAdvise = (p: P) => (
  <Base {...p}>
    <path d="M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-8l-4 3v-3H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
    <path d="M8 9.5h8M8 12.5h5" />
  </Base>
);
export const IconRecord = (p: P) => (
  <Base {...p}>
    <path d="M6 3h9l3 3v15H6z" />
    <path d="M9 9h6M9 12.5h6M9 16h3.5" />
  </Base>
);
export const IconShield = (p: P) => (
  <Base {...p}>
    <path d="M12 3 5 6v5.5c0 4.2 3 7.8 7 9.5 4-1.7 7-5.3 7-9.5V6z" />
    <path d="m9 12 2 2 4-4" />
  </Base>
);
export const IconSprout = (p: P) => (
  <Base {...p}>
    <path d="M12 21v-9" />
    <path d="M12 12c0-4 2.6-6.5 7-6.5 0 4.2-2.7 6.5-7 6.5Z" />
    <path d="M12 14.5C12 11 9.8 9 6 9c0 3.6 2.2 5.5 6 5.5Z" />
  </Base>
);
export const IconAward = (p: P) => (
  <Base {...p}>
    <circle cx="12" cy="9" r="5.5" />
    <path d="m8.8 13.6-1.3 7.4L12 18.6l4.5 2.4-1.3-7.4" />
  </Base>
);
export const IconPin = (p: P) => (
  <Base {...p}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
    <circle cx="12" cy="10" r="2.3" />
  </Base>
);
export const IconDroplet = (p: P) => (
  <Base {...p}>
    <path d="M12 3.5s6 6.4 6 10.8a6 6 0 0 1-12 0C6 9.9 12 3.5 12 3.5Z" />
  </Base>
);
export const IconLayers = (p: P) => (
  <Base {...p}>
    <path d="m12 4 8 4-8 4-8-4z" />
    <path d="m4 12 8 4 8-4M4 16l8 4 8-4" />
  </Base>
);
export const IconEye = (p: P) => (
  <Base {...p}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="2.8" />
  </Base>
);
export const IconSignal = (p: P) => (
  <Base {...p}>
    <path d="M5 19v-2M9.5 19v-5M14 19v-8" />
    <path d="M18.5 19V8" strokeDasharray="1.5 2.5" />
  </Base>
);
export const IconWrench = (p: P) => (
  <Base {...p}>
    <path d="M14.5 6.5a4 4 0 0 0 4.9 5L21 13l-2 2-1.6-1.6a4 4 0 0 1-5-4.9L4.5 16.4a1.6 1.6 0 1 0 2.3 2.3l6.9-6.9" />
  </Base>
);
export const IconCoins = (p: P) => (
  <Base {...p}>
    <ellipse cx="9" cy="7" rx="5" ry="2.5" />
    <path d="M4 7v4c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5V7" />
    <path d="M10 15.5c.9 1.2 2.9 2 5 2 2.8 0 5-1.1 5-2.5v-4c0-1.4-2.2-2.5-5-2.5" />
  </Base>
);
export const IconLocal = (p: P) => (
  <Base {...p}>
    <path d="M3 20c3-4 5-6 9-6s6 2 9 6" />
    <path d="M12 14V8" />
    <path d="M12 8c0-2.5 1.6-4 4.5-4 0 2.6-1.7 4-4.5 4Z" />
  </Base>
);
export const IconPeople = (p: P) => (
  <Base {...p}>
    <circle cx="9" cy="8" r="3" />
    <path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
    <circle cx="16.5" cy="9" r="2.3" />
    <path d="M16 14c2.3 0 4 1.5 4.5 4" />
  </Base>
);
export const IconBuilding = (p: P) => (
  <Base {...p}>
    <path d="M3 21h18M5 21V10l7-5 7 5v11" />
    <path d="M9 21v-5h6v5M9 12h.01M15 12h.01" />
  </Base>
);
export const IconBank = (p: P) => (
  <Base {...p}>
    <path d="M3 9.5 12 4l9 5.5M4.5 10v8M9 10v8M15 10v8M19.5 10v8M3 20.5h18" />
  </Base>
);
export const IconFlask = (p: P) => (
  <Base {...p}>
    <path d="M9.5 3h5M10.5 3v6L5 19a1.3 1.3 0 0 0 1.2 2h11.6a1.3 1.3 0 0 0 1.2-2l-5.5-10V3" />
    <path d="M7.5 15h9" />
  </Base>
);
export const IconGov = (p: P) => (
  <Base {...p}>
    <path d="M4 21h16M6 21v-8M10 21v-8M14 21v-8M18 21v-8M3 13h18M12 3l8 6H4z" />
  </Base>
);
export const IconHandshake = (p: P) => (
  <Base {...p}>
    <path d="m11 7-3-2-5 4 4 6M13 7l3-2 5 4-4 6" />
    <path d="m7 15 3 3a1.4 1.4 0 0 0 2-2m-1-1 2.5 2.5a1.4 1.4 0 0 0 2-2L13 12l-2-2-2.5 1.5" />
  </Base>
);
export const IconTrend = (p: P) => (
  <Base {...p}>
    <path d="M3 17 9 11l4 4 8-8" />
    <path d="M15 7h6v6" />
  </Base>
);
export const IconLinkedIn = ({ size = 20, ...rest }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...rest}>
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.84-2.05 3.79-2.05 4.05 0 4.8 2.67 4.8 6.13V21h-4v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.89 1.28-1.89 2.6V21h-3.93z" />
  </svg>
);
export const IconExternal = (p: P) => (
  <Base size={16} {...p}>
    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </Base>
);
export const IconMenu = (p: P) => (
  <Base {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Base>
);
export const IconClose = (p: P) => (
  <Base {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Base>
);
export const IconCheck = (p: P) => (
  <Base {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Base>
);
export const IconThermo = (p: P) => (
  <Base {...p}>
    <path d="M10 13.5V5a2 2 0 1 1 4 0v8.5a4 4 0 1 1-4 0Z" />
    <path d="M12 9v6.5" />
  </Base>
);
export const IconSun = (p: P) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
  </Base>
);
export const IconCloud = (p: P) => (
  <Base {...p}>
    <path d="M7 18a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 8.5a4.5 4.5 0 0 1 0 9.5Z" />
  </Base>
);
