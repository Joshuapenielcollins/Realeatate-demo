import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AGENTS, CATEGORIES, CITIES, HOMES, STORIES, money, telHref } from "../data.js";
import { notch, useShape, reduceMotion } from "../hooks.js";
import { Pill, useSaved } from "./Layout.jsx";
import * as I from "./Icons.jsx";

export const priceLabel = (h) => h.mode === "rent" ? <>{money(h.price)} <small>/mo</small></> : money(h.price);

/* ---------- Section heading: small accent label + large heading ---------- */
export function SHead({ k, children, right, className = "" }) {
  return (
    <div className={`shead ${className}`}>
      <div className="reveal">{k && <span className="k">{k}</span>}<h2>{children}</h2></div>
      {right && <div className="reveal">{right}</div>}
    </div>
  );
}

/* ---------- Scrolling city marquee ---------- */
export function Marquee() {
  const seq = (
    <>Miami<I.Spark /><em>Palm Beach</em><I.Spark />Austin<I.Spark /><em>Malibu</em><I.Spark />Aspen<I.Spark /><em>412 private homes</em><I.Spark /></>
  );
  return <div className="mq" aria-hidden="true"><div className="tr"><span>{seq}{seq}</span><span>{seq}{seq}</span></div></div>;
}

/* ---------- Category carousel ---------- */
export function Categories() {
  const row = useRef(null);
  const [st, setSt] = useState({ w: 100, x: 0, start: true, end: false });
  const update = () => {
    const r = row.current;
    if (!r) return;
    const max = r.scrollWidth - r.clientWidth, vis = r.clientWidth / r.scrollWidth;
    const frac = max > 0 ? r.scrollLeft / max : 0;
    setSt({ w: vis * 100, x: frac * ((1 - vis) / vis) * 100, start: r.scrollLeft <= 2, end: r.scrollLeft >= max - 2 });
  };
  useShape(update, []);
  const step = (d) => row.current.scrollBy({ left: d * (row.current.firstElementChild.offsetWidth + 28), behavior: "smooth" });
  const catHref = (c) => {
    const q = new URLSearchParams();
    if (c.type) q.set("type", c.type);
    if (c.wf) q.set("wf", "1");
    return `/properties${q.toString() ? "?" + q : ""}`;
  };
  return (
    <section className="sec" id="cats">
      <div className="wrap">
        <SHead k="browse by category" right={
          <div className="arrs">
            <button className="rb lt" type="button" aria-label="Previous categories" disabled={st.start} onClick={() => step(-1)}><I.ChevL /></button>
            <button className="rb dk" type="button" aria-label="Next categories" disabled={st.end} onClick={() => step(1)}><I.ChevR /></button>
          </div>
        }>Start with the way <em className="s">you live</em></SHead>
        <div className="cats reveal" ref={row} onScroll={update}>
          {CATEGORIES.map((c, i) => (
            <Link className="cat" to={catHref(c)} key={c.title}>
              <div className="ci"><div className="im"><img src={c.img} alt={c.alt} loading="lazy" /></div><span className="plus"><I.Plus /></span><span className="cnt">{c.count}</span></div>
              <h3>{c.title}</h3><p>{c.sub}</p>
            </Link>
          ))}
        </div>
        <div className="prog"><i style={{ width: st.w + "%", transform: `translateX(${st.x}%)` }} /></div>
      </div>
    </section>
  );
}

/* ---------- Destination grid ---------- */
export function CitiesGrid({ intro = true }) {
  const card = (c, cls = "", d = 0) => (
    <Link className={`dc ${cls} reveal`} style={{ "--d": `${d}s` }} to={`/neighbourhoods#${c.id.toLowerCase().replace(/\s+/g, "-")}`} key={c.id}>
      <img src={c.img} alt={`${c.id}, ${c.state}`} loading="lazy" />
      <div className="tp"><span className="np">{c.count}+ Properties</span><span className="go"><I.ArrowUR /></span></div>
      <div className="bt">
        <h3>{c.id}{(cls === "big" || cls === "wide") && <>, <em>{c.state}</em></>}</h3>
        <p>{c.blurb}</p>
        {(cls === "big" || cls === "wide") && <div className="mini">{c.areas.map((a) => <span key={a}>{a}</span>)}</div>}
      </div>
    </Link>
  );
  const [miami, palm, malibu, austin, aspen] = CITIES;
  return (
    <div className="dgrid">
      {card(miami, "big")}
      {intro ? (
        <div className="dintro reveal">
          <span className="k">browse by destination</span>
          <h2>Five cities, one <em className="s">trusted</em> address book</h2>
          <p className="lead">From Atlantic waterfront to Rocky Mountain ski access. Every market has a local Marlowe agent who lives there.</p>
          <div><Pill to="/neighbourhoods">Explore All Locations</Pill></div>
        </div>
      ) : <div className="dintro dintro--empty" />}
      {card(palm)}
      {card(malibu, "", 0.08)}
      {card(austin, "wide")}
      {card(aspen, "", 0.08)}
    </div>
  );
}

/* ---------- Listing card (white panel with the "Book a tour" notch) ---------- */
export function ListingCard({ h, d = 0 }) {
  const { saved, toggle } = useSaved();
  const ref = useRef(null);
  useShape(() => {
    const el = ref.current;
    if (!el) return;
    const pill = el.querySelector(".pill");
    notch(el.querySelector(".sh"), "br", pill.offsetWidth + 32, pill.offsetHeight + 10, 46, 26, 20);
  }, []);
  const isSaved = saved.has(h.id);
  return (
    <article className="lc reveal" style={{ "--d": `${d}s` }} ref={ref}>
      <div className="sh shaped" />
      <div className="in">
        <div className="im">
          <Link to={`/properties/${h.id}`} tabIndex={-1} aria-hidden="true"><img src={h.img} alt="" loading="lazy" /></Link>
          <span className="tag"><I.Spark />{h.tag}</span>
          <button className="fav" type="button" aria-label={`Save ${h.name}`} aria-pressed={isSaved} onClick={() => toggle(h.id)}>
            {isSaved ? <I.HeartFill /> : <I.Heart />}
          </button>
        </div>
        <div className="tx">
          <div className="r1"><span className="ty">{h.ty}</span><span className={`md ${h.mode}`}>{h.mode === "rent" ? "For Rent" : "For Sale"}</span></div>
          <h3><Link to={`/properties/${h.id}`}>{h.name}</Link></h3>
          <div className="loc"><I.Pin />{h.loc}</div>
          <div className="specs"><span><i><I.Bed /></i>{h.beds} Beds</span><span><i><I.Bath /></i>{h.baths} Baths</span><span><i><I.Area /></i>{h.sqft} sqft</span></div>
          <div className="pr">{priceLabel(h)}</div>
        </div>
      </div>
      <Pill to={`/properties/${h.id}#tour`} variant="nb">Book a tour</Pill>
    </article>
  );
}

/* ---------- About statement: words light up as you scroll ---------- */
const WORDS = "A home is more than an address".split(" ");
const WORDS2 = "It is the setting for your ambitions,".split(" ");
export function Statement() {
  const ref = useRef(null);
  const total = WORDS.length + WORDS2.length;
  const [lit, setLit] = useState(0);
  useEffect(() => {
    const on = () => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35)));
      setLit(Math.round(p * total));
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, [total]);
  const w = (word, i) => <span key={i}><span className={`w${i < lit ? " on" : ""}`}>{word}</span> </span>;
  return (
    <div className="stmt">
      <span className="k reveal">about us</span>
      <h2 ref={ref}>
        <span className="lt">{WORDS.map((x, i) => w(x, i))}<span className="ipill" style={{ backgroundImage: "url(/assets/about-1.jpg)" }} /><span className={`w${WORDS.length < lit ? " on" : ""}`}>.</span> {WORDS2.map((x, i) => w(x, i + WORDS.length))}</span>{" "}
        <span className="g"><span className="hl">the backdrop <span className="ipill" style={{ backgroundImage: "url(/assets/about-2.jpg)" }} /> to your everyday life, and an investment in what comes <span style={{ whiteSpace: "nowrap" }}>next <span className="ipill" style={{ backgroundImage: "url(/assets/about-3.jpg)" }} />.</span></span></span>
      </h2>
      <p className="sub reveal">Founded in Miami in 2009. Fourteen agents, five markets, one rule: we only list homes we would buy ourselves.</p>
    </div>
  );
}

export function Values() {
  const v = [
    [<I.Gem />, "Curated Listings", "We walked 1,240 homes last year and listed 412. The rest did not make the cut.", "33% acceptance rate"],
    [<I.PinBig />, "Prime Locations", "Agents who live in the neighborhoods they sell, from Coconut Grove to Red Mountain.", "5 cities, 23 neighborhoods"],
    [<I.Hands />, "Private Guidance", "One agent from first call to keys. Comps, inspections, closing, all in one thread.", "Reply within 15 minutes"],
    [<I.Key />, "Off Market Access", "About a third of what we sell never appears on public portals. Clients see it first.", "29% sold off market"],
  ];
  return (
    <div className="vals">
      {v.map(([icon, h, p, b], i) => (
        <div className="val reveal" style={{ "--d": `${i * 0.08}s` }} key={h}>{icon}<h4>{h}</h4><p>{p}</p><b>{b}</b></div>
      ))}
    </div>
  );
}

/* ---------- Live tour: video panel + booking card ---------- */
function nextDays() {
  const out = [], d = new Date();
  d.setDate(d.getDate() + 1);
  while (out.length < 4) { if (d.getDay() !== 0) out.push(new Date(d)); d.setDate(d.getDate() + 1); }
  return out;
}
const TIMES = ["9:30 AM", "11:00 AM", "1:30 PM", "3:00 PM", "4:30 PM", "6:15 PM"];

export function Tour({ home = HOMES.find((h) => h.id === "dume"), heading = true }) {
  const box = useRef(null), vid = useRef(null);
  const [paused, setPaused] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const days = useMemo(nextDays, []);
  const [day, setDay] = useState(1), [time, setTime] = useState(1), [sent, setSent] = useState(false);
  useEffect(() => setSent(false), [day, time, home.id]);

  useShape(() => {
    const el = box.current;
    if (!el) return;
    const nb = el.querySelector(".nb");
    notch(el.querySelector(".sh"), "bl", nb.offsetWidth + 40, nb.offsetHeight + 14, 70, 34, 28);
  }, [home.id]);

  useEffect(() => {
    const v = vid.current;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !userPaused && !reduceMotion()) v.play().catch(() => {});
      else if (!e.isIntersecting) v.pause();
    }, { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, [userPaused]);

  const toggle = () => {
    const v = vid.current;
    if (v.paused) { setUserPaused(false); v.play().catch(() => {}); } else { setUserPaused(true); v.pause(); }
  };
  const d = days[day];

  return (
    <div className="tour" ref={box} id="tour">
      <div className="sh shaped">
        <video ref={vid} src="/assets/tour.mp4" poster="/assets/tour-poster.jpg" muted loop playsInline preload="metadata"
          onPlay={() => setPaused(false)} onPause={() => setPaused(true)} />
      </div>
      {heading && (
        <div className="tx reveal">
          <span className="k">private viewings</span>
          <h2>See it before you <em className="s">fly in</em></h2>
          <p>Live video walkthroughs with your agent on site. Ask to open closets, test water pressure, check the view at sunset.</p>
          <div className="ul"><span><I.Video />Live 4K walkthrough</span><span><I.User />Agent on site</span><span><I.Calendar />Same week slots</span></div>
        </div>
      )}
      <div className="nb">
        <button className="rb dk" type="button" aria-label={paused ? "Play video" : "Pause video"} onClick={toggle}>{paused ? <I.Play /> : <I.Pause />}</button>
        <p><b>{home.name}</b>Recorded tour · 4 min 12 s</p>
      </div>
      <div className="slot reveal">
        <div className="hd"><b>Book a live tour</b><span className="live">Agents online</span></div>
        <div className="home"><img src={home.img} alt="" width="58" height="58" /><div><b>{home.name}</b><span>{home.city} · {home.mode === "rent" ? `${money(home.price)} /mo` : money(home.price)}</span></div></div>
        <h6>Pick a day</h6>
        <div className="days">
          {days.map((x, i) => (
            <button type="button" key={i} className={i === day ? "on" : ""} aria-pressed={i === day} onClick={() => setDay(i)}>
              {x.toLocaleDateString("en-US", { weekday: "short" })}<b>{x.getDate()}</b>
            </button>
          ))}
        </div>
        <h6 style={{ marginTop: 14 }}>Pick a time (local)</h6>
        <div className="times">
          {TIMES.map((t, i) => (
            <button type="button" key={t} className={i === 0 ? "off" : i === time ? "on" : ""} disabled={i === 0} aria-pressed={i === time} onClick={() => setTime(i)}>{t}</button>
          ))}
        </div>
        <button className={`req${sent ? " done" : ""}`} type="button" onClick={() => setSent(true)}>{sent ? "Request sent" : "Request this slot"}</button>
        <p className="ok" role="status">
          {sent
            ? `${d.toLocaleDateString("en-US", { weekday: "short" })} ${d.getDate()} at ${TIMES[time]} is on hold. Your agent confirms by text within 15 minutes.`
            : "Your agent confirms by text within 15 minutes."}
        </p>
      </div>
    </div>
  );
}

/* ---------- Testimonials ---------- */
function Count({ to, dec = 0 }) {
  const ref = useRef(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (reduceMotion()) return setV(to);
      const t0 = performance.now();
      const tick = (t) => { const p = Math.min(1, (t - t0) / 1400); setV(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-US")}</span>;
}

export function Stats() {
  return (
    <div className="stats reveal">
      <div className="stat"><b>$<Count to={2.1} dec={1} /><sup>B</sup></b><span>Sold since 2009</span></div>
      <div className="stat"><b><Count to={1180} /><sup>+</sup></b><span>Homes closed</span></div>
      <div className="stat"><b><Count to={36} /><sup>d</sup></b><span>Average days to close</span></div>
    </div>
  );
}

export function Stories() {
  const [i, setI] = useState(0), [fade, setFade] = useState(false);
  const img = useRef(null), quote = useRef(null);
  useShape(() => {
    const a = img.current, b = quote.current;
    if (!a || !b) return;
    const inb = a.querySelector(".nb"), qnb = b.querySelector(".nb");
    notch(a.querySelector(".sh"), "bl", inb.offsetWidth + 49, inb.offsetHeight + 12, 58, 28, 22);
    notch(b.querySelector(".sh"), "br", qnb.offsetWidth + 26, qnb.offsetHeight + 12, 58, 28, 22);
  }, []);
  const go = (d) => { setFade(true); setTimeout(() => { setI((x) => (x + d + STORIES.length) % STORIES.length); setFade(false); }, 300); };
  const s = STORIES[i];
  return (
    <>
      <div className="thead">
        <div className="reveal"><span className="k">testimonial</span><h2 style={{ marginTop: 14 }}>Stories behind <em className="s">extraordinary homes</em></h2></div>
        <Stats />
      </div>
      <div className="tgrid">
        <div className="timg reveal" ref={img}>
          <div className="sh shaped">{STORIES.map((x, j) => <img key={x.img} src={x.img} alt={x.alt} className={j === i ? "on" : ""} loading="lazy" />)}</div>
          <div className="nb"><small>Customer Satisfaction</small><div><div className="avs">{STORIES.map((x) => <span key={x.i} className="av" style={{ background: x.c }}>{x.i}</span>)}</div><strong>4.9/5</strong></div></div>
        </div>
        <div className="tq reveal" style={{ "--d": ".08s" }} ref={quote}>
          <div className="sh shaped" />
          <div className="in">
            <div className="stars">{[0, 1, 2, 3, 4].map((k) => <I.Star key={k} />)}</div>
            <blockquote className={`fade${fade ? " out" : ""}`}>{s.q}</blockquote>
            <div className={`who fade${fade ? " out" : ""}`}><span className="av" style={{ background: s.c }}>{s.i}</span><div><b>{s.n}</b><span>{s.s}</span></div></div>
            <div className="ctr"><b>{String(i + 1).padStart(2, "0")}</b> / {String(STORIES.length).padStart(2, "0")}</div>
          </div>
          <div className="nb">
            <button className="rb lt" type="button" aria-label="Previous story" onClick={() => go(-1)}><I.ChevL /></button>
            <button className="rb ac" type="button" aria-label="Next story" onClick={() => go(1)}><I.ChevR /></button>
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------- Mortgage calculator ---------- */
const PRESETS = ["grove", "lantern", "sky", "cortesa"];
export function Calculator({ initial = "grove", showImage = true }) {
  const start = HOMES.find((h) => h.id === initial && h.mode === "buy") || HOMES[0];
  const [price, setPrice] = useState(start.price);
  const [down, setDown] = useState(25), [rate, setRate] = useState(6.35), [years, setYears] = useState(30);
  const ref = useRef(null);
  useShape(() => {
    const el = ref.current;
    if (!el) return;
    const nb = el.querySelector(".nb");
    notch(el.querySelector(".sh"), "br", nb.offsetWidth + 14, nb.offsetHeight + 14, 62, 30, 24);
  }, [showImage]);

  const loan = price * (1 - down / 100), m = rate / 100 / 12, n = years * 12;
  const pi = loan * m / (1 - Math.pow(1 + m, -n));
  const tax = price * 0.018 / 12, ins = price * 0.0045 / 12, tot = pi + tax + ins;
  const a = (pi / tot) * 100, b = ((pi + tax) / tot) * 100;
  const pct = (v, lo, hi) => ({ "--p": ((v - lo) / (hi - lo)) * 100 + "%" });
  const presets = [...new Set([start.id, ...PRESETS])].slice(0, 4).map((id) => HOMES.find((h) => h.id === id));

  return (
    <div className={`calc${showImage ? "" : " calc--solo"}`}>
      {showImage && (
        <div className="cimg reveal" ref={ref}>
          <div className="sh shaped"><img src="/assets/calc.jpg" alt="Bright open plan living room" loading="lazy" /></div>
          <div className="tx"><span className="k">mortgage calculator</span><h2 style={{ marginTop: 14 }}>Run the numbers on <em className="s">your</em> next home</h2></div>
          <div className="nb"><i><I.Trend /></i><div><b>Pre approval, 48 h</b><span>With our lending partners</span></div></div>
        </div>
      )}
      <div className="cbox reveal" style={{ "--d": ".08s" }}>
        <div className="pre">
          {presets.map((h) => <button key={h.id} type="button" className={`chip${price === h.price ? " on" : ""}`} onClick={() => setPrice(h.price)}>{h.short}</button>)}
        </div>
        <div className="sl"><div className="lb"><label htmlFor="rPrice">Home price</label><b>{money(price)}</b></div>
          <input type="range" id="rPrice" min="500000" max="15000000" step="50000" value={price} style={pct(price, 5e5, 15e6)} onChange={(e) => setPrice(+e.target.value)} /></div>
        <div className="sl"><div className="lb"><label htmlFor="rDown">Down payment</label><b>{down}%<small>{money(price * down / 100)}</small></b></div>
          <input type="range" id="rDown" min="10" max="60" step="1" value={down} style={pct(down, 10, 60)} onChange={(e) => setDown(+e.target.value)} /></div>
        <div className="sl"><div className="lb"><label htmlFor="rRate">Interest rate</label><b>{rate.toFixed(2)}%</b></div>
          <input type="range" id="rRate" min="4.5" max="8.5" step="0.05" value={rate} style={pct(rate, 4.5, 8.5)} onChange={(e) => setRate(+e.target.value)} /></div>
        <div className="sl" style={{ marginBottom: 0 }}><div className="lb"><span>Loan term</span></div>
          <div className="terms">{[15, 20, 30].map((y) => <button key={y} type="button" className={`chip${years === y ? " on" : ""}`} onClick={() => setYears(y)}>{y} years</button>)}</div></div>
        <div className="cres">
          <div className="donut" style={{ background: `conic-gradient(var(--ac) 0 ${a.toFixed(1)}%, var(--ink) 0 ${b.toFixed(1)}%, #C9C9C9 0)` }}>
            <span><span><b>{Math.round(a)}%</b>loan<br />payment</span></span>
          </div>
          <div>
            <div className="mo">Estimated monthly payment<b>{money(tot)}<small> /mo</small></b></div>
            <div className="brk">
              <div style={{ "--c": "var(--ac)" }}><span>Principal and interest</span><b>{money(pi)}</b></div>
              <div style={{ "--c": "var(--ink)" }}><span>Property tax</span><b>{money(tax)}</b></div>
              <div style={{ "--c": "#C9C9C9" }}><span>Home insurance</span><b>{money(ins)}</b></div>
            </div>
          </div>
        </div>
        <p className="cfine">Estimate only. Uses a 1.8% yearly property tax and 0.45% insurance rate. Your lender sets the real numbers.</p>
      </div>
    </div>
  );
}

/* ---------- Agent card ---------- */
export function AgentCard({ id }) {
  const a = AGENTS[id];
  return (
    <div className="agent">
      <span className="av av--lg" style={{ background: a.color }}>{a.initials}</span>
      <div><b>{a.name}</b><span>{a.role}</span><a href={telHref(a.phone)}>{a.phone}</a></div>
    </div>
  );
}
