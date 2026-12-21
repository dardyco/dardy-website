import React from "react";
import { Layout, MAIL_AGENCY, MAIL_SCAN, MAIL_SNAPSHOT } from "./App.jsx";

/* ---------------------------------------------------------------- */
/*  Building blocks for text pages                                    */
/* ---------------------------------------------------------------- */
const A = ({ href, children }) => <a href={href}>{children}</a>;
const H2 = ({ children }) => <h2>{children}</h2>;
const H3 = ({ children }) => <h3>{children}</h3>;
const P = ({ children }) => <p>{children}</p>;

function List({ items, ordered = false }) {
  const Tag = ordered ? "ol" : "ul";
  return <Tag className="list">{items.map((it, i) => <li key={i}>{it}</li>)}</Tag>;
}

/* tabIndex makes the scrolling area reachable with a keyboard (WCAG 2.1.1). */
function Code({ label, children }) {
  return <pre tabIndex={0} role="region" aria-label={label} className="code"><code>{children}</code></pre>;
}

function Table({ caption, head, rows }) {
  return (
    <div tabIndex={0} role="region" aria-label={caption} className="table-box">
      <table className={head.length > 2 ? "wide" : ""}>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((cell, j) => j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const STORE_OFFER = {
  title: "See 3 real errors from your store",
  text: "Send your store URL. We reply with 3 errors, screenshots, and a short note on how to fix each one. It is free. You do not need a call.",
  cta: "Get my free check",
  href: MAIL_SCAN,
};
const AGENCY_OFFER = {
  title: "Start with one client site, free",
  text: "Send the URL of one client store. You get the full report under your agency's name. Read it, then decide if you want to offer this to more clients.",
  cta: "Send a client site",
  href: MAIL_AGENCY,
};

function Article({ label, title, lead, byline = true, offer = STORE_OFFER, children }) {
  return (
    <Layout>
      <article className="article">
        <nav aria-label="Breadcrumb" className="small soft">
          <a href="/">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">{label}</span>
        </nav>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {byline && <p className="small soft">By <a href="/about/">Eldi Halili</a>. Last updated: <time dateTime="2026-12-21">December 21, 2026</time></p>}
        {children}
        <section className="callout on-light">
          <h2>{offer.title}</h2>
          <p>{offer.text}</p>
          <a href={offer.href} className="btn btn-dark">{offer.cta}</a>
        </section>
      </article>
    </Layout>
  );
}

/* ---------------------------------------------------------------- */
/*  /shopify-accessibility-audit/                                     */
/* ---------------------------------------------------------------- */
export function AuditPage() {
  return (
    <Article
      label="Shopify accessibility audit"
      title="Shopify accessibility audit, done by hand"
      lead="A Shopify accessibility audit finds the errors that stop people with disabilities from buying in your store. It tests your pages against WCAG, the standard for web accessibility. Dardy tests 5 key pages with a scanner, a keyboard and a screen reader. You get a report with the fix for each error. The price is $390."
    >
      <H2>What we test</H2>
      <P>Most Shopify stores use one template for all products and one for all collections. If we find an error on one product page, the same error is usually on all of them. So 5 pages show most of the problems.</P>
      <Table
        caption="Pages in the audit and what we check on each one"
        head={["Page", "What we check"]}
        rows={[
          ["Home", "Menu, search, slideshow, popups, heading order"],
          ["Collection", "Filters, sort, product cards, quick-add buttons"],
          ["Product", "Image alt text, size and color pickers, Add to Cart, error messages"],
          ["Cart", "Cart drawer focus, quantity buttons, remove links, price updates"],
          ["Checkout", "Full path to payment. Shopify controls most of this code, so we mark which issues only Shopify can fix"],
        ]}
      />

      <H2>How we test</H2>
      <List ordered items={[
        <><strong>Scanner.</strong> We run axe-core on the whole store and WAVE on the key pages. A scanner finds missing labels and low contrast fast. It cannot tell if the store is usable.</>,
        <><strong>Keyboard.</strong> We put the mouse away. We find a product, pick a size, add it to the cart and reach checkout. We note each place where focus disappears, gets stuck or jumps.</>,
        <><strong>Screen reader.</strong> We do the same task with VoiceOver on iPhone and NVDA on desktop.</>,
        <><strong>Visual check.</strong> We check color contrast, 200% zoom and visible focus.</>,
      ]} />

      <H2>5 common errors in Shopify themes, and the fix</H2>
      <P>You can look for these in your own store today. Each one has the WCAG rule and the code change.</P>

      <H3>1. The Add to Cart button has no name</H3>
      <P>A button with only an icon gives a screen reader nothing to read. The shopper hears "button". This fails WCAG 4.1.2 (Level A). Use visible text if you can. If not, add a label.</P>
      <Code label="Code example: button label">{`<button type="submit" name="add" aria-label="Add to cart">
  {% render 'icon-cart' %}
</button>`}</Code>

      <H3>2. Product images have no alt text</H3>
      <P>Without alt text, a screen reader can read the file name or skip the photo. This fails WCAG 1.1.1 (Level A). Write the alt text in the Shopify admin. Then make sure the theme prints it.</P>
      <Code label="Code example: image alt text">{`<img
  src="{{ image | image_url: width: 800 }}"
  alt="{{ image.alt | escape }}"
>`}</Code>

      <H3>3. The size picker is made of plain divs</H3>
      <P>A div is not a control. A keyboard cannot reach it, and a screen reader does not say which size is selected. This fails WCAG 2.1.1 and 4.1.2 (Level A). Use real radio buttons and style the labels.</P>
      <Code label="Code example: size picker">{`<fieldset>
  <legend>Size</legend>
  <input type="radio" name="size" id="size-m" value="M">
  <label for="size-m">M</label>
</fieldset>`}</Code>

      <H3>4. The cart drawer opens, but focus stays behind it</H3>
      <P>The shopper adds a product and the drawer opens. The keyboard is still on the page below. This can fail WCAG 2.4.3 (Level A). When the drawer opens, move focus into it. Close it with the Escape key. Then return focus to the button that opened it.</P>

      <H3>5. Light gray text on white</H3>
      <P>Normal text needs a contrast of at least 4.5:1 with its background. This is WCAG 1.4.3 (Level AA). Sale prices, placeholder text and footer links often fail. The fix is usually one color value in the theme settings.</P>

      <H2>What you get</H2>
      <List items={[
        "A PDF report. Each issue has the page, the WCAG rule, a screenshot, the risk and the fix",
        "Repeated errors grouped in one line, so the list is short enough to use",
        "A 20-minute call to go through the report",
        "100% of the price credited to a Fix package if you upgrade within 30 days",
      ]} />
      <P>We can also make the fixes. We work on a copy of your theme, and nothing goes live until you approve it. Fix packages cost $1,500 to $3,500. See <A href="/#pricing">all prices</A>, or read <A href="/shopify-accessibility-audit-cost/">what accessibility audits cost</A>.</P>
      <a href={MAIL_SNAPSHOT} className="btn btn-line">Order a Snapshot, $390</a>

      <H2>What an audit cannot do</H2>
      <P>An audit does not make a store lawsuit-proof. No honest provider can promise that. It is also not legal advice. If you have a demand letter, talk to a lawyer first. We can then do the audit to support them.</P>
      <P>We also cannot change code inside third-party apps, such as review widgets and popups. We test them and list their errors, so you can ask the vendor or change the app.</P>

      <H2>Questions</H2>
      <H3>Is a free scanner enough?</H3>
      <P>No. A scanner is a good first step, and you should run one. But it cannot tell you if a keyboard user can leave your cart drawer, or if your alt text makes sense. A person must test that.</P>
      <H3>Is a free Shopify theme such as Dawn accessible?</H3>
      <P>It is a good start, but your store is more than the theme. Custom sections, apps, brand colors and images without alt text add new errors. Test the store that your customers use, not the theme demo.</P>
      <H3>How long does an audit take?</H3>
      <P>We deliver the report within a few days of kickoff. Fixes usually take one to two weeks more.</P>
      <H3>Which WCAG version do you test?</H3>
      <P>WCAG 2.2 Level AA. It includes the Level A and AA rules of 2.1, except for one old rule (4.1.1 Parsing) that was removed.</P>
    </Article>
  );
}

/* ---------------------------------------------------------------- */
/*  /shopify-accessibility-audit-cost/                                */
/* ---------------------------------------------------------------- */
export function CostPage() {
  return (
    <Article
      label="Audit cost guide"
      title="How much does a Shopify accessibility audit cost?"
      lead="In 2026, a manual accessibility audit of a Shopify store costs from about $400 to $15,000. A small audit of 5 key pages is at the low end. Dardy charges $390 for that. A full audit from a specialist is often $1,250 to $2,750. Large agencies charge $5,000 or more."
    >
      <H2>Published prices</H2>
      <P>Many agencies do not publish prices. These are examples we checked in December 2026. Scope is different in each row, so do not compare the price alone.</P>
      <Table
        caption="Published prices for Shopify accessibility audits, December 2026"
        head={["Type", "Price", "What it covers"]}
        rows={[
          ["Free scanner (WAVE, axe)", "$0", "Automated checks only. Finds some errors, not all"],
          ["Dardy Snapshot", "$390", "Scan of the full store, plus manual test of 5 key pages, WCAG 2.2 AA"],
          [<A href="https://accessible.org/?p=4016067">Accessible.org</A>, "$1,250 to $2,750", "Typical full audit. Priced per page, from $50 to $250 each"],
          [<>Agency audit, <A href="https://testparty.ai/blog/shopify-ada-audit-alternatives">as reported by TestParty</A></>, "$5,000 to $15,000", "Thorough manual audit by an agency"],
        ]}
      />
      <P>Our own service is in this table, so read it with that in mind. A $390 Snapshot is smaller than a $2,000 audit. It covers 5 pages. If you need a formal conformance report (a VPAT or ACR), choose a full audit.</P>

      <H2>What changes the price</H2>
      <List items={[
        <><strong>Number of templates.</strong> A store with 1,000 products can have only one product template. Pay for templates, not for products.</>,
        <><strong>Apps.</strong> Reviews, chat, popups and page builders each add code to test.</>,
        <><strong>Desktop and mobile.</strong> Some prices include only one. Ask for both.</>,
        <><strong>WCAG version.</strong> 2.2 AA has more rules than 2.1 AA, so some providers charge more for it.</>,
        <><strong>Re-test.</strong> Some audits include a check after you fix the errors. Others charge again.</>,
      ]} />

      <H2>The audit is not the full cost</H2>
      <P>An audit is a list of errors. It does not change your store. You also pay to fix the errors and to keep the store clean after theme updates and new apps. These are our prices for a typical store:</P>
      <Table
        caption="Dardy prices for audit, fixes and monitoring"
        head={["Step", "Dardy price", "Can you do it yourself?"]}
        rows={[
          ["Audit", "$390 one time", "In part. Run a scanner and try to buy with only a keyboard"],
          ["Fixes", "$1,500 to $3,500", "Yes, if you have a theme developer and a clear report"],
          ["Monitoring", "$149 per month", "Yes. Re-test after each theme change and each new app"],
        ]}
      />

      <H2>6 questions to ask before you pay</H2>
      <List ordered items={[
        "Does a person test with a keyboard and a screen reader, or is it only a scan?",
        "Which pages and templates are included? Is checkout included?",
        "Do you test on a phone?",
        "Does each issue in the report include the fix?",
        "Is a re-test included?",
        "Can I see a sample report?",
      ]} />
      <P>If a provider promises that your store will be "100% compliant" or "lawsuit-proof", be careful.</P>

      <H2>Is an accessibility widget cheaper?</H2>
      <P>The monthly price is lower, but a widget does not fix the code below it. UsableNet reports that <A href="https://blog.usablenet.com/2024-digital-accessibility-lawsuit-report-relased-insights-for-2025">more than 25% of 2024 cases</A> were against companies that already had one. In 2025 the FTC <A href="https://ftc.gov/news-events/news/press-releases/2025/04/ftc-approves-final-order-requiring-accessibe-pay-1-million">ordered the widget company accessiBe to pay $1 million</A> over misleading claims.</P>

      <H2>Where to start with a small budget</H2>
      <List ordered items={[
        "Run a free scanner on your home, product and cart pages.",
        "Try to buy a product with only the Tab, Enter and arrow keys.",
        "Fix the simple errors: alt text, button labels and text contrast.",
        "Then pay a person to test what a scanner cannot see.",
      ]} />
      <P>Our guide to a <A href="/shopify-accessibility-audit/">Shopify accessibility audit</A> shows 5 common errors with the code to fix them.</P>
    </Article>
  );
}

/* ---------------------------------------------------------------- */
/*  /shopify-agencies/                                                */
/* ---------------------------------------------------------------- */
export function AgencyPage() {
  return (
    <Article
      label="For agencies"
      title="White-label accessibility audits for Shopify agencies"
      lead="Your clients need accessible stores, and you may not have a person who tests for it. Dardy does the audit and the fixes under your agency's name. You sell the work, and the client stays yours. The first audit is free, on one client site."
      byline={false}
      offer={AGENCY_OFFER}
    >
      <H2>How it works</H2>
      <List ordered items={[
        <><strong>You send one client store.</strong> The URL is enough. We do not need a login for an audit.</>,
        <><strong>We test it by hand.</strong> We check 5 key pages with a scanner, a keyboard and a screen reader, against WCAG 2.2 Level AA.</>,
        <><strong>You get a report with your name on it.</strong> Each issue has the page, the rule, a screenshot and the fix.</>,
        <><strong>You decide what happens next.</strong> Your developers can make the fixes from the report, or we can make them on a copy of the theme.</>,
      ]} />

      <H2>Who does what</H2>
      <Table
        caption="What your agency does and what Dardy does"
        head={["Your agency", "Dardy"]}
        rows={[
          ["Talks to the client", "Stays in the background"],
          ["Sets the price that the client pays", "Gives you a fixed price before work starts"],
          ["Approves each change", "Tests, writes the report and fixes the theme code"],
        ]}
      />

      <H2>When to offer it to a client</H2>
      <List items={[
        "Before a new theme goes live, when a fix costs the least",
        "After a redesign or a migration to Shopify",
        "When a client asks about accessibility and you need a clear answer",
        "As part of a monthly care plan, because each new app or section can add errors",
      ]} />

      <H2>Questions from agencies</H2>
      <H3>Will you contact our client?</H3>
      <P>No. We talk only to you, unless you ask us to join a call.</P>
      <H3>What does it cost after the free audit?</H3>
      <P>We agree a fixed price for each site before work starts. For comparison, stores that come to us directly pay the <A href="/#pricing">prices on our home page</A>.</P>
      <H3>Do you use an accessibility widget?</H3>
      <P>No. We fix the theme code. We never sell or install a widget.</P>
      <H3>Can we tell a client that the store is lawsuit-proof?</H3>
      <P>No, and nobody can honestly promise that. You can say that a person tested the store against WCAG 2.2 AA, and show dated records of each test and fix.</P>
      <P>To see what the audit covers, read our page about the <A href="/shopify-accessibility-audit/">Shopify accessibility audit</A>.</P>
    </Article>
  );
}

/* ---------------------------------------------------------------- */
/*  /about/                                                           */
/* ---------------------------------------------------------------- */
export function AboutPage() {
  return (
    <Article
      label="About"
      title="Hi, I'm Eldi. I run Dardy."
      lead="I'm Eldi Halili, the founder of Dardy. I test Shopify stores for accessibility and fix the theme code. I work from Tirana, Albania. Dardy is for online stores and Shopify agencies in the US."
      byline={false}
    >
      <H2>Why I do this</H2>
      <P>Many online stores look good and still block people. A blind shopper hears "button" where you see a cart icon. The fix is often one line of code, but first a person has to find it.</P>
      <P>My background is in business informatics, and I'm studying for a master's degree in business analytics and AI. I use software to find errors fast. Then I check them by hand, because a scanner can't tell you if a person can buy.</P>

      <H2>What you can expect</H2>
      <List items={[
        "You talk to me from the first email to the last fix.",
        "I report only errors that I have confirmed on your page.",
        "The price is fixed, and you know it before I start.",
        "I tell you what I can't fix, such as code inside an app or most of Shopify's checkout.",
        "I never sell or install an accessibility widget.",
      ]} />

      <H2>Dardy is new</H2>
      <P>I don't have a long client list yet, and I won't pretend that I do. That is why you can see my work before you pay. Stores get 3 real errors free. Agencies get <A href="/shopify-agencies/">one free audit of a client site</A>.</P>
      <P>Write to me at <A href="mailto:hello@dardy.co">hello@dardy.co</A>.</P>
    </Article>
  );
}
