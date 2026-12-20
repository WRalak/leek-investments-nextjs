"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SECTIONS: [string, string][] = [
  ["top", "Home"],
  ["about", "About"],
  ["services", "Services"],
  ["products", "Products"],
  ["reach", "Global reach"],
  ["field", "In the field"],
  ["sectors", "Sectors"],
  ["process", "How we supply"],
  ["safety", "Safety"],
  ["contact", "Contact"],
];

/** Custom desktop scrollbar: draggable handle, section marks and a live section/progress label. */
export default function ScrollBar() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sb = root.current;
    if (!sb || !window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    const th = sb.querySelector<HTMLDivElement>(".th")!;
    const lb = sb.querySelector<HTMLDivElement>(".lb")!;
    const sbn = sb.querySelector<HTMLSpanElement>(".sbn")!;
    const sbp = sb.querySelector<HTMLElement>(".sbp")!;
    const secs = SECTIONS.map(([id, n]) => ({ el: document.getElementById(id), n })).filter((x): x is { el: HTMLElement; n: string } => !!x.el);
    const ticks = secs.map((x) => {
      const t = document.createElement("div");
      t.className = "tk";
      t.title = x.n;
      sb.appendChild(t);
      return t;
    });
    let max = 1, H = 1, TH = 40, last = -1, raf = 0;
    let tops: number[] = [];
    let idle: ReturnType<typeof setTimeout> | undefined;
    let drag: { y: number; s: number } | null = null;

    const go = (y: number, immediate = false) => {
      const L = window.__lenis as unknown as { scrollTo?: (y: number, o: object) => void } | undefined;
      if (L?.scrollTo && !document.body.classList.contains("mopen")) L.scrollTo(y, immediate ? { immediate: true } : { duration: 1.2 });
      else window.scrollTo({ top: y, behavior: immediate ? "auto" : "smooth" });
    };
    const measure = () => {
      max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      H = sb.clientHeight;
      TH = Math.max(34, (H * innerHeight) / (max + innerHeight));
      tops = secs.map((x) => Math.min(max, x.el.getBoundingClientRect().top + scrollY));
      ticks.forEach((t, i) => (t.style.top = (tops[i] / max) * (H - TH) + TH / 2 + "px"));
      last = -1;
    };
    const frame = () => {
      const y = scrollY;
      if (y !== last || drag) {
        last = y;
        const p = Math.min(1, Math.max(0, y / max));
        const top = p * (H - TH);
        th.style.height = TH + "px";
        th.style.top = top + "px";
        lb.style.top = top + TH / 2 + "px";
        let k = 0;
        tops.forEach((t, i) => {
          if (y >= t - innerHeight * 0.35) k = i;
        });
        sbn.textContent = secs[k]?.n ?? "";
        sbp.textContent = Math.round(p * 100) + "%";
        ticks.forEach((t, i) => t.classList.toggle("on", i === k));
        sb.classList.add("act");
        clearTimeout(idle);
        idle = setTimeout(() => sb.classList.remove("act"), 1100);
      }
      raf = requestAnimationFrame(frame);
    };

    const down = (e: PointerEvent) => {
      e.preventDefault();
      th.setPointerCapture(e.pointerId);
      drag = { y: e.clientY, s: scrollY };
      sb.classList.add("drag");
    };
    const move = (e: PointerEvent) => drag && go(drag.s + ((e.clientY - drag.y) / (H - TH)) * max, true);
    const end = () => {
      drag = null;
      sb.classList.remove("drag");
    };
    const click = (e: MouseEvent) => {
      if (e.target === th) return;
      const i = ticks.indexOf(e.target as HTMLDivElement);
      if (i > -1) return go(tops[i]);
      const r = sb.getBoundingClientRect();
      go(Math.min(1, Math.max(0, (e.clientY - r.top - TH / 2) / (H - TH))) * max);
    };
    th.addEventListener("pointerdown", down);
    th.addEventListener("pointermove", move);
    th.addEventListener("pointerup", end);
    th.addEventListener("pointercancel", end);
    sb.addEventListener("click", click);
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    ScrollTrigger.addEventListener("refresh", measure);
    measure();
    frame();
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(idle);
      ro.disconnect();
      window.removeEventListener("resize", measure);
      ScrollTrigger.removeEventListener("refresh", measure);
      ticks.forEach((t) => t.remove());
      th.removeEventListener("pointerdown", down);
      th.removeEventListener("pointermove", move);
      th.removeEventListener("pointerup", end);
      th.removeEventListener("pointercancel", end);
      sb.removeEventListener("click", click);
    };
  }, []);

  return (
    <div id="sb" ref={root} aria-hidden="true">
      <div className="tr" />
      <div className="th" />
      <div className="lb">
        <span className="sbn">Home</span>
        <b className="sbp">0%</b>
      </div>
    </div>
  );
}
