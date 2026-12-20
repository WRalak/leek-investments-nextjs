"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Split } from "./Split";
import { Icon } from "./Icon";
import { services } from "@/lib/data";

/** Expandable services list; on desktop a photo follows the cursor while hovering a row. */
export default function Services() {
  const [open, setOpen] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const float = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fl = float.current;
    if (!fl || !window.matchMedia("(hover:hover) and (min-width:861px)").matches) return;
    let fx = 0, fy = 0, tx = 0, ty = 0, raf = 0;
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const frame = () => {
      fx += (tx - fx) * 0.12;
      fy += (ty - fy) * 0.12;
      const rot = Math.max(-12, Math.min(12, (tx - fx) * 0.05));
      const on = fl.classList.contains("on");
      fl.style.transform = `translate(${fx}px,${fy}px) translate(-50%,-50%) scale(${on ? 1 : 0.6}) rotate(${rot}deg)`;
      raf = requestAnimationFrame(frame);
    };
    window.addEventListener("pointermove", move);
    frame();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  const toggle = (i: number) => {
    setOpen((o) => (o === i ? null : i));
    setTimeout(() => ScrollTrigger.refresh(), 650);
  };

  return (
    <section id="services">
      <div className="wrap">
        <div className="head">
          <div>
            <div className="lab">Services</div>
            <h2 style={{ marginTop: 18 }}>
              <Split text="What we" />
              <Split text="do for you." className="sf" />
            </h2>
          </div>
          <p className="rv">More than a fuel supplier — a supply partner on land and at sea, handling volume, delivery, bunkering, export and the paperwork in between.</p>
        </div>
        <ul className="svc" id="svc" onPointerLeave={() => setHover(null)}>
          {services.map((v, i) => (
            <li key={v.t} className={`rv ${open === i ? "open" : ""}`} onPointerEnter={() => setHover(i)}>
              <button id={`svb${i}`} aria-expanded={open === i} aria-controls={`svm${i}`} onClick={() => toggle(i)}>
                <div className="st">
                  <span className="si">
                    <Icon name={v.ic} />
                  </span>
                  <h3>{v.t}</h3>
                </div>
                <p className="sd">{v.d}</p>
                <span className="pl" aria-hidden="true" />
              </button>
              <div className="more" id={`svm${i}`} role="region" aria-labelledby={`svb${i}`}>
                <div>
                  <div className="inn">
                    <div className="ph-img">
                      <img src={`/img/${v.img}.webp`} alt="" loading="lazy" />
                    </div>
                    <ul>
                      {v.inc.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                    <a href="#contact" data-go>
                      Ask about this →
                    </a>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div id="sfloat" ref={float} className={hover !== null ? "on" : ""} aria-hidden="true">
        {services.map((v, i) => (
          <img key={v.t} src={`/img/${v.img}.webp`} alt="" loading="lazy" className={hover === i ? "on" : ""} />
        ))}
      </div>
    </section>
  );
}
