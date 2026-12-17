import type { ReactNode } from "react";

/** The ZaidOS mark: ز, the first letter of Zaid in Arabic. */
export function Logo({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path className="logo-stroke" d="M30 18C36 29 31 40 13 40" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <circle cx="28" cy="7.5" r="4" fill="currentColor" />
    </svg>
  );
}

const glyphs: Record<string, ReactNode> = {
  about: <><circle cx="12" cy="8.5" r="3.6" /><path d="M5 20c.6-4 3.4-6 7-6s6.4 2 7 6" /></>,
  projects: <path d="M3.5 18.5v-13h6l2 2.5h9v10.5z" />,
  experience: <><path d="M7 4v16" /><circle cx="7" cy="7" r="1.6" /><circle cx="7" cy="16" r="1.6" /><path d="M12 7h8M12 16h6" /></>,
  skills: <path d="M3 13h4l2.5-7 4 12 2.5-5h5" />,
  resume: <><path d="M6 3.5h8l4 4v13H6z" /><path d="M9 11h6M9 14h6M9 17h3.5" /></>,
  contact: <><path d="M3.5 6h17v12h-17z" /><path d="m4 7 8 6 8-6" /></>,
  terminal: <path d="m5 7 5 5-5 5M12.5 17.5H19" />,
  settings: <><path d="M4 8h9M17 8h3M4 16h3M11 16h9" /><circle cx="15" cy="8" r="2" /><circle cx="9" cy="16" r="2" /></>,
  project: <><path d="M6 3.5h8l4 4v13H6z" /><path d="m10 11-2 2.5 2 2.5M14 11l2 2.5-2 2.5" /></>,
  folder: <path d="M3.5 18.5v-13h6l2 2.5h9v10.5z" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  min: <path d="M5 17h14" />,
  max: <path d="M5.5 5.5h13v13h-13z" />,
  restore: <path d="M5 9h10v10H5zM9 9V5h10v10h-4" />,
  back: <path d="m14.5 5-7 7 7 7" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" /></>,
  moon: <path d="M19.5 14A8 8 0 0 1 10 4.5 8 8 0 1 0 19.5 14z" />,
  doc: <><path d="M6 3.5h8l4 4v13H6z" /><path d="M9 11h6M9 14h6M9 17h3.5" /></>,
};

export function Glyph({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {glyphs[name]}
    </svg>
  );
}

export function AppIcon({ name, size = 48 }: { name: string; size?: number }) {
  return (
    <span className={`app-icon app-icon-${name}`} style={{ width: size, height: size }} aria-hidden="true">
      <Glyph name={name} size={Math.round(size * 0.58)} />
    </span>
  );
}

/** Hooded coder with a glass of çay. Swap for a drawing of you any time. */
export function Avatar() {
  return (
    <svg className="avatar" viewBox="0 0 160 160" role="img" aria-label="Illustration of a coder in a hoodie behind a laptop, with a glass of tea">
      <rect width="160" height="160" rx="18" fill="#17355c" />
      <path d="M0 96h22V78h20v12h22V70h26v20h22V76h24v16h24v68H0z" fill="#10294a" />
      <path fill="#ffc76b" d="M8 104h5v7H8zM28 86h5v7h-5zM122 84h5v7h-5zM144 100h5v7h-5zM72 78h5v7h-5z" />
      <path d="M26 160c0-32 14-46 26-52-8-44 8-74 29-74s37 30 29 74c12 6 26 20 26 52z" fill="#1c9c90" />
      <path d="M57 88c0-24 10-38 24-38s24 14 24 38c0 18-10 28-24 28S57 106 57 88z" fill="#0c2340" />
      <path d="M62 90c0-19 7-30 19-30s19 11 19 30c0 14-8 22-19 22s-19-8-19-22z" fill="#e3ac84" />
      <path d="M62 84c2-16 9-24 19-24s17 8 19 24c-8-2-12-8-14-12-5 7-14 11-24 12z" fill="#2a1d1a" />
      <g fill="none" stroke="#14243b" strokeWidth="2.5" strokeLinecap="round"><circle cx="72.5" cy="89" r="6" /><circle cx="90" cy="89" r="6" /><path d="M78.5 89h5.5M76 102c3 3 8 3 11-1" /></g>
      <circle cx="73" cy="89.5" r="1.8" fill="#14243b" /><circle cx="90" cy="89.5" r="1.8" fill="#14243b" />
      <path d="M42 120h78l6 40H36z" fill="#dfe8f2" />
      <g transform="translate(68 126) scale(.52)" color="#0a7468"><path d="M30 18C36 29 31 40 13 40" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" /><circle cx="28" cy="7.5" r="4" fill="currentColor" /></g>
      <path d="M132 130h18c-1 6-4 7-4 11s3 5 3 13h-16c0-8 3-9 3-13s-3-5-4-11z" fill="#c9502d" /><path d="M128 155h26v4h-26z" fill="#f3ead2" />
      <path d="M138 124c-3-4 3-6 0-11M145 124c-3-4 3-6 0-11" stroke="#f3ead2" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}
