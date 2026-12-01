import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { HOMES } from "../data.js";
import HeroFrame, { EMPTY_SEARCH, PageTitle, PRICES, SearchBar, matchSearch, queryToSearch, searchToQuery } from "../components/Hero.jsx";
import { Pill, useSaved } from "../components/Layout.jsx";
import { ListingCard } from "../components/Sections.jsx";
import * as I from "../components/Icons.jsx";

const TABS = [["", "All homes"], ["villa", "Villas"], ["penthouse", "Penthouses"], ["estate", "Estates"], ["modern", "Modern"]];

export default function Properties() {
  const [q, setQ] = useSearchParams();
  const { saved } = useSaved();
  // A "mode" in the URL means the full hero search was used; otherwise links can pre-filter by city, type or waterfront.
  const applied = q.has("mode");
  const [draft, setDraft] = useState(() => (applied ? queryToSearch(q) : EMPTY_SEARCH));
  const tab = q.get("type") || "";
  const city = q.get("city") || "";
  const wf = q.get("wf") === "1";
  const onlySaved = q.get("saved") === "1";
  const search = applied ? queryToSearch(q) : null;

  const list = useMemo(() => HOMES.filter((h) =>
    (!onlySaved || saved.has(h.id)) &&
    (search ? matchSearch(h, search) : (!city || h.city === city) && (!wf || h.wf)) &&
    (!tab || h.t === tab)
  ), [q, saved]); // eslint-disable-line react-hooks/exhaustive-deps

  const update = (patch) => {
    const next = new URLSearchParams(q);
    Object.entries(patch).forEach(([k, v]) => (v === "" || v === null || v === false || v === 0 ? next.delete(k) : next.set(k, v)));
    setQ(next, { replace: true });
  };

  const chips = [];
  if (onlySaved) chips.push(["Saved homes", { saved: null }]);
  if (search) {
    chips.push([search.mode === "rent" ? "For rent" : "For sale", { mode: null, city: null, price: null, beds: null, wf: null }]);
    if (search.city) chips.push([search.city, { city: null }]);
    if (search.price) chips.push([PRICES[search.mode].find(([v]) => v === search.price)?.[1], { price: null }]);
    if (search.beds) chips.push([`${search.beds}+ beds`, { beds: null }]);
    if (search.wf) chips.push(["Waterfront", { wf: null }]);
  } else {
    if (city) chips.push([city, { city: null }]);
    if (wf) chips.push(["Waterfront", { wf: null }]);
  }

  const clearAll = () => { setQ(new URLSearchParams(), { replace: true }); setDraft(EMPTY_SEARCH); };

  return (
    <>
      <HeroFrame variant="page" bg="/assets/city-miami.jpg" search={
        <SearchBar value={draft} onChange={setDraft} onSubmit={(s) => {
          const next = new URLSearchParams(searchToQuery(s));
          if (tab) next.set("type", tab);
          setQ(next, { replace: true });
          document.getElementById("listings").scrollIntoView({ behavior: "smooth" });
        }} />
      }>
        <PageTitle chip={["8 HOMES", "For sale and for rent"]} title={<>Homes worth <em className="s">the journey</em></>}
          sub="Every listing here has been walked by a Marlowe agent. New private listings every Thursday." />
      </HeroFrame>

      <section className="sec" id="listings">
        <div className="wrap">
          <div className="lbar reveal">
            <div className="tabs" role="group" aria-label="Property type">
              {TABS.map(([v, l]) => <button key={v} type="button" className={tab === v ? "on" : ""} aria-pressed={tab === v} onClick={() => update({ type: v })}>{l}</button>)}
            </div>
            <div className="lmeta" aria-live="polite">
              <div className="fchips">
                {chips.map(([label, patch]) => (
                  <button key={label} type="button" aria-label={`Remove filter ${label}`} onClick={() => { update(patch); if ("mode" in patch) setDraft(EMPTY_SEARCH); }}>{label}<I.X /></button>
                ))}
              </div>
              <span>Showing <b>{list.length}</b> home{list.length === 1 ? "" : "s"} · <b>{saved.size}</b> saved</span>
            </div>
          </div>
          <div className="lgrid">
            {list.map((h, i) => <ListingCard key={h.id} h={h} d={(i % 2) * 0.08} />)}
            {list.length === 0 && (
              <div className="empty">
                <h3>{onlySaved && saved.size === 0 ? "No saved homes yet" : "No exact match yet"}</h3>
                <p>{onlySaved && saved.size === 0 ? "Tap the heart on any home to keep it here." : "We have 40+ off market homes that are not on the site. Ask your agent."}</p>
                <div className="acts">
                  <Pill variant="dk" icon={null} onClick={clearAll}>Clear filters</Pill>
                  <Pill to="/contact?topic=buying">Ask an agent</Pill>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
