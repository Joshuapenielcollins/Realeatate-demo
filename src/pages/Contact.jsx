import { useSearchParams } from "react-router-dom";
import { BRAND, OFFICES, telHref } from "../data.js";
import HeroFrame, { PageTitle } from "../components/Hero.jsx";
import EnquiryForm from "../components/EnquiryForm.jsx";
import * as I from "../components/Icons.jsx";

export default function Contact() {
  const [q] = useSearchParams();
  return (
    <>
      <HeroFrame variant="page" bg="/assets/cta-poster.jpg">
        <PageTitle chip={["15 MIN", "Average reply time in office hours"]} title={<>Let's find your <em className="s">next address</em></>}
          sub="Tell us the city, the budget and the must haves. The partner in your city replies within one working day." />
      </HeroFrame>

      <section className="sec">
        <div className="wrap">
          <div className="contact">
            <div className="cbox reveal">
              <h2 className="ph2">Send us a message</h2>
              <EnquiryForm topic={q.get("topic")} done="Thank you, {name}. We've received your message and will reply within one working day." />
            </div>
            <div className="offices reveal" style={{ "--d": ".08s" }}>
              <div className="cbox">
                <h2 className="ph2">Offices</h2>
                <p className="muted">Open daily, 9am to 7pm local time.</p>
                <ul>
                  {OFFICES.map((o) => (
                    <li key={o.city}><div><b>{o.city}</b><span>{o.addr}</span></div><a href={telHref(o.phone)}>{o.phone}</a></li>
                  ))}
                </ul>
              </div>
              <a className="mailcard" href={`mailto:${BRAND.email}`}><span className="ic"><I.Mail /></span><span><small>Prefer email?</small>{BRAND.email}</span><I.ArrowUR /></a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
