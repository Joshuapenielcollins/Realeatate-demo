import { useEffect, useLayoutEffect } from "react";

/* ---------- Rounded polygon → clip-path ---------- */
export function roundedPoly(pts, radii) {
  const n = pts.length;
  let d = "";
  const f = (v) => +v.toFixed(1);
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n];
    const d01 = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
    const d12 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const r = Math.min(Array.isArray(radii) ? radii[i] : radii, d01 / 2, d12 / 2);
    const a = [p1[0] + ((p0[0] - p1[0]) * r) / d01, p1[1] + ((p0[1] - p1[1]) * r) / d01];
    const b = [p1[0] + ((p2[0] - p1[0]) * r) / d12, p1[1] + ((p2[1] - p1[1]) * r) / d12];
    d += `${i ? "L" : "M"} ${f(a[0])} ${f(a[1])} Q ${f(p1[0])} ${f(p1[1])} ${f(b[0])} ${f(b[1])} `;
  }
  return d + "Z";
}

export function clip(el, pts, radii) {
  el.style.clipPath = `path("${roundedPoly(pts, radii)}")`;
  el.style.borderRadius = "0";
}

/* Rectangle with a stepped notch cut from its bottom-left ("bl") or bottom-right ("br") corner.
   The notch is sized from the element placed in it (`nb`). */
export function notch(el, corner, cw, ch, s, r, ri) {
  const W = el.offsetWidth, H = el.offsetHeight;
  if (!W || !H) return;
  const pts = corner === "br"
    ? [[0, 0], [W, 0], [W, H - ch], [W - cw, H - ch], [W - cw - s, H], [0, H]]
    : [[0, 0], [W, 0], [W, H], [cw + s, H], [cw, H - ch], [0, H - ch]];
  clip(el, pts, [r, r, r, ri, ri, r]);
}

/* Re-run `fn` on mount, on resize, after fonts load, and whenever deps change */
export function useShape(fn, deps = []) {
  useLayoutEffect(() => {
    let raf = 0;
    const run = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fn); };
    fn();
    const ro = new ResizeObserver(run);
    ro.observe(document.body);
    addEventListener("resize", run);
    document.fonts?.ready.then(run);
    addEventListener("load", run);
    return () => { ro.disconnect(); removeEventListener("resize", run); removeEventListener("load", run); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/* Fade-up on scroll for every `.reveal` element on the page */
export function useReveal(deps = []) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (ents) => ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    const scan = () => document.querySelectorAll(".reveal:not(.in):not([data-rv])").forEach((el) => { el.dataset.rv = "1"; io.observe(el); });
    scan();
    // Pick up elements rendered later (filter changes, route content)
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    // Safety net: anything already scrolled to or past (fast scrolling, anchor jumps) is shown too
    let raf = 0;
    const catchUp = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        document.querySelectorAll(".reveal:not(.in)").forEach((el) => {
          if (el.getBoundingClientRect().top < innerHeight * 0.95) { el.classList.add("in"); io.unobserve(el); }
        });
      });
    };
    addEventListener("scroll", catchUp, { passive: true });
    catchUp();
    return () => {
      io.disconnect(); mo.disconnect(); cancelAnimationFrame(raf);
      removeEventListener("scroll", catchUp);
      document.querySelectorAll("[data-rv]").forEach((el) => delete el.dataset.rv);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
