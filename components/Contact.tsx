"use client";

import { useState } from "react";
import { Split } from "./Split";
import { Icon } from "./Icon";
import { company, products } from "@/lib/data";

const fields = { qn: "", qp: "", qprod: products[0].n, qq: "", qd: "Delivered (local)", ql: "", qc: "USD", qco: "", qx: "" };

export default function Contact() {
  const [f, setF] = useState(fields);
  const [msg, setMsg] = useState("");
  const [nameErr, setNameErr] = useState(false);
  const [copied, setCopied] = useState("Copy message");
  const set = (k: keyof typeof fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((o) => ({ ...o, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = (k: keyof typeof fields) => f[k].trim();
    if (!v("qn")) {
      setNameErr(true);
      document.getElementById("qn")?.focus();
      return;
    }
    setNameErr(false);
    setCopied("Copy message");
    setMsg(
      `Hello ${company.name},\n\nI'd like a quote for:\n• Product: ${v("qprod")}\n• Quantity: ${v("qq") || "—"} litres\n• ${v("qd")}${v("ql") ? " — " + v("ql") : ""}\n${
        v("qx") ? "\nNotes: " + v("qx") + "\n" : ""
      }\n• Currency: ${v("qc")}\n\nName: ${v("qn")}${v("qco") ? "\nCompany: " + v("qco") : ""}\nPhone: ${v("qp") || "—"}`,
    );
  };

  const mailto = `mailto:${company.email}?subject=${encodeURIComponent("Quote request — " + f.qprod)}&body=${encodeURIComponent(msg)}`;

  return (
    <section id="contact">
      <div className="bgc">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/port.webp" alt="" loading="lazy" />
      </div>
      <div className="wrap">
        <div className="lab">Contact</div>
        <h2 className="big" style={{ marginTop: 20 }}>
          <Split text="Let's talk" />
          <Split text="fuel." className="sf" />
        </h2>
        <div className="cta-row">
          <p className="rv">Tell us the product, the volume and where it&apos;s going. We&apos;ll come back with a price and a time.</p>
          <a className="orb mag" href={`tel:${company.phones[1].tel}`} data-c="Call">
            Call us
            <br />
            now
          </a>
        </div>
        <div className="cg">
          <ul className="phl">
            {company.phones.map((p) => (
              <li key={p.tel}>
                <span className="r">
                  <span className="ib"><Icon name="phone" /></span>
                  <a href={`tel:${p.tel}`}>{p.display}</a>
                </span>
                <small>{p.label}</small>
              </li>
            ))}
            <li>
              <span className="r">
                <span className="ib"><Icon name="mail" /></span>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </span>
              <small>Email</small>
            </li>
            <li>
              <span className="r">
                <span className="ib"><Icon name="pin" /></span>
                <span>Mombasa/Malindi Rd, Mombasa, Kenya</span>
              </span>
              <small>Head office</small>
            </li>
          </ul>
          <form id="qf" noValidate onSubmit={submit}>
            <h3>Build a quote request</h3>
            <div className="two">
              <label>
                Your name
                <input id="qn" autoComplete="name" value={f.qn} onChange={set("qn")} style={nameErr ? { borderColor: "#ff5a1f" } : undefined} />
              </label>
              <label>
                Phone
                <input id="qp" type="tel" autoComplete="tel" value={f.qp} onChange={set("qp")} />
              </label>
            </div>
            <div className="two">
              <label>
                Product
                <select id="qprod" value={f.qprod} onChange={set("qprod")}>
                  {products.map((p) => (
                    <option key={p.n}>{p.n}</option>
                  ))}
                </select>
              </label>
              <label>
                Quantity (litres)
                <input id="qq" type="number" min={0} step={100} inputMode="numeric" placeholder="e.g. 10000" value={f.qq} onChange={set("qq")} />
              </label>
            </div>
            <div className="two">
              <label>
                Delivery terms
                <select id="qd" value={f.qd} onChange={set("qd")}>
                  {["Delivered (local)", "Collection", "Export — FOB", "Export — CIF", "Export — DAP"].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
              <label>
                Destination
                <input id="ql" placeholder="e.g. Nairobi, Kampala, Juba" value={f.ql} onChange={set("ql")} />
              </label>
            </div>
            <div className="two">
              <label>
                Currency
                <select id="qc" value={f.qc} onChange={set("qc")}>
                  {["USD", "KES", "EUR"].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
              <label>
                Company
                <input id="qco" autoComplete="organization" value={f.qco} onChange={set("qco")} />
              </label>
            </div>
            <label>
              Notes
              <textarea id="qx" placeholder="Timing, site access, pack size…" value={f.qx} onChange={set("qx")} />
            </label>
            <div className="acts">
              <button className="btn" type="submit">
                Prepare request →
              </button>
            </div>
            <div id="out" className={msg ? "show" : ""} aria-live="polite">
              {msg}
            </div>
            {msg && (
              <div className="acts">
                <a className="btn" href={mailto}>
                  Open in email
                </a>
                <button
                  type="button"
                  className="btn b3"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(msg);
                      setCopied("Copied ✓");
                    } catch {
                      setCopied("Select the text above to copy");
                    }
                  }}
                >
                  {copied}
                </button>
              </div>
            )}
            <small>Prepares a message for you to send to {company.email} — nothing is sent from this page.</small>
          </form>
        </div>
      </div>
    </section>
  );
}
