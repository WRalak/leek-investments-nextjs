"use client";

import { useEffect, useRef, useState } from "react";
import { company, navLinks } from "@/lib/data";
import { LogoMark } from "./LogoMark";

type LenisLike = { stop: () => void; start: () => void };
declare global {
  interface Window {
    __lenis?: LenisLike;
  }
}

const menuLinks = [
  { href: "#services", label: "Services" },
  { href: "#products", label: "Products" },
  { href: "#reach", label: "Global reach" },
  { href: "#sectors", label: "Sectors" },
  { href: "#process", label: "How we supply" },
  { href: "#safety", label: "Safety" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [time, setTime] = useState("--:--");
  const burger = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      setHidden(y > last && y > 500);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const tick = () => {
      try {
        setTime(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Nairobi" }).format(new Date()));
      } catch {}
    };
    tick();
    const id = setInterval(tick, 15000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearInterval(id);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("mopen", open);
    if (open) {
      window.__lenis?.stop();
      const t = setTimeout(() => firstLink.current?.focus({ preventScroll: true }), 400);
      return () => clearTimeout(t);
    }
    window.__lenis?.start();
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        burger.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width:861px)");
    const onMq = (e: MediaQueryListEvent) => e.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <>
      <nav className={`${solid ? "solid" : ""} ${hidden && !open ? "hide" : ""}`}>
        <div className="wrap">
          <a className="logo" href="#top" data-go aria-label={`${company.name}, back to top`}>
            <LogoMark />
            <span>{company.name}</span>
          </a>
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} data-go>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="nr">
            <span className="clk" aria-label="Local time in Mombasa">
              <i />
              Mombasa <b>{time}</b> EAT
            </span>
            <a className="cta" href="#contact" data-go>
              Get a quote
            </a>
            <button
              ref={burger}
              className="burger"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mnav"
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>
      <div
        className="mnav"
        id="mnav"
        aria-hidden={!open}
        onClickCapture={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        <ul>
          {menuLinks.map((l, i) => (
            <li key={l.href}>
              <a href={l.href} data-go ref={i === 0 ? firstLink : undefined}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mfoot">
          <a className="btn" href="#contact" data-go>
            Request a quote →
          </a>
          <a href={`tel:${company.phones[1].tel}`}>{company.phones[1].display}</a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </div>
      </div>
    </>
  );
}
