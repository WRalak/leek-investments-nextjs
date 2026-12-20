"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const NOZZLE = '<path d="M35 30c5 6 8 13 8 24" fill="none" stroke="#061a1f" stroke-width="7" stroke-linecap="round"/><path d="M35 30c5 6 8 13 8 24" fill="none" stroke="#3b4c50" stroke-width="4.4" stroke-linecap="round"/><path d="M3 3 15 13" stroke="#061a1f" stroke-width="5.4" stroke-linecap="round"/><path d="M3 3 15 13" stroke="#d6dcda" stroke-width="3" stroke-linecap="round"/><path class="nb" d="M12.5 9.5 21 4.5l10.5 2.5 8 9.5-4.5 5.5-9.5-3-6.5 3.5z" fill="#ff5a1f" stroke="#061a1f" stroke-width="1.6" stroke-linejoin="round"/><path d="M27.5 15.5 37 30l-5 3.2-9-13.5z" fill="#1b2a2e" stroke="#061a1f" stroke-width="1.4" stroke-linejoin="round"/><path d="M21 18.5c1.6 4.6 4.6 8 8.8 9.6" fill="none" stroke="#061a1f" stroke-width="1.8" stroke-linecap="round"/><path d="M23 7.5l8 2" stroke="#ffb38a" stroke-width="1.6" stroke-linecap="round"/>';

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];

/**
 * All page motion: smooth scroll, preloader, cursor, scroll-driven reveals,
 * pinned sections and the velocity marquee. Renders the cursor elements.
 */
export default function Motion() {
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    const fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
    const cleanups: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: Window | Document | Element, ev: K | string, fn: EventListener, opts?: AddEventListenerOptions) => {
      t.addEventListener(ev, fn, opts);
      cleanups.push(() => t.removeEventListener(ev, fn, opts));
    };

    /* ---------- cursor ---------- */
    const cur = $("#cur"), ring = $("#ring"), rl = $("#rl");
    let px = innerWidth / 2, py = innerHeight / 2, rx = px, ry = py;
    if (fine && cur && ring && rl) {
      on(window, "pointermove", ((e: PointerEvent) => {
        px = e.clientX;
        py = e.clientY;
        cur.style.transform = `translate(${px}px,${py}px)`;
      }) as EventListener);
      on(document, "pointerover", ((e: PointerEvent) => {
        const t = (e.target as HTMLElement).closest<HTMLElement>("[data-c]");
        ring.classList.toggle("on", !!t);
        if (t) rl.textContent = t.dataset.c ?? "";
        const el = e.target as HTMLElement;
        cur.classList.toggle("on", !!t);
        cur.classList.toggle("hot", !!el.closest("a,button,[data-c],select,.tk,.th,.svc li"));
        cur.classList.toggle("txt", !!el.closest("input,textarea"));
      }) as EventListener);
      on(window, "pointerdown", ((e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        cur.classList.add("down");
        if (still) return;
        for (let i = 0; i < 6; i++) {
          const d = document.createElement("i");
          d.className = "spl";
          document.body.appendChild(d);
          const a = Math.PI * (1.1 + i * 0.16), v = 26 + Math.random() * 22;
          d.animate(
            [
              { transform: `translate(${e.clientX}px,${e.clientY}px) scale(1)`, opacity: 1 },
              { transform: `translate(${e.clientX + Math.cos(a) * v}px,${e.clientY + Math.sin(a) * v * 0.2 + v * 0.9}px) scale(.3)`, opacity: 0 },
            ],
            { duration: 600 + Math.random() * 200, easing: "cubic-bezier(.2,.8,.4,1)" },
          ).onfinish = () => d.remove();
        }
      }) as EventListener);
      on(window, "pointerup", () => cur.classList.remove("down"));
    }
    const cursorTick = () => {
      if (!fine || !ring) return;
      rx += (px - rx) * 0.15;
      ry += (py - ry) * 0.15;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
    };

    const pre = $("#pre");
    const hidePre = () => {
      if (!pre) return;
      pre.style.transition = "clip-path 1.1s cubic-bezier(.8,0,.2,1)";
      pre.style.clipPath = "inset(0 0 100% 0)";
      setTimeout(() => pre.remove(), 1200);
    };

    /* ---------- reduced motion: show everything, plain scrolling ---------- */
    if (still) {
      $$("#man .w").forEach((w) => (w.style.opacity = "1"));
      const cap = $(".xp .cap"), xpi = $(".xp .ph-img"), xpimg = $(".xp .ph-img img");
      if (cap) cap.style.opacity = "1";
      if (xpi) xpi.style.clipPath = "none";
      if (xpimg) xpimg.style.transform = "none";
      pre?.remove();
      $$(".strip").forEach((s) => (s.style.overflowX = "auto"));
      $$<HTMLAnchorElement>("[data-go]").forEach((a) =>
        on(a, "click", ((e: MouseEvent) => {
          const t = $(a.getAttribute("href") || "");
          if (t) {
            e.preventDefault();
            t.scrollIntoView();
          }
        }) as EventListener),
      );
      return () => cleanups.forEach((f) => f());
    }

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => {
      lenis.raf(t * 1000);
      cursorTick();
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    $$<HTMLAnchorElement>("[data-go]").forEach((a) =>
      on(a, "click", ((e: MouseEvent) => {
        const t = $(a.getAttribute("href") || "");
        if (!t) return;
        e.preventDefault();
        lenis.start();
        lenis.scrollTo(t as HTMLElement, { duration: 1.6 });
      }) as EventListener),
    );

    /* velocity marquee */
    const mq = $("#mq");
    let mxp = 0, vel = 0;
    const mqTick = () => {
      if (!mq) return;
      vel *= 0.92;
      mxp -= 1 + Math.abs(vel) * 2;
      const w = mq.scrollWidth / 3;
      if (-mxp > w) mxp += w;
      mq.style.transform = `translateX(${mxp}px) skewX(${gsap.utils.clamp(-12, 12, -vel * 2)}deg)`;
    };
    gsap.ticker.add(mqTick);

    const ctx = gsap.context(() => {
      /* preloader */
      const pimgs = $$("#pfr img");
      let pi = 0;
      const flash = setInterval(() => {
        pimgs.forEach((x, i) => x.classList.toggle("on", i === pi % pimgs.length));
        pi++;
      }, 170);
      cleanups.push(() => clearInterval(flash));
      const o = { v: 0 };
      gsap.set("#top .ch", { yPercent: 110 });
      gsap.set("#top .fade,.badge", { opacity: 0, y: 30 });
      gsap.set("#hbg img", { scale: 1.25 });
      lenis.stop();
      const pn = $("#pn"), pb = $("#pb");
      gsap.to(o, {
        v: 100,
        duration: 2.2,
        ease: "power2.inOut",
        onUpdate: () => {
          if (pn) pn.textContent = String(Math.round(o.v));
          if (pb) pb.style.width = o.v + "%";
        },
        onComplete: () => {
          clearInterval(flash);
          gsap.to("#pfr", { scale: 8, opacity: 0, duration: 1, ease: "expo.in" });
          setTimeout(() => {
            hidePre();
            lenis.start();
          }, 500);
          gsap.to("#hbg img", { scale: 1, duration: 2.4, ease: "expo.out", delay: 0.5 });
          gsap.to("#top .ch", { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.025, delay: 0.8 });
          gsap.to("#top .fade,.badge", { opacity: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.1, delay: 1.3 });
        },
      });

      /* hero scroll */
      const heroST = { trigger: "#top", start: "top top", end: "bottom top", scrub: true };
      gsap.to("#hbg", { yPercent: 18, ease: "none", scrollTrigger: heroST });
      gsap.to("#hc", { yPercent: -18, opacity: 0.1, ease: "none", scrollTrigger: heroST });
      gsap.to(".badge", { rotate: 180, y: -120, ease: "none", scrollTrigger: heroST });

      /* split headings + reveals */
      $$(".sp").forEach((el) => {
        if (el.closest("#top")) return;
        gsap.from(el.querySelectorAll(".ch"), { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.02, scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      $$(".rv").forEach((el) => gsap.from(el, { y: 50, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%" } }));

      ScrollTrigger.create({ onUpdate: (s) => (vel = s.getVelocity() / 300) });

      gsap.to("#man .w", { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: "#man", start: "top 80%", end: "bottom 40%", scrub: true } });

      /* expanding photo */
      gsap
        .timeline({ scrollTrigger: { trigger: "#xp", start: "top 85%", end: "center center", scrub: 1 } })
        .to("#xp .ph-img", { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none" }, 0)
        .to("#xp .ph-img img", { scale: 1, ease: "none" }, 0)
        .to("#xp .cap", { opacity: 1, ease: "none", duration: 0.3 }, 0.7);

      /* global map */
      $$<SVGPathElement>("#map .arc").forEach((p, i) => {
        const sea = p.classList.contains("sea");
        const L = p.getTotalLength();
        gsap.fromTo(
          p,
          { strokeDasharray: sea ? "3 6" : L, strokeDashoffset: sea ? 0 : L, opacity: 0 },
          { strokeDashoffset: 0, opacity: sea ? 0.7 : 1, duration: 1.4, ease: "power2.out", delay: i * 0.12, scrollTrigger: { trigger: "#map", start: "top 75%" } },
        );
      });
      gsap.from("#map .cty", { opacity: 0, scale: 0.5, transformOrigin: "center", stagger: 0.08, duration: 0.8, delay: 0.6, scrollTrigger: { trigger: "#map", start: "top 75%" } });

      /* photo strips */
      const st1 = $("#st1"), st2 = $("#st2");
      const fieldST = { trigger: "#field", start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true };
      if (st1) gsap.fromTo(st1, { x: 0 }, { x: () => -(st1.scrollWidth / 2 - innerWidth * 0.2), ease: "none", scrollTrigger: fieldST });
      if (st2) gsap.fromTo(st2, { x: () => -(st2.scrollWidth / 2 - innerWidth * 0.2) }, { x: 0, ease: "none", scrollTrigger: fieldST });

      /* desktop-only pinned sections */
      const mm = gsap.matchMedia();
      mm.add("(min-width:761px)", () => {
        const hs = $("#hs");
        const prog = $("#prog");
        if (hs) {
          const tw = gsap.to(hs, {
            x: () => -(hs.scrollWidth - innerWidth),
            ease: "none",
            scrollTrigger: {
              trigger: "#products",
              pin: true,
              scrub: 1,
              end: () => "+=" + (hs.scrollWidth - innerWidth),
              invalidateOnRefresh: true,
              onUpdate: (s) => prog && (prog.style.width = s.progress * 100 + "%"),
            },
          });
          $$(".pn:not(.intro)").forEach((p) => {
            gsap.fromTo(p.querySelector(".ph-img img"), { xPercent: -4 }, { xPercent: 4, ease: "none", scrollTrigger: { trigger: p, containerAnimation: tw, start: "left right", end: "right left", scrub: true } });
            gsap.from(p.querySelector(".ph-img"), { clipPath: "inset(0 0 0 100% round 24px)", ease: "power2.out", scrollTrigger: { trigger: p, containerAnimation: tw, start: "left 95%", end: "left 35%", scrub: true } });
            gsap.from(p.querySelectorAll("h3,p,.chips"), { x: 140, opacity: 0, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: p, containerAnimation: tw, start: "left 75%", end: "left 25%", scrub: true } });
          });
        }
        const fl = $<SVGPathElement>("#flow");
        if (fl) {
          const L = fl.getTotalLength();
          gsap.set(fl, { strokeDasharray: L, strokeDashoffset: L });
          const tl = gsap.timeline({ scrollTrigger: { trigger: "#process", pin: "#pin", start: "top top", end: "+=160%", scrub: 1 } });
          tl.to(fl, { strokeDashoffset: 0, ease: "none", duration: 3 });
          tl.fromTo("#process .bgp img", { scale: 1.2 }, { scale: 1, ease: "none", duration: 3 }, 0);
          $$(".stg").forEach((s, i) => {
            gsap.set(s, { opacity: 0.12, y: 30 });
            tl.to(s, { opacity: 1, y: 0, duration: 0.6 }, i + 0.2);
            tl.to(s.querySelector(".dot"), { background: "#ff5a1f", boxShadow: "0 0 0 10px #ff5a1f33", duration: 0.3 }, i + 0.3);
          });
        }
      });

      /* stacked sector cards */
      const cards = $$(".card");
      cards.forEach((cd, i) => {
        gsap.fromTo(cd.querySelector(".ph-img img"), { yPercent: -12 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: cd, start: "top bottom", end: "top 96px", scrub: true } });
        if (i < cards.length - 1)
          gsap.to(cd, { scale: 0.93, filter: "brightness(.7)", ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top 55%", end: "top 96px", scrub: true } });
      });

      gsap.fromTo("#safety .ph-img img", { yPercent: -10 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: "#safety .ph-img", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo("#contact .bgc img", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: "#contact", start: "top bottom", end: "top top", scrub: true } });
      gsap.fromTo(
        "#foot",
        { yPercent: 30, opacity: 0.2, backgroundPosition: "center 100%" },
        { yPercent: 0, opacity: 1, backgroundPosition: "center 0%", ease: "none", scrollTrigger: { trigger: "#foot", start: "top bottom", end: "bottom bottom", scrub: true } },
      );

      /* magnetic buttons */
      if (fine)
        $$(".mag").forEach((b) => {
          const xq = gsap.quickTo(b, "x", { duration: 0.6, ease: "elastic.out(1,.4)" });
          const yq = gsap.quickTo(b, "y", { duration: 0.6, ease: "elastic.out(1,.4)" });
          on(b, "pointermove", ((e: PointerEvent) => {
            const r = b.getBoundingClientRect();
            xq((e.clientX - r.left - r.width / 2) * 0.35);
            yq((e.clientY - r.top - r.height / 2) * 0.35);
          }) as EventListener);
          on(b, "pointerleave", () => {
            xq(0);
            yq(0);
          });
        });
    });

    const refresh = () => ScrollTrigger.refresh();
    on(window, "load", refresh);
    $$<HTMLImageElement>("img").forEach((x) => x.complete || on(x, "load", refresh, { once: true }));

    return () => {
      cleanups.forEach((f) => f());
      ctx.revert();
      gsap.ticker.remove(tick);
      gsap.ticker.remove(mqTick);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  return (
    <>
      <div id="cur">
        <svg viewBox="0 0 48 56" aria-hidden="true" dangerouslySetInnerHTML={{ __html: NOZZLE }} />
        <i className="dp" />
        <i className="dp" />
      </div>
      <div id="ring">
        <span id="rl">View</span>
      </div>
    </>
  );
}
