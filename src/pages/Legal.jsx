import { Link } from "react-router-dom";
import { BRAND } from "../data.js";
import HeroFrame, { PageTitle } from "../components/Hero.jsx";

/* Placeholder legal copy for the demo. Replace with text approved by the brokerage's counsel. */
const PAGES = {
  privacy: {
    title: <>Privacy <em className="s">policy</em></>,
    sub: "How we collect, use and protect the details you share with us.",
    sections: [
      ["What we collect", "When you send an enquiry, book a viewing or sign up for listings, we collect your name, email address, phone number and the details you choose to include in your message."],
      ["How we use it", "We use your details only to reply to you, arrange viewings, send the listings you asked for and meet our legal obligations as a licensed broker. We never sell your information."],
      ["Who we share it with", "Your agent and, where you ask us to, our lending partners. Service providers who host our website and email work under contracts that require them to keep your data confidential."],
      ["Your choices", "You can unsubscribe from listing emails at any time using the link in each email, or ask us to correct or delete your details."],
      ["Contact", `Questions about privacy can be sent to ${BRAND.email}.`],
    ],
  },
  terms: {
    title: <>Terms of <em className="s">use</em></>,
    sub: "The rules that apply when you use this website.",
    sections: [
      ["Listing information", "Listing details, prices and availability are provided in good faith but may change without notice. Please confirm all details with your agent before making any decision."],
      ["Estimates", "The mortgage calculator gives estimates only, using assumed tax and insurance rates. Your lender sets the actual figures."],
      ["Images", "Photographs and videos are for illustration and may not show the current condition of a property."],
      ["Intellectual property", `The content and design of this site belong to ${BRAND.name} ${BRAND.suffix}. Please do not reproduce it without permission.`],
      ["Changes", "We may update these terms from time to time. The version published here is the one that applies."],
    ],
  },
  fairHousing: {
    title: <>Fair <em className="s">housing</em></>,
    sub: "Our commitment to equal opportunity in housing.",
    sections: [
      ["Our commitment", `${BRAND.name} ${BRAND.suffix} is committed to the letter and spirit of the federal Fair Housing Act and all state and local fair housing laws in Florida, Texas, California and Colorado.`],
      ["Equal treatment", "We do not discriminate on the basis of race, colour, religion, sex, disability, familial status, national origin, or any other characteristic protected by law."],
      ["Accessibility", "If you need help using this website or would like information in another format, contact us and we will assist you."],
      ["Report a concern", `If you believe you have been treated unfairly, please contact our managing broker at ${BRAND.phone} or ${BRAND.email}.`],
    ],
  },
};

export default function Legal({ page }) {
  const p = PAGES[page];
  return (
    <>
      <HeroFrame variant="page" bg="/assets/city-palm-beach.jpg">
        <PageTitle title={p.title} sub={p.sub} />
      </HeroFrame>
      <section className="sec">
        <div className="wrap">
          <div className="legal cbox reveal">
            <p className="legal-note">Last updated {new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
            {p.sections.map(([h, t]) => (
              <div className="legal-sec" key={h}><h2>{h}</h2><p>{t}</p></div>
            ))}
            <p className="legal-more">See also: <Link to="/privacy">Privacy policy</Link> · <Link to="/terms">Terms of use</Link> · <Link to="/fair-housing">Fair housing</Link></p>
          </div>
        </div>
      </section>
    </>
  );
}
