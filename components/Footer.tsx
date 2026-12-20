"use client";

import { useEffect, useRef } from "react";
import { company } from "@/lib/data";
import { Icon } from "./Icon";
import { LogoMark } from "./LogoMark";

/** Footer with the company name sized to run exactly edge to edge. */
export default function Footer() {
  const word = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const f = word.current;
    if (!f || !f.parentElement) return;
    const parent = f.parentElement;
    const fit = () => {
      f.style.fontSize = "100px";
      const cs = getComputedStyle(parent);
      const w = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const rg = document.createRange();
      rg.selectNodeContents(f);
      const tw = rg.getBoundingClientRect().width;
      if (tw) f.style.fontSize = Math.floor(((100 * w) / tw) * 0.99) + "px";
    };
    const ro = new ResizeObserver(fit);
    ro.observe(parent);
    document.fonts?.ready.then(fit);
    fit();
    return () => ro.disconnect();
  }, []);

  return (
    <footer>
      <div className="wrap">
        <div className="ft">
          <div className="lead">
            <h3>
              Ready when
              <br />
              <span className="sf">you are.</span>
            </h3>
            <p>Bulk supply, export orders and regular contracts — one call away.</p>
            <a className="btn mag" href="#contact" data-go data-c="Quote">
              Request a quote →
            </a>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              {[
                ["#services", "Services"],
                ["#products", "Products"],
                ["#reach", "Global reach"],
                ["#sectors", "Sectors"],
                ["#process", "How we supply"],
                ["#safety", "Safety"],
                ["#contact", "Contact"],
              ].map(([h, l]) => (
                <li key={h}>
                  <a href={h} data-go>
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Talk to us</h4>
            <ul className="tl">
              {company.phones.map((p) => (
                <li key={p.tel}>
                  <Icon name="phone" />
                  <a href={`tel:${p.tel}`}>{p.display}</a>
                </li>
              ))}
              <li>
                <Icon name="mail" />
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Head office</h4>
            <ul className="tl">
              {[...company.address, company.licence, "GMT+3 (EAT)"].map((l, i) => (
                <li key={l}>
                  <Icon name={["pin", "globe", "shield", "clock"][i]} />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="huge" id="foot" ref={word}>
          <LogoMark className="fm" />
          {company.name}
        </p>
        <div className="fb">
          <span>© {new Date().getFullYear()} {company.name} · Petroleum wholesale &amp; export · Kenya → World</span>
          <a className="top-btn mag" href="#top" data-go data-c="Top" aria-label="Back to top">
            ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
