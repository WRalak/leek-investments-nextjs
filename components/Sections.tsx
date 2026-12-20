/* eslint-disable @next/next/no-img-element */
import { Split } from "./Split";
import HeroShader from "./HeroShader";
import { Icon } from "./Icon";
import { LogoMark } from "./LogoMark";
import { cities, company, marqueeWords, MOMBASA, pillars, preloadImages, products, project, sectors, seaLanes, strip1, strip2 } from "@/lib/data";

const img = (f: string) => `/img/${f}.webp`;

export function Preloader() {
  return (
    <div id="pre" aria-hidden="true">
      <div className="top">
        <span className="pre-logo">
          <LogoMark style={{ height: "1.2em", width: "auto" }} />
          {company.name}
        </span>
        <span>Petroleum wholesale &amp; export</span>
      </div>
      <div className="fr" id="pfr">
        {preloadImages.map((f) => (
          <img key={f} src={img(f)} alt="" />
        ))}
      </div>
      <div>
        <div className="n">
          <span id="pn">0</span>
          <small>%</small>
        </div>
        <div className="bar">
          <i id="pb" />
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <header id="top">
      <div id="hbg">
        <img src={img("hero")} alt="An oil refinery lit up at night, seen from above" fetchPriority="high" />
      </div>
      <HeroShader />
      <div className="badge" aria-hidden="true">
        <svg viewBox="0 0 200 200">
          <defs>
            <path id="cp" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
          </defs>
          <text fontFamily="Satoshi, Manrope, sans-serif" fontWeight={600} fontSize={15.5} letterSpacing={3} fill="#efe6d6">
            <textPath href="#cp">EPRA LICENSED · WHOLESALE · EXPORT · </textPath>
          </text>
        </svg>
        <b />
      </div>
      <div className="hc wrap" id="hc">
        <h1>
          <Split text="PETROLEUM" className="h1a" />
          <Split text="wholesale & export" className="h1b sf" />
        </h1>
        <div className="hrow">
          <p className="fade">
            A licensed petroleum wholesaler and exporter, supplying fuels and lubricants in bulk to businesses at home and buyers across borders — from
            Africa&apos;s eastern gateway port.
          </p>
          <div className="acts fade">
            <a className="btn mag" href="#contact" data-go data-c="Quote">
              Request a quote →
            </a>
            <a className="btn ghost mag" href="#products" data-go data-c="Explore">
              Our products
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export function Marquee() {
  const words = [...marqueeWords, ...marqueeWords, ...marqueeWords];
  return (
    <div className="mq" aria-hidden="true">
      <div className="t" id="mq">
        {words.map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
    </div>
  );
}

const manifesto: (string | { em: string })[] = [
  "A licensed wholesaler and exporter of petroleum products, trading from one of Africa's busiest ports. We supply businesses at home and buyers abroad — with",
  { em: "straight answers," },
  "fair pricing and product delivered when it's needed.",
];

export function About() {
  return (
    <section id="about">
      <div className="wrap row">
        <div className="lab">About us</div>
        <p id="man">
          {manifesto.flatMap((part, pi) =>
            typeof part === "string"
              ? part.split(" ").map((w, i) => (
                  <span key={`${pi}-${i}`}>
                    <span className="w">{w}</span>{" "}
                  </span>
                ))
              : [
                  <span key={`em-${pi}`}>
                    <span className="sf w">{part.em}</span>{" "}
                  </span>,
                ],
          )}
        </p>
      </div>
      <div className="xp" id="xp">
        <div className="ph-img">
          <img src={img("tanks-sea")} alt="White storage tanks at a waterfront terminal under a blue sky" loading="lazy" />
        </div>
        <div className="cap">
          <h3>
            Supply you
            <br />
            <span className="sf">can count on.</span>
          </h3>
          <p>Bulk storage and reliable logistics behind every order, from a single drum to a full tanker.</p>
        </div>
      </div>
      <div className="wrap facts">
        {[
          ["EPRA", "Licensed for wholesale and export of petroleum products", "shield"],
          ["Bulk", "By the drum, the tank or the truckload", "tank"],
          ["Export", "Supply for buyers across borders, on international terms", "globe"],
          ["Direct", "Talk to the people who handle your order", "handshake"],
        ].map(([b, t, ic]) => (
          <div className="rv" key={b}>
            <Icon name={ic} className="fi" />
            <b>{b}</b>
            <span>{t}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Products() {
  return (
    <section id="products">
      <div className="hs" id="hs">
        <div className="pn intro">
          <div>
            <div className="lab">What we supply</div>
            <h2 style={{ marginTop: 20 }}>
              <Split text="Fuel for" />
              <Split text="every engine." className="sf" />
            </h2>
            <p>Wholesale and export of petroleum products — LPG excluded — supplied in bulk to keep businesses running.</p>
            <div className="hint">
              <i />
              Scroll to explore
            </div>
          </div>
          <div className="ph-img">
            <img src={img("nozzles")} alt="Green, red and blue fuel nozzles on a pump" loading="lazy" />
          </div>
        </div>
        {products.map((p) => (
          <article className="pn" key={p.n}>
            <div className="ph-img" data-c={p.n}>
              <img src={img(p.img)} alt={p.alt} loading="lazy" />
              <span className="tag">
                <i style={{ background: p.col }} />
                {p.n}
              </span>
            </div>
            <div className="ptx">
              <h3>
                {p.n}
                <span className="sf">{p.s}</span>
              </h3>
              <p>{p.d}</p>
              <div className="chips">
                {p.c.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="prog">
        <i id="prog" />
      </div>
    </section>
  );
}

function arcPath([, la, lo]: (typeof cities)[number]) {
  const [x, y] = project(la, lo);
  const [mx, my] = MOMBASA;
  const cx = (mx + x) / 2;
  const cy = Math.min(my, y) - Math.hypot(x - mx, y - my) * 0.35;
  return `M${mx.toFixed(1)} ${my.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
}

export function Reach() {
  const dots: [number, number][] = [];
  for (let x = 8; x < 600; x += 16) for (let y = 8; y < 520; y += 16) dots.push([x, y]);
  const [mx, my] = MOMBASA;
  return (
    <section id="reach">
      <div className="wrap g">
        <div className="txt">
          <div className="lab">Global reach</div>
          <h2>
            <Split text="Kenya to" />
            <Split text="the world." className="sf" />
          </h2>
          <p className="rv">
            Mombasa is the main sea gateway for East and Central Africa, and the supply route for landlocked markets including Uganda, Rwanda, Burundi,
            South Sudan and eastern DR Congo. From here, we trade with buyers at home and across borders.
          </p>
          <div className="terms rv">
            <span><b>FOB</b>Free on board</span>
            <span><b>CIF</b>Cost, insurance &amp; freight</span>
            <span><b>DAP</b>Delivered at place</span>
            <span><b>MGO</b>Marine bunkering</span>
            <span><b>USD</b>&amp; KES invoicing</span>
          </div>
          <a className="btn mag" href="#contact" data-go data-c="Export">
            Discuss an export order →
          </a>
          <p className="coord">4.04° S · 39.67° E — Mombasa, Kenya</p>
        </div>
        <div className="map rv">
          <svg
            id="map"
            viewBox="0 0 600 520"
            role="img"
            aria-label="Map of routes from Mombasa inland to Nairobi, Kampala, Kigali, Bujumbura, Juba, Goma and Dar es Salaam, and sea lanes across the Indian Ocean to the Gulf and India"
          >
            {dots.map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={1.1} fill="#efe6d61c" />
            ))}
            {cities.map((c) => (
              <path key={`a-${c[0]}`} className="arc" d={arcPath(c)} />
            ))}
            {seaLanes.map((c) => (
              <path key={`s-${c[0]}`} className="arc sea" d={arcPath(c)} />
            ))}
            {[...cities.map((c) => [c, false] as const), ...seaLanes.map((c) => [c, true] as const)].map(([[n, la, lo, dx, dy, an], sea]) => {
              const [x, y] = project(la, lo);
              return (
                <g className="cty" key={`p-${n}`}>
                  <circle className="p" cx={x} cy={y} r={sea ? 3.5 : 3} style={sea ? { fill: "#6fd0d4" } : undefined} />
                  <text x={x + dx} y={y + dy} textAnchor={an}>
                    {n}
                  </text>
                </g>
              );
            })}
            <circle className="pulse" cx={mx} cy={my} r={7} />
            <circle className="pulse b" cx={mx} cy={my} r={7} />
            <circle className="hub" cx={mx} cy={my} r={7} />
            <text x={mx + 12} y={my + 20} fill="#ff5a1f" style={{ font: "700 15px var(--f)" }}>
              Mombasa
            </text>
            <text x={420} y={380} fill="#6fd0d4" style={{ font: "italic 500 14px var(--f)", opacity: 0.8 }}>
              Indian Ocean
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}

export function Field() {
  const row = (a: typeof strip1) =>
    [...a, ...a].map(([f, alt, tall], i) => (
      <div className={`ph-img${tall ? " tall" : ""}`} key={i}>
        <img src={img(f)} alt={alt} loading="lazy" />
      </div>
    ));
  return (
    <section id="field">
      <div className="wrap head">
        <div>
          <div className="lab">In the field</div>
          <h2 style={{ marginTop: 18 }}>
            <Split text="Moving energy," />
            <Split text="every day." className="sf" />
          </h2>
        </div>
        <p className="rv">Storage, road and sea — the supply chain behind every litre we deliver.</p>
      </div>
      <div className="strip" id="st1">
        {row(strip1)}
      </div>
      <div className="strip" id="st2">
        {row(strip2)}
      </div>
    </section>
  );
}

export function Sectors() {
  return (
    <section id="sectors">
      <div className="wrap">
        <div className="head">
          <div>
            <div className="lab">Who we supply</div>
            <h2 style={{ marginTop: 18 }}>
              <Split text="Built for" />
              <Split text="business." className="sf" />
            </h2>
          </div>
          <p className="rv">From a single tank top-up to regular bulk contracts and export orders, supply is shaped around how each customer runs.</p>
        </div>
        <div className="stack" id="stack">
          {sectors.map((s) => (
            <article className="card" key={s.t} style={{ background: s.bg, color: s.fg, border: s.border }}>
              <div className="tx">
                <span className="k">Sector</span>
                <div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              </div>
              <div className="ph-img">
                <img src={img(s.img)} alt={s.alt} loading="lazy" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const PIPE = "M0 300 C200 300 220 120 420 120 S640 300 820 300 1000 120 1200 120";
export function Process() {
  const stages = [
    { s: { left: "12%", top: "2%" }, t: "Tell us what you need", d: "Call or send a quote request with the product, volume and destination." },
    { s: { left: "43%", top: "58%" }, t: "Confirm price & timing", d: "We confirm availability, price and a delivery or collection slot." },
    { s: { left: "70%", top: "2%" }, t: "Delivered or collected", d: "Product reaches your site — or your buyer — on schedule." },
  ];
  return (
    <section id="process">
      <div className="bgp">
        <img src={img("deck")} alt="" loading="lazy" />
      </div>
      <div className="pin wrap" id="pin">
        <div>
          <div className="lab">How we supply</div>
          <h2 style={{ marginTop: 18 }}>
            <Split text="From depot" />
            <Split text="to your tank." className="sf" />
          </h2>
        </div>
        <div className="pipe">
          <svg viewBox="0 0 1200 420" preserveAspectRatio="none" aria-hidden="true">
            <path d={PIPE} fill="none" stroke="#efe6d61f" strokeWidth={18} strokeLinecap="round" />
            <path id="flow" d={PIPE} fill="none" stroke="#ff5a1f" strokeWidth={6} strokeLinecap="round" />
          </svg>
          {stages.map((st) => (
            <div className="stg" style={st.s} key={st.t}>
              <div className="dot" />
              <b>{st.t}</b>
              <p>{st.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Safety() {
  return (
    <section id="safety">
      <div className="haz" aria-hidden="true" />
      <div className="wrap g">
        <div className="side">
          <div className="lab">Safety</div>
          <h2>
            <Split text="Safety in" />
            <Split text="every litre." className="sf" />
          </h2>
          <p className="rv">
            Petroleum is hazardous to store and move. Safe handling at every stage protects our people, our customers, the public and the environment.
          </p>
          <div className="ph-img rv">
            <img src={img("worker")} alt="A worker in a hard hat, safety glasses, gloves and high-visibility vest" loading="lazy" />
          </div>
        </div>
        <div>
          <ul className="pill">
            {pillars.map((p) => (
              <li className="rv" key={p.t}>
                <svg
                  viewBox="0 0 56 56"
                  fill="none"
                  stroke="#ff5a1f"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  dangerouslySetInnerHTML={{ __html: p.icon }}
                />
                <div>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
