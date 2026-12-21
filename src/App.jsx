import React, { useEffect, useRef, useState } from "react";

export const MAIL_SCAN =
  "mailto:hello@dardy.co?subject=Free%20accessibility%20check&body=Store%20URL%3A%20";
export const MAIL_SNAPSHOT =
  "mailto:hello@dardy.co?subject=Accessibility%20Snapshot&body=Store%20URL%3A%20";

export const MAIL_AGENCY =
  "mailto:hello@dardy.co?subject=Free%20audit%20of%20one%20client%20site&body=Client%20store%20URL%3A%20";

/* ---------------------------------------------------------------- */
/*  Header and footer                                                 */
/* ---------------------------------------------------------------- */
const NAV_LINKS = [
  { label: "How it works", href: "/#method" },
  { label: "Pricing", href: "/#pricing" },
  { label: "For agencies", href: "/shopify-agencies/" },
  { label: "About", href: "/about/" },
];

function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="wrap header">
      <a href="/" className="logo">Dardy<span className="sr-only"> home</span></a>
      <button ref={toggle} type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        Menu
      </button>
      <nav id="menu" aria-label="Primary" className={`menu ${open ? "is-open" : ""}`}>
        {NAV_LINKS.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
        <a href={MAIL_SCAN} className="menu-cta">Get a free check</a>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <p>Accessibility audits and fixes for Shopify stores, tested against WCAG 2.2 Level AA. Dardy provides technical testing, not legal advice.</p>
          <nav aria-label="Footer">
            <ul>
              <li><a href="/#method">How it works</a></li>
              <li><a href="/#sample">Sample report</a></li>
              <li><a href="/#pricing">Pricing</a></li>
              <li><a href="/#faq">FAQ</a></li>
              <li><a href="/about/">About</a></li>
              <li><a href="/shopify-agencies/">For agencies</a></li>
              <li><a href="/shopify-accessibility-audit/">Shopify accessibility audit</a></li>
              <li><a href="/shopify-accessibility-audit-cost/">Audit cost guide</a></li>
              <li><a href="mailto:hello@dardy.co">hello@dardy.co</a></li>
            </ul>
          </nav>
        </div>
        <div className="footer-end small soft">
          <span>© 2026 Dardy</span>
          <a href="mailto:hello@dardy.co?subject=Accessibility%20problem%20on%20dardy.co">Found an accessibility problem on this site? Tell us.</a>
        </div>
      </div>
    </footer>
  );
}

/* ---------------------------------------------------------------- */
/*  Hero: hear a product page, before and after                       */
/* ---------------------------------------------------------------- */
const HEARD = {
  before: ["Image. IMG_4471.jpg.", "S. M. L.", "Button."],
  after: ["Linen shirt in sand, front view. Image.", "Size. Medium, selected, 2 of 3.", "Add to cart. Button."],
};

/* Reads lines aloud one by one. If the browser has no voice, or the voice
   does not start, the lines still step through on a timer. */
function useReader() {
  const [at, setAt] = useState(-1);
  const run = useRef(0);
  const timer = useRef(0);
  const voice = useRef(null); // keeps the utterance alive: Chrome can drop it and never fire onend

  const stop = () => {
    run.current += 1;
    clearTimeout(timer.current);
    window.speechSynthesis?.cancel();
    setAt(-1);
  };
  useEffect(() => () => {
    run.current += 1;
    clearTimeout(timer.current);
    window.speechSynthesis?.cancel();
  }, []);

  const play = (lines) => {
    stop();
    const id = run.current;
    const step = (i) => {
      if (id !== run.current) return;
      if (i >= lines.length) { setAt(-1); return; }
      setAt(i);
      let moved = false;
      const next = () => { if (!moved) { moved = true; clearTimeout(timer.current); step(i + 1); } };
      const wait = (ms) => { clearTimeout(timer.current); timer.current = setTimeout(next, ms); };
      const readingTime = 900 + lines[i].length * 75;
      wait(readingTime);
      if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
      const u = new SpeechSynthesisUtterance(lines[i]);
      u.lang = "en-US";
      u.onstart = () => { if (id === run.current && !moved) wait(12000); };
      u.onend = () => { if (id === run.current && !moved) wait(350); };
      voice.current = u;
      window.speechSynthesis.speak(u);
    };
    step(0);
  };
  return { at, play, stop };
}

function Listen() {
  const [mode, setMode] = useState("before");
  const { at, play, stop } = useReader();
  const lines = HEARD[mode];
  const pick = (m) => { stop(); setMode(m); };
  const read = (i) => (at === i ? "is-read" : "");

  return (
    <div className="demo on-light" role="group" aria-label="Example: how a screen reader reads a product page">
      <div className="demo-page" role="img" aria-label="Drawing of a product page: a photo of a linen shirt for $68, sizes S, M and L, and a cart button that has only an icon.">
        <div className={`demo-photo ${read(0)}`}>
          <svg viewBox="0 0 240 220" aria-hidden="true">
            <path d="M84 22 L40 46 L14 104 L46 120 L60 92 L60 204 L180 204 L180 92 L194 120 L226 104 L200 46 L156 22 L120 46 Z" fill="#FFF8F2" stroke="#2A0E20" strokeWidth="4" strokeLinejoin="round" />
            <path d="M84 22 L106 62 L120 46 L134 62 L156 22" fill="#FCEBE4" stroke="#2A0E20" strokeWidth="4" strokeLinejoin="round" />
            <path d="M120 46 V204" stroke="#2A0E20" strokeWidth="3" />
            <circle cx="128" cy="84" r="3.5" fill="#2A0E20" /><circle cx="128" cy="118" r="3.5" fill="#2A0E20" /><circle cx="128" cy="152" r="3.5" fill="#2A0E20" />
          </svg>
        </div>
        <p className="demo-name">Linen shirt, $68</p>
        <div className={`demo-sizes ${read(1)}`}><span>S</span><span className="picked">M</span><span>L</span></div>
        <div className={`demo-cart ${read(2)}`}>
          <div>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FCEBE4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8a3 3 0 0 1 6 0" /></svg>
          </div>
        </div>
      </div>

      <div className="demo-voice">
        <div className="demo-tabs needs-js">
          <button type="button" className="pill" aria-pressed={mode === "before"} onClick={() => pick("before")}>Before the fix</button>
          <button type="button" className="pill" aria-pressed={mode === "after"} onClick={() => pick("after")}>After the fix</button>
        </div>
        <ul className="demo-lines">
          {lines.map((t, i) => <li key={t} className={read(i)}>{t}</li>)}
        </ul>
        <div className="demo-foot">
          <button type="button" className="btn btn-dark needs-js" onClick={() => (at >= 0 ? stop() : play(lines))}>
            <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true" fill="currentColor">
              {at >= 0 ? <path d="M1 2h16v16H1z" /> : <path d="M1 1 17 10 1 19Z" />}
            </svg>
            {at >= 0 ? "Stop" : "Play this page"}
          </button>
          <p>An example, read by your browser's own voice.</p>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="wrap hero">
      <h1>Your store looks fine. It doesn't sound fine.</h1>
      <div className="hero-intro">
        <p>Blind shoppers hear your pages read aloud. Press play to hear what they hear. Dardy does Shopify accessibility audits by hand and fixes the theme code, so every shopper can buy.</p>
        <a href={MAIL_SCAN} className="btn btn-cream">Get 3 errors from your store, free</a>
      </div>
      <Listen />
    </section>
  );
}

/* ---------------------------------------------------------------- */
/*  How it works                                                      */
/* ---------------------------------------------------------------- */
function Method() {
  return (
    <section id="method" className="band">
      <div className="wrap section split">
        <h2>We shop your store without looking at it.</h2>
        <div className="points">
          <div>
            <h3>We test by hand</h3>
            <p>VoiceOver on a real iPhone, NVDA on desktop, then keyboard only. We pick a size, add to cart and go to checkout. A scanner and a contrast check cover the rest.</p>
          </div>
          <div>
            <h3>You get the list</h3>
            <p>Every error, the page it's on, who it blocks and the fix. Repeats are grouped, so 38 images with no alt text is one line.</p>
          </div>
          <div>
            <h3>We fix the theme code</h3>
            <p>On a copy of your theme. Nothing goes live until you approve it. Then we test every fix again with a screen reader.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/*  Sample report                                                     */
/* ---------------------------------------------------------------- */
const REPORT_ROWS = [
  { issue: "Add to Cart has no label", page: "Product", blocks: "Screen reader users", rule: "4.1.2" },
  { issue: "Cart drawer opens, focus stays behind it", page: "Cart", blocks: "Keyboard users", rule: "2.4.3" },
  { issue: "38 images with no alt text", page: "All pages", blocks: "Screen reader users", rule: "1.1.1" },
  { issue: "Gray text below 4.5:1 contrast", page: "Home", blocks: "Low-vision shoppers", rule: "1.4.3" },
];

function Sample() {
  return (
    <section id="sample" className="wrap section">
      <h2>What the report looks like</h2>
      <div className="report">
        <table>
          <caption className="sr-only">Example issues from a report</caption>
          <thead>
            <tr><th scope="col">Issue</th><th scope="col">Where</th><th scope="col">Who it blocks</th><th scope="col">WCAG rule</th></tr>
          </thead>
          <tbody>
            {REPORT_ROWS.map((r) => (
              <tr key={r.issue}><th scope="row">{r.issue}</th><td>{r.page}</td><td>{r.blocks}</td><td>WCAG {r.rule}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="soft" style={{ marginTop: 20 }}>
        Example rows. The real report also has a screenshot and the fix for each one. <a href="mailto:hello@dardy.co?subject=Sample%20report">Ask for the full sample</a>
      </p>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/*  Widgets                                                           */
/* ---------------------------------------------------------------- */
function Widgets() {
  return (
    <section className="band">
      <div className="wrap section split">
        <h2>A widget covers the problem. We remove it.</h2>
        <div className="points">
          <div>
            <h3>Widgets don't stop lawsuits</h3>
            <p>About 25% of 2024 accessibility lawsuits hit companies that already had a widget. In 2025 there were 3,117 federal website cases in the US, up 27%.</p>
          </div>
          <div>
            <h3>The code below stays broken</h3>
            <p>In 2025 the FTC ordered one widget company to pay $1 million over misleading claims. We never sell or install one.</p>
          </div>
          <p className="small soft">
            Sources: <a href="https://blog.usablenet.com/2024-digital-accessibility-lawsuit-report-relased-insights-for-2025">UsableNet, 2024 lawsuit report</a>, <a href="https://www.adatitleiii.com/2026/03/federal-court-website-accessibility-lawsuit-filings-bounce-back-in-2025/">Seyfarth Shaw, 2025 federal filings</a>, <a href="https://ftc.gov/news-events/news/press-releases/2025/04/ftc-approves-final-order-requiring-accessibe-pay-1-million">FTC, 2025 order</a>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/*  Pricing. Single source of truth: structured data uses it too.     */
/* ---------------------------------------------------------------- */
export const PLANS = [
  {
    name: "Accessibility Snapshot",
    price: "$390",
    unit: "one time",
    pitch: "Find out exactly what's broken.",
    items: [
      "Scan of your full store",
      "5 key pages tested by hand: home, collection, product, cart, checkout",
      "PDF report with a screenshot and the fix for each issue",
      "20-minute call to go through it",
    ],
    note: "Upgrade to the Fix package within 30 days and we credit the full $390.",
    cta: "Order a Snapshot",
    href: MAIL_SNAPSHOT,
  },
  {
    name: "Fix package",
    price: "$1,500–$3,500",
    unit: "fixed price, quoted from your Snapshot",
    pitch: "We fix it in your theme code.",
    note: "Every fix is tested again with a screen reader. 50% before work, 50% after.",
    cta: "Ask for a quote",
    href: "mailto:hello@dardy.co?subject=Fix%20package%20quote",
  },
  {
    name: "Monitoring",
    price: "$149",
    unit: "per month",
    pitch: "Stay fixed after every update.",
    note: "A weekly scan, a monthly manual check and up to 2 hours of fixes. Cancel any month.",
    cta: "Ask about Monitoring",
    href: "mailto:hello@dardy.co?subject=Monitoring",
  },
];

function Pricing() {
  const [main, ...rest] = PLANS;
  return (
    <section id="pricing" className="wrap section">
      <h2>Fixed prices</h2>
      <div className="prices">
        <div className="price price-main on-light">
          <h3>{main.name}</h3>
          <p className="price-num">{main.price}</p>
          <p>{main.pitch} Pay once.</p>
          <ul>{main.items.map((it) => <li key={it}>{it}</li>)}</ul>
          <p>{main.note}</p>
          <a href={main.href} className="btn btn-dark">{main.cta}</a>
        </div>
        <div className="prices-side">
          {rest.map((p) => (
            <div key={p.name} className="price">
              <h3>{p.name}</h3>
              <p className="price-num">{p.price.replace("–", " to ")}{p.unit === "per month" ? " a month" : ""}</p>
              <p>{p.pitch} {p.note}</p>
              <a href={p.href} className="text-link">{p.cta}</a>
            </div>
          ))}
        </div>
      </div>
      <p className="soft" style={{ marginTop: 24 }}>
        Read <a href="/shopify-accessibility-audit/">what a Shopify accessibility audit covers</a> and <a href="/shopify-accessibility-audit-cost/">what audits cost</a>.
      </p>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/*  Who does the work, and the offer for agencies                     */
/* ---------------------------------------------------------------- */
function Founder() {
  return (
    <section id="founder" className="band">
      <div className="wrap section split">
        <h2>You work with one person: me.</h2>
        <div className="points">
          <div>
            <h3>Eldi Halili, founder</h3>
            <p>I test your store, write the report and answer your emails. Nobody passes you to a sales team.</p>
          </div>
          <div>
            <h3>Dardy is new</h3>
            <p>So I have no wall of client logos to show you. Judge the work instead. Send your store URL and I'll send back 3 real errors, free.</p>
          </div>
          <p><a href="/about/">More about me and how I work</a></p>
        </div>
      </div>
    </section>
  );
}

function Agencies() {
  return (
    <section className="wrap section">
      <div className="callout callout-home on-light">
        <h2>Do you run a Shopify agency?</h2>
        <p>Offer accessibility audits and fixes under your own name. Dardy does the work and the client stays yours. The first audit is free, on one client site.</p>
        <a href="/shopify-agencies/" className="btn btn-dark">See how it works for agencies</a>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/*  FAQ: native details, so it works with no JavaScript               */
/* ---------------------------------------------------------------- */
const FAQS = [
  { q: "What is WCAG 2.2 AA?", a: "The Web Content Accessibility Guidelines are the standard that courts, regulators and demand letters point to. Most of them expect Level AA. We test against version 2.2, the latest." },
  { q: "We're a small store. Does this matter for us?", a: "Yes. If a shopper can't use your store, you lose the sale. Small stores also get demand letters, because they are cheap to send." },
  { q: "Will this make us lawsuit-proof?", a: "No, and nobody can honestly promise that. Dardy does technical testing and fixes, not legal work. You get a store tested against WCAG 2.2 AA and dated records of every test and fix." },
  { q: "We got a demand letter. Can you help?", a: "Talk to your lawyer first. We can then do a fast audit and fixes to support them." },
  { q: "Can you fix Shopify's checkout and our apps?", a: "Only in part. Shopify controls most of its checkout, and apps run code we can't change. We test both and mark what only Shopify or the app vendor can fix." },
  { q: "Our developer handles the site.", a: "Great. The report is written for developers. Each issue has the rule, a screenshot and the fix, so they can use it as a to-do list." },
  { q: "How long does it take?", a: "You get the Snapshot within a few days of kickoff. A Fix package usually takes one to two weeks." },
  { q: "Who do you work with?", a: "Online stores on Shopify, mostly in the US. We take WooCommerce stores on request." },
];

function FAQ() {
  return (
    <section id="faq" className="band">
      <div className="wrap section split">
        <h2>Questions</h2>
        <div className="faq">
          {FAQS.map((f) => (
            <details key={f.q}>
              <summary>
                <h3>{f.q}</h3>
                <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" stroke="#FFC9B8" strokeWidth="3" strokeLinecap="round"><path d="M11 2v18M2 11h18" /></svg>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="wrap section contact">
      <h2>Send your store URL. Get 3 real errors back, free.</h2>
      <p className="soft">You get screenshots and a short note on how to fix each one. No call needed. Or write to <a href="mailto:hello@dardy.co">hello@dardy.co</a>.</p>
      <a href={MAIL_SCAN} className="btn btn-cream">Get my free check</a>
    </section>
  );
}

/* ---------------------------------------------------------------- */
export function Layout({ children }) {
  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
    </>
  );
}

export default function Home() {
  return (
    <Layout>
      <Hero />
      <Method />
      <Sample />
      <Widgets />
      <Pricing />
      <Founder />
      <Agencies />
      <FAQ />
      <Contact />
    </Layout>
  );
}
