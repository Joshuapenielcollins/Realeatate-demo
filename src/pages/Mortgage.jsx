import HeroFrame, { PageTitle } from "../components/Hero.jsx";
import { Calculator, SHead } from "../components/Sections.jsx";
import { Pill } from "../components/Layout.jsx";
import * as I from "../components/Icons.jsx";

const STEPS = [
  [<I.Trend />, "Estimate", "Use the calculator to see a monthly figure for any price, deposit and rate."],
  [<I.User />, "Pre approval in 48 hours", "We introduce you to one of our lending partners. Most clients are pre approved within two days."],
  [<I.Check />, "Offer with confidence", "A pre approval letter makes your offer stronger, especially on homes sold privately."],
];

export default function Mortgage() {
  return (
    <>
      <HeroFrame variant="page" bg="/assets/calc.jpg">
        <PageTitle chip={["48 H", "Pre approval with our lending partners"]} title={<>Run the numbers <em className="s">first</em></>}
          sub="See what a home really costs each month, including tax and insurance, before you book a viewing." />
      </HeroFrame>

      <section className="sec"><div className="wrap"><Calculator /></div></section>

      <section className="sec w">
        <div className="wrap">
          <SHead k="how financing works" right={<Pill to="/contact?topic=buying">Get pre approved</Pill>}>Three steps to <em className="s">the keys</em></SHead>
          <div className="steps3">
            {STEPS.map(([icon, h, p], i) => (
              <div className="step reveal" style={{ "--d": `${i * 0.08}s` }} key={h}>
                <span className="n">0{i + 1}</span><span className="ic">{icon}</span><h4>{h}</h4><p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
