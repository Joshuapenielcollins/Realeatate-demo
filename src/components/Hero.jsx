import { useContext, useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { HOMES, NAV } from "../data.js";
import { clip, useShape, reduceMotion } from "../hooks.js";
import { Logo, MenuButton, MenuCtx, Pill } from "./Layout.jsx";
import * as I from "./Icons.jsx";

/* ---------- Search model (shared by Home and Properties) ---------- */
export const EMPTY_SEARCH = { mode: "rent", city: "", type: "", price: "", beds: 0, wf: false };
export const PRICES = {
  rent: [["", "Any rent"], ["lt40k", "Under $40K /mo"], ["ge40k", "$40K /mo and up"]],
  buy: [["", "Any price"], ["lt5m", "Under $5M"], ["5to10m", "$5M to $10M"], ["ge10m", "$10M and up"]],
};
const priceOk = (h, p) => ({
  "": true, lt40k: h.price < 40000, ge40k: h.price >= 40000,
  lt5m: h.price < 5e6, "5to10m": h.price >= 5e6 && h.price < 1e7, ge10m: h.price >= 1e7,
})[p] ?? true;
export const matchSearch = (h, s) =>
  h.mode === s.mode && (!s.city || h.city === s.city) && (!s.type || h.t === s.type) &&
  priceOk(h, s.price) && h.beds >= s.beds && (!s.wf || h.wf);

export const searchToQuery = (s) => {
  const q = new URLSearchParams({ mode: s.mode });
  if (s.city) q.set("city", s.city);
  if (s.type) q.set("type", s.type);
  if (s.price) q.set("price", s.price);
  if (s.beds) q.set("beds", s.beds);
  if (s.wf) q.set("wf", "1");
  return q.toString();
};
export const queryToSearch = (q) => ({
  mode: q.get("mode") === "buy" ? "buy" : "rent",
  city: q.get("city") || "", type: q.get("type") || "", price: q.get("price") || "",
  beds: +(q.get("beds") || 0), wf: q.get("wf") === "1",
});

/* ---------- Rent / Buy toggle + search bar (sits in the hero's bottom-left cut-out) ---------- */
export function SearchBar({ value, onChange, onSubmit }) {
  const [pop, setPop] = useState(false);
  const popRef = useRef(null);
  const set = (patch) => onChange({ ...value, ...patch });
  const count = HOMES.filter((h) => matchSearch(h, value)).length;
  const label = `Show ${count} home${count === 1 ? "" : "s"}`;

  useEffect(() => {
    if (!pop) return;
    const close = (e) => { if (!popRef.current?.parentElement.contains(e.target)) setPop(false); };
    const esc = (e) => e.key === "Escape" && setPop(false);
    document.addEventListener("click", close);
    addEventListener("keydown", esc);
    return () => { document.removeEventListener("click", close); removeEventListener("keydown", esc); };
  }, [pop]);

  return (
    <>
      <div className={`tog${value.mode === "buy" ? " buy" : ""}`} role="group" aria-label="Rent or buy">
        <span className="th" />
        {["rent", "buy"].map((m) => (
          <button key={m} type="button" className={value.mode === m ? "on" : ""} aria-pressed={value.mode === m}
            onClick={() => set({ mode: m, price: "" })}>{m.toUpperCase()}</button>
        ))}
      </div>
      <form className="srch" autoComplete="off" onSubmit={(e) => { e.preventDefault(); setPop(false); onSubmit(value); }}>
        <div className="fld"><label htmlFor="sLoc">Location</label>
          <select id="sLoc" value={value.city} onChange={(e) => set({ city: e.target.value })}>
            <option value="">All five cities</option>
            {["Miami", "Palm Beach", "Austin", "Malibu", "Aspen"].map((c) => <option key={c}>{c}</option>)}
          </select></div>
        <div className="fld"><label htmlFor="sType">Type</label>
          <select id="sType" value={value.type} onChange={(e) => set({ type: e.target.value })}>
            <option value="">Any type</option><option value="villa">Villa</option><option value="penthouse">Penthouse</option>
            <option value="estate">Estate</option><option value="modern">Modern home</option>
          </select></div>
        <div className="fld"><label htmlFor="sPr">Price Range</label>
          <select id="sPr" value={value.price} onChange={(e) => set({ price: e.target.value })}>
            {PRICES[value.mode].map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select></div>
        <div className="sbtns">
          <button className="rb dk" type="submit" aria-label={`Search, ${count} homes`}><I.Search /></button>
          <button className="sgo" type="submit"><I.Search /><span>{label}</span></button>
          <button className="rb dk" type="button" aria-label="More filters" aria-expanded={pop} onClick={(e) => { e.stopPropagation(); setPop(!pop); }}><I.Sliders /></button>
        </div>
        <div className={`fpop${pop ? " on" : ""}`} ref={popRef}>
          <h5>Bedrooms</h5>
          <div className="chips">
            {[0, 3, 4, 5, 6].map((b) => <button key={b} type="button" className={`chip${value.beds === b ? " on" : ""}`} onClick={() => set({ beds: b })}>{b ? `${b}+` : "Any"}</button>)}
          </div>
          <div className="row">Waterfront or ocean view only <button type="button" className="sw" aria-pressed={value.wf} aria-label="Waterfront only" onClick={() => set({ wf: !value.wf })} /></div>
          <p className="fcount">{label}</p>
        </div>
      </form>
    </>
  );
}

/* ---------- Shaped hero frame ----------
   The photo panel has notches cut from its top (for the logo and the call to action)
   and, when a search bar is present, steps cut from its bottom-left corner. */
export default function HeroFrame({ bg = "/assets/hero.jpg", variant = "home", search, children }) {
  const heroRef = useRef(null), hphRef = useRef(null), bgRef = useRef(null);
  const openMenu = useContext(MenuCtx);

  useShape(() => {
    const hero = heroRef.current, hph = hphRef.current;
    if (!hero || !hph) return;
    const W = hph.offsetWidth, H = hph.offsetHeight;
    const logo = hero.querySelector(".hlogo"), cta = hero.querySelector(".hcta");
    const tog = hero.querySelector(".tog"), srch = hero.querySelector(".srch");
    const T = 66;
    const logoR = logo.offsetLeft + logo.offsetWidth, ctaL = cta.offsetLeft;
    let pts, radii;
    if (ctaL - 124 - (logoR + 116) > 60) {
      pts = [[0, T], [logoR + 62, T], [logoR + 116, 0], [ctaL - 124, 0], [ctaL - 70, T], [W, T], [W, H]];
      radii = [34, 26, 26, 26, 26, 34, 34];
    } else {
      pts = [[0, T], [W, T], [W, H]];
      radii = [28, 28, 28];
    }
    if (srch && getComputedStyle(srch).position === "absolute") {
      const sR = srch.offsetLeft + srch.offsetWidth, sH = srch.offsetHeight;
      const tR = tog.offsetLeft + tog.offsetWidth, tH = tog.offsetHeight;
      const y1 = H - sH - 14, y2 = y1 - tH - 14;
      pts.push([sR + 132, H], [sR + 14, y1], [tR + 60, y1], [tR + 16, y2], [0, y2]);
      radii.push(26, 26, 26, 26, 34);
    } else {
      pts.push([0, H]);
      radii.push(34);
    }
    clip(hph, pts, radii);
  }, [variant, !!search]);

  useEffect(() => {
    const par = () => {
      if (reduceMotion() || !bgRef.current || scrollY > innerHeight * 1.2) return;
      bgRef.current.style.transform = `translate3d(0, ${scrollY * 0.18}px, 0) scale(1.02)`;
    };
    par();
    addEventListener("scroll", par, { passive: true });
    return () => removeEventListener("scroll", par);
  }, []);

  return (
    <div className="hwrap">
      <section className={`hero hero--${variant}${search ? " has-search" : ""}`} ref={heroRef} data-hero>
        <div className="hph shaped" ref={hphRef}>
          <div className="bg" ref={bgRef} style={{ backgroundImage: `url("${bg}")` }} />
          <div className="hin">{children}</div>
        </div>
        <Logo className="hlogo" />
        <nav className="hnav" aria-label="Main">
          <NavLink to="/" end>Home</NavLink>
          {NAV.filter((n) => n.to !== "/contact").map((n) => <NavLink key={n.to} to={n.to}>{n.label}</NavLink>)}
        </nav>
        <div className="hcta">
          <Pill to="/contact">Get in Touch</Pill>
          <MenuButton onOpen={openMenu} />
        </div>
        {search}
      </section>
    </div>
  );
}

/* Title block used inside the hero on inner pages */
export function PageTitle({ chip, title, sub, children }) {
  return (
    <div className="ptitle">
      {chip && <span className="hchip reveal"><b>{chip[0]}</b> <span className="cl">{chip[1]}</span></span>}
      <h1 className="reveal" style={{ "--d": ".08s" }}>{title}</h1>
      {sub && <p className="reveal" style={{ "--d": ".16s" }}>{sub}</p>}
      {children}
    </div>
  );
}
