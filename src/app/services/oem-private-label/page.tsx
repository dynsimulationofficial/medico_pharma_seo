import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Private Label & OEM Pharma Manufacturing",
  description:
    "White label, private label or OEM: the one question that decides all of it is whose formula it is. Artwork, pack components and what you own at the end, set out in full.",
  alternates: { canonical: "/services/oem-private-label" },
};

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

/* ------------------------------------------------------------------ *
 * CONTENT NOTE — see the pillar page for the full rule.
 * This page owns: white label vs private label vs OEM, formula
 * ownership, artwork and pack design, and packaging components.
 * No certification, design-capability, MOQ, timeline or exclusivity
 * claim is stated, because none has been evidenced.
 * ------------------------------------------------------------------ */

const trustStrip = [
  ["You own", "Brand, trademark, artwork files and the market"],
  ["The fork", "Whose formula it is"],
  ["Pack", "Your identity, with the manufacturer named where the Rules require"],
  ["Based in", "Mumbai, Maharashtra"],
] as const;

const jumpLinks = [
  ["Compare the three models", "#models"],
  ["Choosing your products", "#products"],
  ["Artwork and pack design", "#artwork"],
  ["Packaging components", "#components"],
  ["Minimums and timeline", "#moq"],
  ["Building a range", "#range"],
  ["FAQs", "#faqs"],
  ["Start your project", "#enquiry"],
] as const;

const modelMatrix = [
  ["Whose formula", "The manufacturer's, unchanged", "The manufacturer's, adjusted for you", "Developed for you"],
  ["Exclusive to you", "No — sold under other brands too", "Partly", "Yes"],
  ["What you can change", "Brand and pack only", "Specification within limits: strength, flavour, pack size", "Formula and specification"],
  ["Minimum order", "Lowest", "Higher", "Highest"],
  ["Lead time", "Fastest", "Weeks", "Months"],
  ["Per-unit cost", "Lowest", "Higher", "Highest"],
  ["Can you move production elsewhere", "No", "No", "Yes"],
  ["Best for", "Testing a market fast", "A controlled, documented brand product", "Product as the differentiator"],
] as const;

const productRoutes = [
  [
    "Existing range, unchanged",
    "Brand and pack",
    "None — the formulation and its stability data already exist",
    "Lowest of the three",
    "No",
  ],
  [
    "Existing formulation, adjusted",
    "Strength, flavour, pack, coating",
    "A trial batch, approved before bulk",
    "Steps up — the batch is yours alone",
    "Partly",
  ],
  [
    "Developed for your brand",
    "Formula and specification",
    "Development and trial batches before the first commercial run",
    "Highest of the three",
    "Yes",
  ],
] as const;

const components = [
  ["Bottles and jars", "Yes", "Yes", "Your own sourcing ties the batch to their pack size", "Lower if you buy at volume"],
  ["Blister film and foil", "Yes", "Rarely", "Printed foil minimums often set the batch floor", "Printed foil costs more than plain"],
  ["Closures, caps and seals", "Yes", "Yes", "Minor", "Minor"],
  ["Desiccants and inserts", "Yes", "—", "None", "Small addition"],
  ["Printed labels", "Yes", "Yes", "Label print minimum can exceed your batch", "Plate cost is one-off"],
  ["Mono cartons", "Yes", "Yes", "Often the real constraint on a first order", "Plate cost is one-off"],
  ["Leaflets and package inserts", "Yes", "Yes", "Print minimum applies", "Small"],
  ["Shippers and outer cartons", "Yes", "Yes", "None", "Small"],
] as const;

const packFormats = [
  ["Tablets and capsules", "Blister, alu-alu, strip, HDPE bottle"],
  ["Syrups and oral liquids", "PET bottle, amber glass, dropper pack, sachet"],
  ["Injectables", "Vial, ampoule, blister tray"],
  ["Creams, ointments and gels", "Lami tube, jar, pump pack"],
  ["Powders and granules", "Sachet, jar, bulk pack"],
] as const;

const launchStages = [
  [
    "01",
    "Product selection",
    "You send the products, molecules or category you want and your approximate quantities; we confirm what is on the ready range and what would need adjusting or developing.",
  ],
  [
    "02",
    "Model and specification agreed",
    "White label, private label or OEM, and the specification that goes with it — strength, flavour, pack size, pack format. This is the stage that sets every number after it.",
  ],
  [
    "03",
    "Documents and agreement",
    "Your drug licence, GST, trademark filing and company papers, then the manufacturing agreement: products, minimum order, pricing basis, lead time, exclusivity and what happens on exit.",
  ],
  [
    "04",
    "Artwork brief",
    "You supply artwork or it is designed to your brief. Pack format is already fixed at this point, which is why it sits at stage two.",
  ],
  [
    "05",
    "Artwork approval and freeze",
    "Digital proof, then your written approval. After the freeze, changes mean a new plate and a new cost.",
  ],
  [
    "06",
    "Trial or sample batch",
    "You approve it against its analytical results before bulk. Skipped on an unchanged white label product; unavoidable on anything adjusted or developed.",
  ],
  [
    "07",
    "Production, quality control and packing",
    "The batch runs under the approved record with in-process checks, finished-product testing against specification, release, then packing to the frozen artwork.",
  ],
  [
    "08",
    "Despatch",
    "Documents compiled and the consignment despatched to your nominated location, with the full batch document set.",
  ],
] as const;

const buyers = [
  ["First product", "One or two SKUs", "White label", "The drug licence, and choosing products"],
  ["First full range", "Three to six SKUs", "Private label", "Artwork system and pack formats"],
  ["Adding a therapeutic line", "Two to four SKUs in one range", "Private label", "How the minimum applies per SKU"],
  ["Replacing a supplier", "Existing range", "Private label or OEM", "Matching an existing specification"],
  ["Pharmacy chain or distributor", "Three to eight SKUs, general range", "White label or private label", "Trademark and the product list"],
] as const;

const faqs = [
  [
    "What is the difference between private label and white label?",
    "How much you can change. White label is an existing product unchanged, sold under your brand and under others' too; private label is that formulation adjusted to your specification — strength, flavour, pack size — and sold only under yours. White label is lower on both minimum order and cost.",
  ],
  [
    "What is the difference between OEM and private label?",
    "Who owns the formula. This is the real fork: on the adjusted route the formulation stays with the manufacturer, so you cannot take it elsewhere. On the developed route it is yours, and you can move production. It costs more per unit, carries a higher minimum and takes months rather than weeks.",
  ],
  [
    "What is private label pharmaceutical manufacturing?",
    "A licensed manufacturer makes a product to your specification and you sell it under your own brand. In practice: an existing formulation, adjusted within agreed limits, packed in your artwork, with the manufacturing unit named as maker and you as the marketing company on the pack.",
  ],
  [
    "What is OEM in the pharmaceutical industry?",
    "OEM stands for original equipment manufacturer, a term borrowed from other industries. In pharmaceutical practice it means a formulation developed exclusively for your brand and produced only for you. ODM, original design manufacturer, means the manufacturer designs the product and the brand owner adopts that design. Suppliers use both words loosely, which is why the definitions on this page are the ones written into the agreement.",
  ],
  [
    "Who owns the formulation?",
    "On the first two routes the formulation stays with the manufacturer, including any adjustment made for you. On the third, where the product is developed for your brand, the formula is yours. Whichever model you pick, get the ownership position written into the agreement rather than implied by it — and ask for that clause before development starts, not after.",
  ],
  [
    "Can I move production to another manufacturer later?",
    "On the developed route, yes — the formula is yours, so you can transfer it. On the other two, no: the formulation is not yours and it does not travel. This is the single largest commitment in the arrangement, which is why portability sits in the comparison table at the top of this page rather than in the small print.",
  ],
  [
    "Is the product exclusive to my brand?",
    "It depends on the model. Unchanged: no, the same product is sold under other brands. Adjusted: partly — your specific change and your pack are yours, the base formulation is not. Developed for you: yes, entirely. Territory or category exclusivity on the middle route is settled in the agreement rather than published, because it depends on the product and the volume.",
  ],
  [
    "What is the minimum order quantity?",
    "It depends on the model and the pack format. White label carries the lowest minimum because it shares a scheduled batch; an adjusted formulation needs its own batch; a developed one needs trial batches first. Printed components often set the real floor — the component table above explains why.",
  ],
  [
    "Who designs the packaging and label artwork?",
    "Either you supply print-ready files or artwork is designed to your brief — tell us which at enquiry, because it changes the brief rather than the answer. Either way every proof is checked against the mandatory declaration list before plates are made, which is the check that most often catches a missing storage line or Rx symbol on a first pack.",
  ],
  [
    "What artwork files should I supply?",
    "Vector source files are the safe answer, with brand colours specified rather than approximated, and physical space left in the layout for batch coding from the start. If you have a logo and nothing else, say so at enquiry stage. Designers who have not worked on pharmaceutical packs before consistently miss the storage-condition line, the Rx symbol and the space batch coding needs.",
  ],
  [
    "Who supplies the bottles, cartons and foils?",
    "Either side can — and it changes your price and your minimum order. Components can be bought on your behalf, or you can source bottles, closures, labels or cartons yourself. Printed components carry their own print minimums, which are often the real constraint on a first order rather than the batch size.",
  ],
  [
    "Can I launch several products at once?",
    "Yes, and most brands do — two or three SKUs rather than one, because a distributor stocking a single product has little reason to keep the line. Products added later join the existing agreement and inherit the established artwork system. Whether the minimum applies per SKU or across a multi-product order is confirmed with your quotation.",
  ],
  [
    "Do I need a drug licence and a registered trademark?",
    "Yes to the licence — a wholesale drug licence held by you, needed even though you are not manufacturing, because you will store and distribute. On the trademark, a filing receipt is enough to begin. What should not happen is an unprotected brand printed on a pack. The full document list is on the third-party manufacturing page.",
  ],
] as const;

const relatedServices = [
  [
    "Pharmaceutical manufacturing",
    "Dosage forms, the order process, packaging and batch documentation in full.",
    "/services/pharmaceutical-manufacturing",
  ],
  [
    "Pharmaceutical contract manufacturing",
    "Batch economics, cost structure, agreement terms, IP and exclusivity.",
    "/services/contract-manufacturing",
  ],
  [
    "Third-party pharmaceutical manufacturing",
    "Drug licence, loan licence, documents and statutory label compliance.",
    "/services/third-party-manufacturing",
  ],
  [
    "Pharmaceutical export services",
    "Incoterms, importer sourcing and destination registration.",
    "/services/export-services",
  ],
] as const;

export default function OemPrivateLabelPage() {
  /* FAQPage schema deliberately omitted — FAQ rich results deprecated 7 May 2026. */
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Private Label and OEM Pharmaceutical Manufacturing",
    provider: { "@type": "Organization", name: "Medico Pharma Healthcare" },
    areaServed: { "@type": "Country", name: "India" },
    serviceType: "Private Label and OEM Pharmaceutical Manufacturing",
    description:
      "White label, private label and OEM pharmaceutical manufacturing coordination, covering formula ownership, artwork and pack design, and packaging components.",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "/" },
      { "@type": "ListItem", position: 2, name: "Services", item: "/services" },
      { "@type": "ListItem", position: 3, name: "Private Label & OEM" },
    ],
  };

  return (
    <main className="pmx-page svc-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* ---------- HERO ---------- */}
      <section className="pmx-hero">
        <div className="pmx-hero-orb pmx-hero-orb-a" aria-hidden="true" />
        <div className="pmx-hero-orb pmx-hero-orb-b" aria-hidden="true" />

        <div className="pmx-container pmx-hero-grid">
          <div className="pmx-hero-copy">
            <span className="svc-eyebrow">Private label & OEM</span>
            <h1 className="hero-anim" style={{ animationDelay: "180ms" }}>
              Private Label &amp; OEM Pharmaceutical <em>Manufacturing in India</em>
            </h1>

            <p className="pmx-anim" style={delay(260)}>
              Your brand, your range, no plant. Pick from an existing formulation or develop one that belongs to
              you alone — and know which of those you are buying before you commit.
            </p>

            <div className="pmx-hero-actions pmx-anim" style={delay(360)}>
              <a href="#enquiry" className="pmx-button pmx-button-solid">
                Start your private label project <span aria-hidden="true">→</span>
              </a>
              <a href="#models" className="pmx-button pmx-button-quiet">
                Compare the three models <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="svc-hero-media">
            <div className="svc-hero-frame">
              <Image
                src="/images/services/oem-private-label.webp"
                alt="Operator at a control panel beside a filling line in a pharmaceutical cleanroom"
                width={1000}
                height={800}
                priority
                sizes="(max-width: 980px) 100vw, 46vw"
              />
            </div>
            <div className="svc-hero-badge">
              <b>Your brand</b>
              <span>Your artwork, your files</span>
            </div>
          </div>
        </div>

        <div className="pmx-container">
          <div className="pmx-service-ledger svc-trust pmx-reveal">
            {trustStrip.map(([label, value]) => (
              <div className="pmx-service-ledger-row" key={label}>
                <span className="pmx-kicker">{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- POSITIONING ---------- */}
      <section className="pmx-section pmx-intro">
        <div className="pmx-container">
          <p>
            Medico Pharma Healthcare arranges private label and OEM pharmaceutical manufacturing from Mumbai,
            Maharashtra, for companies that want a range of their own without owning a plant. That covers
            everything from choosing a product off an existing list to developing a formulation that exists only
            for you, and the pack that goes out carries your name, your artwork and your trademark.
          </p>
          <p>
            What you own at the end of it is the part worth being precise about. You own the brand, the trademark,
            the artwork files and the market you build with them. What varies between the three models — white
            label, private label and OEM — is whether you also own the formula.
          </p>
          <p>
            That single question decides everything else. Exclusivity, minimum order, lead time, per-unit cost and
            whether you can ever move production elsewhere all follow from it, which is why the comparison sits at
            the top of this page rather than two-thirds of the way down.
          </p>

          <nav className="pmx-related-list" aria-label="On this page">
            {jumpLinks.map(([label, href]) => (
              <a key={href} href={href} className="pmx-text-link">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ---------- MODELS ---------- */}
      <section className="pmx-section pmx-capabilities" id="models">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">01</span>
            <h2>Which of the three models you actually want</h2>
          </div>

          <p className="pmx-heading-copy">
            Most pages in this category compare the three models on axes where all three give the same answer —
            your own brand, your choice of product, custom packaging, multiple dosage forms. All true, all
            identical, and none of it a decision. The axis that decides everything is whose formula it is.
          </p>

          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Factor</th>
                  <th>White label</th>
                  <th>Private label</th>
                  <th>OEM</th>
                </tr>
              </thead>
              <tbody>
                {modelMatrix.map(([factor, white, priv, oem]) => (
                  <tr key={factor}>
                    <td>{factor}</td>
                    <td>{white}</td>
                    <td>{priv}</td>
                    <td>{oem}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3>White label</h3>
          <p>
            An existing product, unchanged, sold under your brand name — and under other brands too. The fastest
            and cheapest way onto a shelf, because the formulation is already approved and the line is already
            running: you are buying brand and pack, nothing more. Suits a distributor testing whether a molecule
            moves in their territory before committing to anything exclusive.
          </p>

          <h3>Private label</h3>
          <p>
            An existing formulation, adjusted to your specification, sold only under your brand within the limits
            agreed. It sits between white label and full custom development — more customisation, covering
            strength, flavour, pack size and pack format, but less than a bespoke formulation — and with that come
            higher minimum order quantities, longer lead times and a higher per-unit cost. The normal choice for a
            brand that intends to keep selling a product rather than test it.
          </p>

          <h3>OEM</h3>
          <p>
            A formulation developed for your brand and made for nobody else. The product is built to your
            specification — actives, strengths, release profile, pack — and production runs only against your
            orders. It carries the highest minimum order and a development phase measured in months rather than
            weeks. In exchange you get the one thing the other two models cannot give you: the formula is yours, so
            you can move production elsewhere later.
          </p>

          <h3>Which one fits your business</h3>
          <div className="pmx-quality-list">
            <div>
              <strong>Testing a market, or price-led</strong>
              <p>White label. Lowest cost, fastest, no exclusivity.</p>
            </div>
            <div>
              <strong>Building a brand you intend to keep</strong>
              <p>Private label. Your specification, your pack, controlled and documented.</p>
            </div>
            <div>
              <strong>The product itself is your differentiator</strong>
              <p>OEM. Your formula, exclusive, portable.</p>
            </div>
            <div>
              <strong>Not sure</strong>
              <p>Say so on the enquiry form. It is the most useful answer on it, and it tells us which conversation to have before we call you.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- PRODUCTS ---------- */}
      <section className="pmx-section pmx-models-section" id="products">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">02</span>
            <h2>Choosing your products: ready range or custom development</h2>
          </div>

          <p className="pmx-heading-copy">
            A project starts with a choice of product, not a choice of manufacturer. Three routes, and what
            separates them is time and minimum order rather than quality — every one runs on the same lines, under
            the same quality system, with the same batch documentation.
          </p>

          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Route</th>
                  <th>What you can change</th>
                  <th>Development needed</th>
                  <th>Minimum order</th>
                  <th>Exclusive</th>
                </tr>
              </thead>
              <tbody>
                {productRoutes.map(([route, change, dev, moq, exclusive]) => (
                  <tr key={route}>
                    <td>{route}</td>
                    <td>{change}</td>
                    <td>{dev}</td>
                    <td>{moq}</td>
                    <td>{exclusive}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            Most first ranges come from the existing route, because it is the only one that gets you a despatch in
            weeks. Adjusting a formulation needs a trial batch approved before bulk runs, and the minimum steps up
            because the batch is now yours alone rather than shared across brands. Developing from the brief up —
            actives, strengths, release profile, excipients, pack format — gives you a product that exists for you
            and nobody else, and a formula that is portable.
          </p>

          <p>
            <Link href="/products" className="pmx-text-link">
              Browse the product categories we supply →
            </Link>
          </p>
        </div>
      </section>

      {/* ---------- ARTWORK ---------- */}
      <section className="pmx-section pmx-quality-section" id="artwork">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">03</span>
            <h2>Artwork, pack design and brand identity</h2>
          </div>

          <p className="pmx-heading-copy">
            The pack is the only part of this product your customer ever sees. This is the section competitors
            leave as a bullet point, and it is where most first-time brand owners actually get stuck.
          </p>

          <h3>Who designs the artwork</h3>
          <p>
            Either you supply print-ready files or artwork is designed to your brief — tell us which at enquiry
            stage, because it changes the brief rather than the answer. What a brand owner needs most is not a
            logo; it is somebody who knows which declarations are mandatory before the file goes to plate.
          </p>

          <h3>What you supply, and in what format</h3>
          <p>
            Vector source files are the safe answer, with brand colours specified rather than approximated, and
            physical space left in the layout for batch coding from the start. If you have a logo and nothing else,
            say so at enquiry stage. Designers who have not worked on pharmaceutical packs before consistently miss
            the storage-condition line, the Rx symbol and the space batch coding needs.
          </p>

          <h3>Label, foil and carton artwork</h3>
          <p>
            Every printed component is covered: the label, the blister foil, the mono carton, the shipper and the
            leaflet. All are handled against one artwork set so the range stays visually consistent across pack
            formats. It gets more complicated with each extra format, which is why pack format is settled before
            design starts rather than after.
          </p>

          <h3>The approval and artwork-freeze stage</h3>
          <p>
            You receive a proof, and nothing goes to plate without your written approval. After that point the
            artwork is frozen: coding checks and packing verification run against the frozen file, and changes mean
            a new plate and a new cost. That discipline exists because an unfrozen file and a running line are how
            the wrong MRP reaches the market.
          </p>

          <h3>Who owns the artwork and the brand</h3>
          <p>
            You do, and it should be written into the agreement rather than implied by it. Your brand name, your
            trademark, your artwork files and your pack design stay yours throughout and after, and your pack
            design is not put on another client&apos;s product. If you leave, the artwork files leave with you —
            which is the fear every first-time brand owner arrives with, and the reason it belongs in writing
            rather than on a call.
          </p>

          <p>
            <Link href="/services/third-party-manufacturing" className="pmx-text-link">
              Which declarations are legally mandatory, and who answers for each line →
            </Link>{" "}
            Design lives here. Statutory compliance lives there.
          </p>
        </div>
      </section>

      {/* ---------- COMPONENTS ---------- */}
      <section className="pmx-section pmx-why-section" id="components">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">04</span>
            <h2>Packaging components: who supplies what</h2>
          </div>

          <p className="pmx-heading-copy">
            Bottles, blisters, closures, desiccants, printed labels and cartons are either bought on your behalf or
            supplied by you. Who buys them, and in what quantity, changes both your unit cost and your minimum
            order — and printed components are usually what sets the real floor, not the manufacturing batch size.
          </p>

          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Component</th>
                  <th>We can supply</th>
                  <th>You may supply</th>
                  <th>Effect on your minimum</th>
                  <th>Effect on unit cost</th>
                </tr>
              </thead>
              <tbody>
                {components.map(([component, we, you, moq, cost]) => (
                  <tr key={component}>
                    <td>{component}</td>
                    <td>{we}</td>
                    <td>{you}</td>
                    <td>{moq}</td>
                    <td>{cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            This is why a bare low-minimum claim means nothing without a pack format attached. A tablet in a
            blister with a printed carton has three separate print minimums behind it; the same tablet in a plain
            HDPE bottle with a wrap label has one. If your target launch quantity is tight, tell us at enquiry
            stage and we will quote the pack format that gets you closest rather than the one that looks best.
          </p>

          <h3>Pack formats by dosage form</h3>
          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Dosage form</th>
                  <th>Pack formats available</th>
                </tr>
              </thead>
              <tbody>
                {packFormats.map(([form, formats]) => (
                  <tr key={form}>
                    <td>{form}</td>
                    <td>{formats}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            Blister orders and bottle orders carry different component minimums, and tube packaging has its own —
            lami tube printing is the longest-lead component in the list. Settle the format before artwork starts,
            because changing it afterwards means a new design round and new tooling.
          </p>
        </div>
      </section>

      {/* ---------- MOQ AND TIMELINE ---------- */}
      <section className="pmx-section pmx-ledger-section" id="moq">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">05</span>
            <h2>Minimums, timeline and your launch step by step</h2>
          </div>

          <p className="pmx-heading-copy">
            The three models carry genuinely different numbers, and that difference is what makes the comparison at
            the top of this page real rather than theoretical. Exact figures for your product and pack are
            confirmed with your quotation.
          </p>

          <h3>Why the minimum differs by model</h3>
          <p>
            These are batch economics rather than sales policy. White label shares a scheduled batch, so the
            minimum is lowest. An adjusted formulation needs a batch of its own, so it steps up. A developed
            formulation needs trial batches before the commercial one, so it steps up again. A genuinely low
            minimum is possible, but only on the white label route and only in the pack formats whose printed
            components allow it.
          </p>

          <h3>What delays a launch</h3>
          <p>
            Four things, in order of how often they do it: artwork revisions after proofing, a trial batch that
            needs a second attempt, printed component lead times, and a trademark not yet filed. Any lead time
            quoted by anyone, including us, assumes none of those four.
          </p>

          <h3>Cost</h3>
          <p>
            We publish no rate list, because the figure turns on five things that change per order: the active
            ingredient, batch size, pack format, who supplies the printed components, and which of the three models
            you choose. Cost rises as you move along the three routes — unchanged is cheapest, developed-for-you is
            dearest — and that ranking holds regardless of product.
          </p>

          <h3>Your launch, step by step</h3>
          <p>
            Eight stages. The process is the same whichever model you pick; what changes is how long stages two and
            six take. A repeat order against frozen artwork and an approved formulation skips stages two to six
            entirely.
          </p>

          <div className="pmx-service-ledger svc-steps pmx-reveal">
            {launchStages.map(([code, title, body]) => (
              <div className="pmx-service-ledger-row" key={code}>
                <span className="pmx-kicker">{code}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </div>
            ))}
          </div>

          <p>
            <Link href="/services/contract-manufacturing" className="pmx-text-link">
              Batch economics across dosage forms, and the full cost structure →
            </Link>
          </p>
        </div>
      </section>

      {/* ---------- RANGE ---------- */}
      <section className="pmx-section pmx-glance-section" id="range">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">06</span>
            <h2>Building a range under one brand</h2>
          </div>

          <p className="pmx-heading-copy">
            A new brand launching several products with one partner is the normal case, not the exception. Planning
            for it from the first order costs nothing; retro-fitting it costs an artwork round per SKU.
          </p>

          <div className="pmx-quality-list">
            <div>
              <strong>Starting with two or three SKUs</strong>
              <p>
                Most brands launch with two or three products rather than one, because a distributor stocking a
                single SKU has little reason to keep the line. Pick products that sell to the same prescriber and
                your sales effort compounds instead of splitting.
              </p>
            </div>
            <div>
              <strong>Building across dosage forms</strong>
              <p>
                A tablet, a syrup and a topical under one brand reads as a real range rather than a trial. You can
                widen the range without adding a second manufacturer and a second set of paperwork.
              </p>
            </div>
            <div>
              <strong>Keeping pack design consistent</strong>
              <p>
                One artwork system, applied across formats — shared colour palette, shared logo placement, shared
                typography, with the format-specific declarations changing underneath. Decide this at the first
                pack, not the fourth. A range designed one SKU at a time looks like three brands on a shelf.
              </p>
            </div>
            <div>
              <strong>Adding SKUs later</strong>
              <p>
                New products join an existing agreement rather than needing a new one, and artwork for an added SKU
                inherits the established system. Tell us the intended shape of the range at the start even if you
                only order the first two.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- BUYERS ---------- */}
      <section className="pmx-section pmx-audience-section">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">07</span>
            <h2>Who we arrange these for</h2>
          </div>

          <p className="pmx-heading-copy">
            What changes between these five is not the manufacturing. It is how much of the brand already exists,
            and therefore which of the three models fits.
          </p>

          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Buyer</th>
                  <th>Typical starting range</th>
                  <th>Best-fit model</th>
                  <th>Usually needs help with</th>
                </tr>
              </thead>
              <tbody>
                {buyers.map(([buyer, range, model, help]) => (
                  <tr key={buyer}>
                    <td>{buyer}</td>
                    <td>{range}</td>
                    <td>{model}</td>
                    <td>{help}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            A first product almost always starts on the unchanged route, because the point is to find out whether
            the product moves before paying for exclusivity. A first full range is the group that benefits most
            from settling pack formats before design starts. Replacing a supplier means you already have the brand,
            the market and the artwork — bring your current specification and artwork files and we quote against
            them directly. For a pharmacy chain or distributor, moving to own label is usually the highest-margin
            change the business makes, because the shelf and the customer already exist.
          </p>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="pmx-section pmx-faq-section" id="faqs">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">08</span>
            <h2>Frequently asked questions</h2>
          </div>

          <div className="pmx-quality-copy pmx-reveal">
            {faqs.map(([question, answer]) => (
              <div key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- ENQUIRY ---------- */}
      <section className="pmx-section pmx-enquiry-section" id="enquiry">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">09</span>
            <h2>Start your private label or OEM project</h2>
          </div>

          <p className="pmx-heading-copy">
            Send your products and we reply with the model that fits, a minimum order, rates and a launch timeline.
            If you are not sure which of the three models you want, say so in the message — it is the most useful
            thing you can tell us.
          </p>

          <ContactForm />
        </div>
      </section>

      {/* ---------- TERMINOLOGY ---------- */}
      <section className="pmx-section pmx-intro">
        <div className="pmx-container">
          <h2>What buyers call this arrangement</h2>
          <p>
            Four words, loosely used, often for the same thing. White label and private label both mean somebody
            else makes it and you sell it under your brand; the difference is whether the formulation was adjusted
            for you. OEM in pharmaceutical use means a formulation developed exclusively for you. ODM means you
            adopt a design the manufacturer created. Suppliers mix all four freely, which is why the definitions at
            the top of this page are the ones used in the agreement.
          </p>
          <p>
            Contract manufacturing and third-party manufacturing describe the same arrangement from the commercial
            and regulatory side rather than the brand side — those have their own pages.
          </p>
        </div>
      </section>

      {/* ---------- RELATED ---------- */}
      <section className="pmx-section pmx-related-section">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <h2>Related services</h2>
          </div>

          <div className="pmx-related-list">
            {relatedServices.map(([title, body, href]) => (
              <article className="pmx-related-row pmx-reveal" key={href}>
                <div className="svc-card-media">
                  <Image
                    src={`/images/services/${href.split("/").pop()}.webp`}
                    alt=""
                    width={420}
                    height={236}
                    loading="lazy"
                    sizes="(max-width: 760px) 100vw, 300px"
                  />
                </div>
                <div className="svc-card-body">
                  <h3>
                    <Link href={href}>{title}</Link>
                  </h3>
                  <p>{body}</p>
                  <span className="svc-card-go">
                    Read the page <span aria-hidden="true">&rarr;</span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
