/* Icon set (stroke icons share 24x24 viewBox) */
const S = ({ children, w = 2.2, fill = "none", ...p }) => (
  <svg viewBox="0 0 24 24" fill={fill} stroke={fill === "none" ? "currentColor" : undefined} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>{children}</svg>
);

export const House = (p) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" aria-hidden="true" {...p}><path d="M5 27V13.5L16 5l11 8.5V27h-7.5v-8h-7v8z" /></svg>
);
export const ArrowUR = (p) => <S {...p}><path d="M7 17L17 7M8 7h9v9" /></S>;
export const ArrowR = (p) => <S {...p}><path d="M5 12h14M13 6l6 6-6 6" /></S>;
export const ArrowDown = (p) => <S {...p}><path d="M12 5v14M6 13l6 6 6-6" /></S>;
export const ChevL = (p) => <S {...p}><path d="M15 6l-6 6 6 6" /></S>;
export const ChevR = (p) => <S {...p}><path d="M9 6l6 6-6 6" /></S>;
export const Menu = (p) => <S w={2} {...p}><path d="M4 8h16M4 16h16" /></S>;
export const Close = (p) => <S w={2} {...p}><path d="M6 6l12 12M18 6L6 18" /></S>;
export const Plus = (p) => <S w={2.4} {...p}><path d="M12 5v14M5 12h14" /></S>;
export const X = (p) => <S w={2.6} {...p}><path d="M6 6l12 12M18 6L6 18" /></S>;
export const Search = (p) => <S {...p}><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></S>;
export const Sliders = (p) => <S w={2} {...p}><path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></S>;
export const Pin = (p) => <S w={2} {...p}><path d="M12 21s7-6 7-11.5a7 7 0 1 0-14 0C5 15 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></S>;
export const Bed = (p) => <S w={1.8} {...p}><path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 15h18M6 10V7a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v3" /></S>;
export const Bath = (p) => <S w={1.8} {...p}><path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM6 12V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2" /></S>;
export const Area = (p) => <S w={1.8} {...p}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></S>;
export const Heart = (p) => <S w={2} {...p}><path d="M12 20s-7.2-4.4-9.1-8.9C1.6 8 3.6 4.5 7.2 4.5c2 0 3.5 1 4.8 2.8 1.3-1.8 2.8-2.8 4.8-2.8 3.6 0 5.6 3.5 4.3 6.6C19.2 15.6 12 20 12 20z" /></S>;
export const HeartFill = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M12 21s-7.5-4.6-9.6-9.3C1 8.4 3.1 4.5 7 4.5c2.1 0 3.6 1.1 5 3 1.4-1.9 2.9-3 5-3 3.9 0 6 3.9 4.6 7.2C19.5 16.4 12 21 12 21z" /></svg>
);
export const Spark = (p) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" /></svg>;
export const Star = (p) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" /></svg>;
export const Play = (p) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg>;
export const Pause = (p) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>;
export const Phone = (p) => <S w={2} {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></S>;
export const Video = (p) => <S w={2} {...p}><rect x="3" y="6" width="13" height="12" rx="3" /><path d="M16 10l5-3v10l-5-3" /></S>;
export const User = (p) => <S w={2} {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></S>;
export const Calendar = (p) => <S w={2} {...p}><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></S>;
export const Trend = (p) => <S w={2} {...p}><path d="M3 12l3-3 4 4 8-8 3 3" /><path d="M15 5h6v6" /></S>;
export const Check = (p) => <S w={2} {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></S>;
export const Mail = (p) => <S w={2} {...p}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M4 7l8 6 8-6" /></S>;

/* 36px value icons */
const V = ({ children }) => <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{children}</svg>;
export const Gem = () => <V><path d="M9 6h18l6 8-15 17L3 14z" /><path d="M3 14h30M13 6l-3 8 8 17 8-17-3-8" /></V>;
export const PinBig = () => <V><path d="M18 33s11-9.4 11-18a11 11 0 1 0-22 0c0 8.6 11 18 11 18z" /><circle cx="18" cy="15" r="4" /></V>;
export const Hands = () => <V><path d="M3 17l7-7 5 3 4-3 4 1 10 6" /><path d="M33 17l-5 6-6-5M10 10l-7 7 6 6M14 24l3 3c1 1 2.5 1 3.4 0M17 21l4 4c1 1 2.5 1 3.4 0l3.6-3.4" /></V>;
export const Key = () => <V><circle cx="12" cy="18" r="7" /><path d="M19 18h14M28 18v5M33 18v4" /><circle cx="12" cy="18" r="2" /></V>;

/* Social */
export const Instagram = (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" /></svg>;
export const LinkedIn = (p) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M4.5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3 9h3v12H3zM9 9h3v1.7c.5-1 1.8-2 3.7-2 3.4 0 4.3 2.2 4.3 5.2V21h-3v-6.4c0-1.6-.3-3-2.1-3S12 13 12 14.6V21H9z" /></svg>;
export const YouTube = (p) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.5 12 5.5 12 5.5s-6 0-7.9.6A3 3 0 0 0 2 8.2 31 31 0 0 0 1.5 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.6 7.9.6 7.9.6s6 0 7.9-.6a3 3 0 0 0 2.1-2.1c.4-1.2.5-2.5.5-3.8s-.1-2.6-.5-3.8zM10 15V9l5.2 3z" /></svg>;
export const XLogo = (p) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" /></svg>;
