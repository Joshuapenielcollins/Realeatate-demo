import { AGENTS, telHref } from "../data.js";
import HeroFrame, { PageTitle } from "../components/Hero.jsx";
import { Pill } from "../components/Layout.jsx";
import { SHead, Statement, Stories, Values } from "../components/Sections.jsx";

export default function About() {
  return (
    <>
      <HeroFrame variant="page" bg="/assets/hero.jpg">
        <PageTitle chip={["SINCE 2009", "Independent, founded in Miami"]} title={<>A small brokerage, <em className="s">by design</em></>}
          sub="Fourteen agents, five markets and one rule: we only list homes we would buy ourselves." />
      </HeroFrame>

      <section className="sec w"><div className="wrap"><Statement /><Values /></div></section>

      <section className="sec" id="team">
        <div className="wrap">
          <SHead k="our partners" right={<Pill to="/contact">Talk to a partner</Pill>}>The people you will <em className="s">work with</em></SHead>
          <div className="team">
            {Object.entries(AGENTS).map(([id, a], i) => (
              <div className="member reveal" style={{ "--d": `${(i % 3) * 0.06}s` }} key={id}>
                <span className="av av--xl" style={{ background: a.color }}>{a.initials}</span>
                <div><b>{a.name}</b><span>{a.role}</span></div>
                <a className="rb lt" href={telHref(a.phone)} aria-label={`Call ${a.name}, ${a.phone}`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec w"><div className="wrap"><Stories /></div></section>
    </>
  );
}
