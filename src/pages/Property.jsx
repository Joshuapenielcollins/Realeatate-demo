import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CITIES, HOMES, homeById } from "../data.js";
import HeroFrame from "../components/Hero.jsx";
import { Pill, useSaved } from "../components/Layout.jsx";
import { AgentCard, Calculator, ListingCard, SHead, Tour, priceLabel } from "../components/Sections.jsx";
import EnquiryForm from "../components/EnquiryForm.jsx";
import * as I from "../components/Icons.jsx";
import NotFound from "./NotFound.jsx";

export default function Property() {
  const { id } = useParams();
  const h = homeById(id);
  const { saved, toggle } = useSaved();
  const [shot, setShot] = useState(0);
  useEffect(() => { setShot(0); if (h) document.title = `${h.name}, ${h.loc} · Marlowe Estates`; }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!h) return <NotFound />;

  const city = CITIES.find((c) => c.id === h.city);
  const similar = [...HOMES.filter((x) => x.id !== h.id && (x.city === h.city || x.t === h.t)), ...HOMES.filter((x) => x.id !== h.id)]
    .filter((x, i, a) => a.indexOf(x) === i).slice(0, 2);
  const isSaved = saved.has(h.id);

  return (
    <>
      <HeroFrame variant="page" bg={city.img}>
        <div className="ptitle ptitle--left">
          <nav className="crumbs reveal" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/properties">Properties</Link><span>/</span><span aria-current="page">{h.name}</span></nav>
          <span className="hchip reveal"><b>{h.mode === "rent" ? "FOR RENT" : "FOR SALE"}</b> <span className="cl">{h.ty} · {h.loc}</span></span>
          <h1 className="reveal" style={{ "--d": ".08s" }}>{h.name}</h1>
          <div className="pmeta reveal" style={{ "--d": ".16s" }}>
            <span className="pprice">{priceLabel(h)}</span>
            <Pill href="#enquire" variant="wt">Arrange a viewing</Pill>
          </div>
        </div>
      </HeroFrame>

      <section className="sec">
        <div className="wrap">
          <div className="pd">
            <div className="pd-main">
              <div className="gal reveal">
                <div className="gal-main"><img src={h.gallery[shot]} alt={shot ? `${h.name}, photo ${shot + 1}` : h.name} /></div>
                <div className="gal-thumbs">
                  {h.gallery.map((src, i) => (
                    <button key={src} type="button" className={i === shot ? "on" : ""} aria-label={`Show photo ${i + 1}`} aria-pressed={i === shot} onClick={() => setShot(i)}><img src={src} alt="" /></button>
                  ))}
                  <button type="button" className={`fav fav--lg${isSaved ? " on" : ""}`} aria-pressed={isSaved} onClick={() => toggle(h.id)}>
                    {isSaved ? <I.HeartFill /> : <I.Heart />}<span>{isSaved ? "Saved" : "Save home"}</span>
                  </button>
                </div>
              </div>

              <div className="pcard reveal">
                <div className="specs specs--lg">
                  <span><i><I.Bed /></i><b>{h.beds}</b> Bedrooms</span>
                  <span><i><I.Bath /></i><b>{h.baths}</b> Bathrooms</span>
                  <span><i><I.Area /></i><b>{h.sqft}</b> sqft</span>
                  <span><i><I.Pin /></i><b>{h.lot}</b></span>
                </div>
                <h2 className="psum">{h.summary}</h2>
                <p className="ptext">{h.text}</p>
              </div>

              <div className="pcard reveal">
                <h3 className="ph3">Highlights</h3>
                <ul className="feats">{h.features.map((f) => <li key={f}><span><I.Check /></span>{f}</li>)}</ul>
              </div>

              <div className="pcard reveal">
                <h3 className="ph3">Details</h3>
                <dl className="dtable">
                  {[["Status", h.mode === "rent" ? "For rent" : "For sale"], ["Type", h.ty], ["Neighbourhood", h.loc], ["Lot / floor", h.lot], ["Year built", h.year], ["Listing ID", "ME-" + h.id.toUpperCase()]].map(([k, v]) => (
                    <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                  ))}
                </dl>
              </div>
            </div>

            <aside className="pd-side" id="enquire">
              <div className="cbox side-box reveal">
                <AgentCard id={h.agent} />
                <h3 className="ph3">Arrange a viewing</h3>
                <p className="muted">In person or by live video. Your agent replies within 15 minutes during office hours.</p>
                <EnquiryForm compact defaultMessage={`I'd like to arrange a viewing of ${h.name}.`} done="Thank you, {name}. Your agent will text you within 15 minutes to confirm a time." />
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="sec w"><div className="wrap"><Tour home={h} /></div></section>

      {h.mode === "buy" && <section className="sec"><div className="wrap"><Calculator initial={h.id} /></div></section>}

      <section className={`sec${h.mode === "buy" ? " w" : ""}`}>
        <div className="wrap">
          <SHead k="you may also like" right={<Pill to="/properties" variant="dk">All homes</Pill>}>More homes <em className="s">nearby</em></SHead>
          <div className="lgrid">{similar.map((x, i) => <ListingCard key={x.id} h={x} d={i * 0.08} />)}</div>
        </div>
      </section>
    </>
  );
}
