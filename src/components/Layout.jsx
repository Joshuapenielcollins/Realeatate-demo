import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { BRAND, NAV } from "../data.js";
import { useReveal, reduceMotion } from "../hooks.js";
import * as I from "./Icons.jsx";

/* ---------- Saved homes (shared across pages, kept for the session) ---------- */
const SavedCtx = createContext(null);
export const useSaved = () => useContext(SavedCtx);
function SavedProvider({ children }) {
  const [saved, setSaved] = useState(() => {
    try { return new Set(JSON.parse(sessionStorage.getItem("marlowe-saved") || "[]")); } catch { return new Set(); }
  });
  const [bump, setBump] = useState(0);
  const toggle = (id) => setSaved((prev) => {
    const next = new Set(prev);
    next.has(id) ? next.delete(id) : next.add(id);
    sessionStorage.setItem("marlowe-saved", JSON.stringify([...next]));
    setBump((b) => b + 1);
    return next;
  });
  return <SavedCtx.Provider value={{ saved, toggle, bump }}>{children}</SavedCtx.Provider>;
}

/* ---------- Small shared pieces ---------- */
export function Logo({ as = "link", className = "", ...p }) {
  const inner = <><I.House /><span>{BRAND.name}<i>&nbsp;{BRAND.suffix}</i></span></>;
  return as === "span"
    ? <span className={`logo ${className}`} {...p}>{inner}</span>
    : <Link to="/" className={`logo ${className}`} aria-label={`${BRAND.name} ${BRAND.suffix} home`} {...p}>{inner}</Link>;
}

/* Label pill + round arrow, the site's main call to action */
export function Pill({ to, href, variant = "ac", children, icon = <I.ArrowUR />, className = "", ...p }) {
  const body = <><span className="t">{children}</span>{icon && <span className="c">{icon}</span>}</>;
  const cls = `pill ${variant} ${className}`;
  if (to) return <Link to={to} className={cls} {...p}>{body}</Link>;
  if (href) return <a href={href} className={cls} {...p}>{body}</a>;
  return <button type="button" className={cls} {...p}>{body}</button>;
}

export function MenuButton({ onOpen }) {
  return <button className="mbtn" type="button" aria-label="Open menu" onClick={onOpen}><I.Menu /></button>;
}

/* ---------- Fixed header (slides in after the page hero) ---------- */
function FixedHeader({ onMenu }) {
  const [on, setOn] = useState(false);
  const { saved, bump } = useSaved();
  const savedRef = useRef(null);
  useEffect(() => {
    const check = () => {
      const hero = document.querySelector("[data-hero]");
      setOn(scrollY > (hero ? hero.offsetHeight - 80 : 120));
    };
    check();
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, []);
  useEffect(() => {
    const el = savedRef.current;
    if (!el || !bump) return;
    el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
  }, [bump]);
  return (
    <header className={`fx${on ? " on" : ""}`} aria-label="Site header">
      <Logo />
      <nav>{NAV.map((n) => <NavLink key={n.to} to={n.to}>{n.label}</NavLink>)}</nav>
      <div className="r">
        <Link className="saved" ref={savedRef} to="/properties?saved=1" aria-label={`Saved homes: ${saved.size}`}><I.HeartFill /><span>{saved.size}</span></Link>
        <Pill to="/contact" icon={null}>Get in Touch</Pill>
        <MenuButton onOpen={onMenu} />
      </div>
    </header>
  );
}

/* ---------- Mobile menu sheet ---------- */
function Sheet({ open, onClose }) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e) => e.key === "Escape" && onClose();
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open, onClose]);
  return (
    <div className={`sheet${open ? " on" : ""}`} aria-hidden={!open} inert={!open}>
      <div className="top">
        <Logo as="span" />
        <button className="x" type="button" aria-label="Close menu" onClick={onClose}><I.Close /></button>
      </div>
      <nav>
        <Link to="/" onClick={onClose}>Home <span>00</span></Link>
        {NAV.map((n, i) => <Link key={n.to} to={n.to} onClick={onClose}>{n.label} <span>{String(i + 1).padStart(2, "0")}</span></Link>)}
      </nav>
      <div className="bot">
        <small>{BRAND.hours}</small>
        <a className="ph" href={BRAND.phoneHref}>{BRAND.phone}</a>
        <Pill to="/contact" onClick={onClose}>Get in Touch</Pill>
      </div>
    </div>
  );
}

/* ---------- Footer: video call to action, link panel, big wordmark ---------- */
function Footer() {
  const [msg, setMsg] = useState("");
  const houseRef = useRef(null), fwmRef = useRef(null), wmRef = useRef(null);

  useEffect(() => {
    const fit = () => {
      const wm = wmRef.current, box = fwmRef.current;
      if (!wm || !box) return;
      wm.style.fontSize = "100px";
      wm.style.fontSize = (100 * (box.clientWidth - 40)) / wm.scrollWidth + "px";
    };
    const par = () => {
      if (reduceMotion() || !fwmRef.current) return;
      const r = fwmRef.current.getBoundingClientRect();
      if (r.top < innerHeight) houseRef.current.style.transform = `translate3d(0, ${Math.min(70, Math.max(0, (r.top - innerHeight * 0.4) * 0.12))}px, 0)`;
    };
    fit(); par();
    document.fonts?.ready.then(fit);
    addEventListener("resize", fit);
    addEventListener("scroll", par, { passive: true });
    return () => { removeEventListener("resize", fit); removeEventListener("scroll", par); };
  }, []);

  return (
    <footer className="foot" id="contact-cta">
      <div className="cta">
        <video src="/assets/cta.mp4" poster="/assets/cta-poster.jpg" muted loop playsInline autoPlay preload="metadata" />
        <span className="k reveal">get started</span>
        <h2 className="reveal">Your next address starts with <em className="s">one call</em></h2>
        <p className="reveal">Tell us the city, the budget and the must haves. You get a private short list within 48 hours.</p>
        <div className="acts reveal">
          <Pill to="/properties" variant="wt">Find a Home</Pill>
          <a className="ph" href={BRAND.phoneHref}><I.Phone />{BRAND.phone}</a>
        </div>
      </div>
      <div className="fpanel reveal">
        <div className="about">
          <Logo as="span" />
          <p>Boutique luxury brokerage. Miami, Palm Beach, Austin, Malibu and Aspen. New private listings every Thursday.</p>
          <form className="nl" onSubmit={(e) => { e.preventDefault(); const v = e.currentTarget.email.value; setMsg(`Thanks. New listings go to ${v} every Thursday.`); e.currentTarget.reset(); }}>
            <input type="email" name="email" placeholder="Your email" aria-label="Email for new listings" required />
            <button type="submit">Get listings</button>
          </form>
          <p className="nlok" role="status">{msg}</p>
          <div className="soc">
            <a href="#" aria-label="Instagram"><I.Instagram /></a><a href="#" aria-label="LinkedIn"><I.LinkedIn /></a>
            <a href="#" aria-label="YouTube"><I.YouTube /></a><a href="#" aria-label="X"><I.XLogo /></a>
          </div>
        </div>
        <div className="fcol"><h5>Explore</h5><Link to="/properties">Featured homes</Link><Link to="/neighbourhoods">Browse by city</Link><Link to="/properties?mode=rent">Seasonal leases</Link><Link to="/properties/dume">Live tours</Link></div>
        <div className="fcol"><h5>Company</h5><Link to="/about">About us</Link><Link to="/about#team">Our agents</Link><Link to="/contact?topic=selling">Sell with Marlowe</Link><Link to="/mortgage">Mortgage estimate</Link></div>
        <div className="fcol"><h5>Office</h5><p className="addr">{BRAND.address[0]}<br />{BRAND.address[1]}<br /><a href={BRAND.phoneHref}>{BRAND.phone}</a><a href={`mailto:${BRAND.email}`}>{BRAND.email}</a></p></div>
      </div>
      <div className="fbot"><span>© {new Date().getFullYear()} {BRAND.name} {BRAND.suffix}. Licensed real estate broker in FL, TX, CA and CO.</span><nav><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms</Link><Link to="/fair-housing">Fair Housing</Link></nav><a className="elvtera" href="https://elvtera.com" target="_blank" rel="noopener noreferrer">Built by Elvtera</a></div>
      <div className="fwm" ref={fwmRef}>
        <div className="wm" ref={wmRef} aria-hidden="true">{BRAND.wordmark}</div>
        <div className="house" ref={houseRef}><img src="/assets/footer-houses.webp" alt="" loading="lazy" /></div>
      </div>
    </footer>
  );
}

/* ---------- Page shell ---------- */
export const MenuCtx = createContext(() => {});
export default function Layout() {
  const [menu, setMenu] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const titles = { "/": "Luxury homes in Miami, Palm Beach, Austin, Malibu and Aspen", "/properties": "Properties", "/neighbourhoods": "Neighbourhoods", "/about": "About us", "/mortgage": "Mortgage calculator", "/contact": "Contact", "/privacy": "Privacy policy", "/terms": "Terms of use", "/fair-housing": "Fair housing" };
    if (titles[pathname]) document.title = `${pathname === "/" ? "Marlowe Estates · " : ""}${titles[pathname]}${pathname === "/" ? "" : " · Marlowe Estates"}`;
  }, [pathname]);
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" }), 60);
      return () => clearTimeout(t);
    }
    scrollTo(0, 0);
  }, [pathname, hash]);
  useReveal([pathname]);
  return (
    <SavedProvider>
      <MenuCtx.Provider value={() => setMenu(true)}>
        <FixedHeader onMenu={() => setMenu(true)} />
        <Sheet open={menu} onClose={() => setMenu(false)} />
        <main id="main"><Outlet /></main>
        <Footer />
      </MenuCtx.Provider>
    </SavedProvider>
  );
}
