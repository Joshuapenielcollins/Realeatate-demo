import { useRef, useState } from "react";

const TOPICS = [
  ["buying", "I'm looking to buy"],
  ["renting", "I'm looking to rent"],
  ["selling", "I'd like a valuation or to sell"],
  ["viewing", "I'd like to book a viewing"],
  ["other", "Something else"],
];

/* Demo form: validates, then shows a confirmation. Nothing is sent anywhere yet. */
export default function EnquiryForm({ compact = false, topic, defaultMessage = "", done = "Thank you, {name}. We'll reply within one working day." }) {
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState("");
  const okRef = useRef(null);

  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const err = {};
    if (!String(f.get("name")).trim()) err.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(f.get("email")).trim())) err.email = "Please enter a valid email address.";
    if (!compact && !String(f.get("message")).trim()) err.message = "Please add a short message.";
    setErrors(err);
    const first = Object.keys(err)[0];
    if (first) return e.currentTarget.elements[first].focus();
    setSent(done.replace("{name}", String(f.get("name")).trim().split(" ")[0]));
    setTimeout(() => okRef.current?.focus(), 0);
  };

  const field = (name, label, props = {}, el = "input") => {
    const Tag = el;
    return (
      <div className={`ff${errors[name] ? " bad" : ""}`}>
        <label htmlFor={`f-${name}`}>{label}</label>
        <Tag id={`f-${name}`} name={name} disabled={!!sent} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `e-${name}` : undefined}
          onInput={() => errors[name] && setErrors({ ...errors, [name]: undefined })} {...props} />
        {errors[name] && <small id={`e-${name}`}>{errors[name]}</small>}
      </div>
    );
  };

  return (
    <form className={`eform${compact ? " eform--compact" : ""}`} noValidate onSubmit={submit}>
      {!compact && (
        <div className="ff">
          <label htmlFor="f-topic">How can we help?</label>
          <select id="f-topic" name="topic" defaultValue={topic && TOPICS.some(([v]) => v === topic) ? topic : "buying"} disabled={!!sent}>
            {TOPICS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
      )}
      <div className={compact ? "" : "frow"}>
        {field("name", "Full name", { type: "text", autoComplete: "name" })}
        {field("email", "Email", { type: "email", autoComplete: "email" })}
      </div>
      <div className={compact ? "" : "frow"}>
        {field("phone", "Phone (optional)", { type: "tel", autoComplete: "tel" })}
        {!compact && (
          <div className="ff">
            <label htmlFor="f-city">City</label>
            <select id="f-city" name="city" defaultValue="" disabled={!!sent}>
              <option value="">Not sure yet</option>
              {["Miami", "Palm Beach", "Austin", "Malibu", "Aspen"].map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        )}
      </div>
      {field("message", "Message", { rows: compact ? 3 : 5, defaultValue: defaultMessage, placeholder: compact ? undefined : "Budget, timing, must haves…" }, "textarea")}
      <button className="req" type="submit" disabled={!!sent}>{sent ? "Message sent" : compact ? "Request a viewing" : "Send message"}</button>
      <p className={`fok${sent ? " show" : ""}`} role="status" tabIndex={-1} ref={okRef}>{sent}</p>
    </form>
  );
}
