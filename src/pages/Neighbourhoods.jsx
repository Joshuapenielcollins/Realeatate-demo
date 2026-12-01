import { CITIES, HOMES } from "../data.js";
import HeroFrame, { PageTitle } from "../components/Hero.jsx";
import { Pill } from "../components/Layout.jsx";
import { CitiesGrid } from "../components/Sections.jsx";

export default function Neighbourhoods() {
  return (
    <>
      <HeroFrame variant="page" bg="/assets/city-malibu.jpg">
        <PageTitle chip={["5 CITIES", "Miami · Palm Beach · Austin · Malibu · Aspen"]} title={<>Know the street <em className="s">before</em> you buy</>}
          sub="Every Marlowe market has a partner who lives there. Here is what each one is like, and what is available now.">
          <Pill href="#miami" variant="wt" className="reveal" style={{ "--d": ".24s" }}>Start with Miami</Pill>
        </PageTitle>
      </HeroFrame>

      <section className="sec"><div className="wrap"><CitiesGrid /></div></section>

      <section className="sec w">
        <div className="wrap">
          {CITIES.map((c, i) => {
            const n = HOMES.filter((h) => h.city === c.id).length;
            return (
              <article className={`crow${i % 2 ? " flip" : ""}`} id={c.id.toLowerCase().replace(/\s+/g, "-")} key={c.id}>
                <div className="crow-img reveal"><img src={c.img} alt={`${c.id}, ${c.state}`} loading="lazy" /><span className="np">{c.count}+ Properties</span></div>
                <div className="crow-tx reveal" style={{ "--d": ".08s" }}>
                  <span className="k">{c.state}</span>
                  <h2>{c.id}</h2>
                  <p className="lead">{c.text}</p>
                  <div className="mini mini--dark">{c.areas.map((a) => <span key={a}>{a}</span>)}</div>
                  <dl className="cstats">
                    <div><dt>Median price</dt><dd>{c.median}</dd></div>
                    <div><dt>Homes we represent</dt><dd>{c.count}</dd></div>
                    <div><dt>On the site now</dt><dd>{n}</dd></div>
                  </dl>
                  <Pill to={`/properties?city=${encodeURIComponent(c.id)}`}>View homes in {c.id}</Pill>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
