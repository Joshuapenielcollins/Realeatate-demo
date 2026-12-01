import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HOMES } from "../data.js";
import { reduceMotion } from "../hooks.js";
import HeroFrame, { EMPTY_SEARCH, SearchBar, searchToQuery } from "../components/Hero.jsx";
import { Pill } from "../components/Layout.jsx";
import { Calculator, Categories, CitiesGrid, ListingCard, Marquee, SHead, Statement, Stories, Tour, Values, priceLabel } from "../components/Sections.jsx";
import * as I from "../components/Icons.jsx";

const HC = [
  { id: "grove", k: "For sale", m: "Coconut Grove · 5 bd · 6,420 sqft" },
  { id: "sky", k: "Off market", m: "Brickell, Miami · 4 bd · 5,600 sqft" },
  { id: "dume", k: "For rent", m: "Malibu · 5 bd · 4,800 sqft" },
].map((x) => ({ ...x, h: HOMES.find((h) => h.id === x.id) }));

/* Rotating glass card in the hero */
function HeroCard() {
  const [i, setI] = useState(0), [fade, setFade] = useState(false);
  useEffect(() => {
    if (reduceMotion()) return;
    const t = setInterval(() => { setFade(true); setTimeout(() => { setI((x) => (x + 1) % HC.length); setFade(false); }, 300); }, 4200);
    return () => clearInterval(t);
  }, []);
  const it = HC[i];
  return (
    <Link className="hcard reveal" style={{ "--d": ".45s" }} to={`/properties/${it.id}`}>
      <div className="im">{HC.map((x, j) => <img key={x.id} src={x.h.img} alt="" width="92" height="92" className={j === i ? "on" : ""} />)}</div>
      <div className={`fade${fade ? " out" : ""}`}><small>{it.k}</small><h4>{it.h.name}</h4><div className="m">{it.m}</div><div className="p">{priceLabel(it.h)}</div></div>
      <div className="dots">{HC.map((x, j) => <i key={x.id} className={j === i ? "on" : ""} />)}</div>
    </Link>
  );
}

export default function Home() {
  const [search, setSearch] = useState(EMPTY_SEARCH);
  const nav = useNavigate();
  const featured = ["grove", "cortesa", "dume", "sky"].map((id) => HOMES.find((h) => h.id === id));

  return (
    <>
      <HeroFrame variant="home" search={<SearchBar value={search} onChange={setSearch} onSubmit={(s) => nav(`/properties?${searchToQuery(s)}`)} />}>
        <div className="hhead">
          <span className="hchip reveal"><b>412 HOMES</b> <span className="cl">Miami · Palm Beach · Austin · Malibu · Aspen</span><span className="cm">Five cities, one brokerage</span></span>
          <h1 className="reveal" style={{ "--d": ".08s" }}>Find the home your <br />next chapter <em className="s">deserves</em></h1>
          <p className="reveal" style={{ "--d": ".16s" }}>Private listings in five cities, each one walked by a Marlowe agent first.</p>
          <Pill to="/properties" variant="wt" className="reveal" style={{ "--d": ".24s" }}>Find a Home</Pill>
        </div>
        <div className="havs reveal" style={{ "--d": ".4s" }}>
          <div className="avs"><span className="av" style={{ background: "#1F6F5C" }}>PM</span><span className="av" style={{ background: "#0D0D0D" }}>GL</span><span className="av" style={{ background: "#6B7C93" }}>HB</span></div>
          <div><b>1,180 homes closed</b><span>4.9 average client rating</span></div>
        </div>
        <div className="pin reveal" style={{ "--d": ".5s" }}><i className="dot" /><span>Hillcrest House · <b>$9.4M</b> · 6 bd</span></div>
        <HeroCard />
        <a className="scrl" href="#cats" aria-label="Scroll to explore" onClick={(e) => { e.preventDefault(); document.getElementById("cats").scrollIntoView({ behavior: "smooth" }); }}>
          <svg className="ring" viewBox="0 0 100 100" aria-hidden="true"><defs><path id="cp" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" /></defs><text><textPath href="#cp">Scroll to explore · Marlowe ·</textPath></text></svg>
          <span className="ic"><I.ArrowDown /></span>
        </a>
        <div className="hnote"><span>Updated daily · Off market homes included</span></div>
      </HeroFrame>

      <Marquee />
      <Categories />

      <section className="sec w" id="cities"><div className="wrap"><CitiesGrid /></div></section>

      <section className="sec" id="listings">
        <div className="wrap">
          <SHead k="featured properties" right={<Pill to="/properties" variant="dk">View all homes</Pill>}>A short list of <em className="s">uncommon</em> homes</SHead>
          <div className="lgrid">{featured.map((h, i) => <ListingCard key={h.id} h={h} d={(i % 2) * 0.08} />)}</div>
        </div>
      </section>

      <section className="sec w" id="about">
        <div className="wrap"><Statement /><Values /></div>
      </section>

      <section className="sec"><div className="wrap"><Tour /></div></section>

      <section className="sec w" id="stories"><div className="wrap"><Stories /></div></section>

      <section className="sec" id="calc"><div className="wrap"><Calculator /></div></section>
    </>
  );
}
