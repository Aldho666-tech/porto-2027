const base = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true };

export const ArrowUpRight = (p) => (
  <svg {...base} {...p}>
    <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowLeft = (p) => (
  <svg {...base} {...p}>
    <path d="M19 12H5m6-6-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowRight = (p) => (
  <svg {...base} {...p}>
    <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Play = (p) => (
  <svg {...base} {...p}>
    <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" />
  </svg>
);

export const Check = (p) => (
  <svg {...base} {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Close = (p) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const Instagram = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5.5" stroke="currentColor" strokeWidth="2" />
    <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="2" />
    <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
  </svg>
);

export const TikTok = (p) => (
  <svg {...base} {...p}>
    <path
      fill="currentColor"
      d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z"
    />
  </svg>
);

export const YouTube = (p) => (
  <svg {...base} {...p}>
    <rect x="2" y="5" width="20" height="14" rx="4.5" fill="currentColor" />
    <path d="M10 9v6l5.2-3L10 9Z" fill="#fff" />
  </svg>
);

export const Meta = (p) => (
  <svg {...base} {...p}>
    <path
      d="M6.5 7.5C4 7.5 2.5 10.5 2.5 13c0 2 1 3.5 2.7 3.5 2.3 0 3.8-3.4 5.3-6l1.5-2.3m0 0C13.3 6.5 14.5 7.5 15.8 7.5c2.6 0 5.7 2.8 5.7 6 0 1.8-1 3-2.6 3-2.4 0-4-3.6-5.5-6.2L12 8.2Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Google = (p) => (
  <svg {...base} {...p}>
    <path d="M20.5 12.2c0-.6-.1-1.2-.2-1.7H12v3.3h4.8a4.1 4.1 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.6-3.9 2.6-6.5Z" fill="currentColor" />
    <path d="M12 21c2.4 0 4.5-.8 5.9-2.2l-2.9-2.2c-.8.5-1.8.9-3 .9-2.3 0-4.3-1.6-5-3.7H4v2.3A9 9 0 0 0 12 21Z" fill="currentColor" opacity=".75" />
    <path d="M7 13.8a5.4 5.4 0 0 1 0-3.5V8H4a9 9 0 0 0 0 8.1l3-2.3Z" fill="currentColor" opacity=".5" />
    <path d="M12 6.6c1.3 0 2.5.5 3.4 1.3l2.6-2.6A9 9 0 0 0 4 8l3 2.3c.7-2.1 2.7-3.7 5-3.7Z" fill="currentColor" opacity=".85" />
  </svg>
);

export const Code = (p) => (
  <svg {...base} {...p}>
    <path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Film = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="2" />
    <path d="M7 4v16M17 4v16M3 9h4m10 0h4M3 15h4m10 0h4" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const Chart = (p) => (
  <svg {...base} {...p}>
    <path d="M4 20V10m6 10V4m6 16v-7m5 7H3" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const Sparkle = (p) => (
  <svg {...base} {...p}>
    <path d="M12 2.5 14 10l7.5 2-7.5 2-2 7.5-2-7.5L2.5 12 10 10l2-7.5Z" fill="currentColor" />
  </svg>
);

export const LinkedIn = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" />
    <path d="M8 10.5V16M8 7.8v.1M11.5 16v-3.2c0-1.4.9-2.3 2-2.3s1.9.8 1.9 2.3V16M11.5 10.5V16" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

export const WhatsApp = (p) => (
  <svg {...base} {...p}>
    <path d="M4 20l1.2-3.8A8 8 0 1 1 8 19l-4 1Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
    <path d="M9.2 8.6c.2-.4.5-.4.7-.4h.5c.2 0 .4.1.5.4l.6 1.4c.1.2 0 .4-.1.6l-.4.5c-.1.1-.1.3 0 .5.6 1 1.4 1.8 2.4 2.3.2.1.4.1.5 0l.6-.6c.2-.2.4-.2.6-.1l1.3.6c.3.1.4.3.4.5v.5c0 .3-.1.6-.4.8-.6.4-1.4.6-2.2.4-2.4-.6-4.6-2.8-5.2-5.2-.2-.8 0-1.4.2-1.7Z" fill="currentColor" />
  </svg>
);

export const Download = (p) => (
  <svg {...base} {...p}>
    <path d="M12 4v11m-5-5 5 5 5-5M5 20h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const iconMap = {
  linkedin: LinkedIn,
  whatsapp: WhatsApp,
  download: Download,
  instagram: Instagram,
  tiktok: TikTok,
  youtube: YouTube,
  meta: Meta,
  google: Google,
  code: Code,
  film: Film,
  chart: Chart,
  sparkle: Sparkle,
};

export function Icon({ name, ...p }) {
  const C = iconMap[name] ?? Sparkle;
  return <C {...p} />;
}
