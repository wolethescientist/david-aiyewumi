/** Small inline icon set, so every glyph shares one stroke weight. */
type IconProps = { className?: string };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const ArrowUpRight = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const ArrowDown = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 5v14M6 13l6 6 6-6" />
  </svg>
);

export const Plus = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const Download = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </svg>
);

export const Lock = ({ className = "h-3.5 w-3.5" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

/* Signage pictograms for the skills directory */
export const PictoPhone = ({ className = "h-9 w-9" }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} {...base} strokeWidth={2.2}>
    <rect x="9" y="3" width="14" height="26" rx="3" />
    <path d="M14 25h4" />
  </svg>
);
export const PictoServer = ({ className = "h-9 w-9" }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} {...base} strokeWidth={2.2}>
    <rect x="4" y="5" width="24" height="9" rx="2" />
    <rect x="4" y="18" width="24" height="9" rx="2" />
    <path d="M9 9.5h.01M9 22.5h.01M14 9.5h9M14 22.5h9" />
  </svg>
);
export const PictoData = ({ className = "h-9 w-9" }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} {...base} strokeWidth={2.2}>
    <ellipse cx="16" cy="7" rx="10" ry="3.5" />
    <path d="M6 7v18c0 1.9 4.5 3.5 10 3.5s10-1.6 10-3.5V7M6 16c0 1.9 4.5 3.5 10 3.5s10-1.6 10-3.5" />
  </svg>
);
export const PictoShip = ({ className = "h-9 w-9" }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} {...base} strokeWidth={2.2}>
    <path d="M16 3c5 3 7 8 7 14l-3 4h-8l-3-4c0-6 2-11 7-14Z" />
    <circle cx="16" cy="12" r="2.5" />
    <path d="M12 21l-3 7M20 21l3 7M16 21v6" />
  </svg>
);
