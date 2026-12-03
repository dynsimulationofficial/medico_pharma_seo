import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Pharmaceutical Manufacturing in India",
  description:
    "Tablets, capsules, syrups, injectables and ointments produced through our manufacturing partner facilities in India, documented batch by batch and packed under your own brand.",
  alternates: { canonical: "/services/pharmaceutical-manufacturing" },
};

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

/* ------------------------------------------------------------------ *
 * CONTENT NOTE
 * Medico Pharma coordinates production through manufacturing partner
 * facilities. Nothing on this page claims a certification, licence,
 * laboratory, capacity figure, MOQ, lead time or facility feature that
 * has not been evidenced. Where a buyer needs such a figure the page
 * says it is confirmed at enquiry, which is accurate and verifiable.
 * Do not add a certification claim here without the certificate in hand.
 * ------------------------------------------------------------------ */

const trustStrip = [
  ["Based in", "Mumbai, Maharashtra"],
  ["Dosage forms", "Oral solids, liquids, semi-solids and injectables"],
  ["Models", "Contract, third-party, private label and OEM"],
  ["Supply", "Pan-India despatch, export enquiries welcome"],
] as const;

const jumpLinks = [
  ["Dosage forms", "#dosage-forms"],
  ["How an order runs", "#process"],
  ["What sets cost and minimums", "#economics"],
  ["Packaging and labelling", "#packaging"],
  ["Batch documentation", "#documents"],
  ["What to ask any manufacturer", "#checks"],
  ["FAQs", "#faqs"],
  ["Get a quote", "#enquiry"],
] as const;

const dosageForms = [
  [
    "Tablets",
    "Uncoated, film-coated, enteric-coated, dispersible, chewable, sustained-release, bilayer",
    "Blister, alu-alu, strip, HDPE bottle",
  ],
  [
    "Capsules",
    "Hard gelatin, HPMC vegetarian, powder fill, pellet fill, combination fill",
    "Blister, alu-alu, HDPE bottle",
  ],
  [
    "Syrups and oral liquids",
    "Syrup, suspension, dry syrup, oral drops, elixir",
    "PET and amber glass bottles, dropper packs",
  ],
  [
    "Injectables",
    "Liquid vial, ampoule, dry powder injection",
    "Vial with flip-off seal, ampoule, blister tray",
  ],
  [
    "Ointments and creams",
    "Ointment, cream, gel, lotion, topical solution",
    "Lami tube, aluminium tube, jar, pump pack",
  ],
  [
    "Derma and skin care",
    "Cream, gel, face wash, serum, soap, sunscreen",
    "Lami tube, pump bottle, jar, sachet",
  ],
  [
    "Generic formulations",
    "Any form above, subject to the molecule and the partner facility",
    "All formats above",
  ],
] as const;

const processSteps = [
  [
    "01",
    "Requirement assessment",
    "You send the product name or molecule, strength, dosage form, pack format and approximate annual quantity. We confirm whether it can be placed with an existing partner facility or needs development.",
    "You provide: product list and target packs.",
  ],
  [
    "02",
    "Formulation review",
    "The requirement is checked against the formulation masters available to us, or planned for development where it is new. Where you are moving a product in from another site, technology transfer is handled at this step.",
    "You provide: your formulation and specification, if you hold one.",
  ],
  [
    "03",
    "Production planning",
    "Batch size, production slot, active ingredient source and packing material are fixed, and a firm quotation is issued with the minimum order quantity and the lead time on it.",
    "You provide: purchase order, drug licence copy, artwork for approval.",
  ],
  [
    "04",
    "Manufacturing",
    "The batch is produced at the nominated facility under its approved batch record, with in-process checks at each stage.",
    "You provide: nothing at this stage.",
  ],
  [
    "05",
    "Packaging",
    "Primary and secondary packing to your approved artwork and pack size.",
    "You provide: approved artwork, and your own packing material where you supply it.",
  ],
  [
    "06",
    "Labelling",
    "Labels and cartons carry your brand, the manufactured-by and marketed-by entries, batch number, manufacturing and expiry dates, and the statutory declarations.",
    "You provide: final label approval in writing.",
  ],
  [
    "07",
    "Despatch",
    "The batch is released, documents are compiled and the consignment goes to your nominated location.",
    "You provide: despatch instructions and transporter preference.",
  ],
] as const;



const models = [
  [
    "Contract manufacturing",
    "You hold the brand and the market; the nominated facility holds the plant, the licence and the capacity. For a settled portfolio with predictable volumes, with production bookable ahead.",
    "/services/contract-manufacturing",
    "MOQ by form, cost structure, agreement terms, IP and exclusivity",
  ],
  [
    "Third-party manufacturing",
    "Add products to your range without building a plant. You market under your own brand and the pack carries both entries. The usual route for marketing companies and PCD businesses.",
    "/services/third-party-manufacturing",
    "The four documents you need, loan licensing, label compliance",
  ],
  [
    "Private label and OEM",
    "Your brand name, your artwork, your pack design. Suits ranges where presentation is part of the product: derma, nutraceutical and consumer-facing lines.",
    "/services/oem-private-label",
    "Formula ownership, artwork, packaging components",
  ],
  [
    "Export supply",
    "Coordination and documentation for overseas markets, including the certificates an importer and a destination regulator ask for before a consignment clears.",
    "/services/export-services",
    "Market tiers, registration, Incoterms, shipping documents",
  ],
] as const;

const packFormats = [
  ["Tablets", "Blister, alu-alu, strip, HDPE bottle"],
  ["Capsules", "Blister, alu-alu, HDPE bottle"],
  ["Syrups and oral liquids", "PET bottle, amber glass bottle, dropper pack"],
  ["Dry syrup", "Glass or PET bottle with measuring cup"],
  ["Injectable vials and ampoules", "Vial with flip-off seal, ampoule, blister tray"],
  ["Dry powder injection", "Vial with flip-off seal, carton with diluent ampoule"],
  ["Ointments, creams and gels", "Lami tube, aluminium tube, jar, pump pack"],
  ["Derma washes and lotions", "Flip-top bottle, pump bottle, sachet"],
] as const;

const batchDocuments = [
  "Certificate of analysis — product, batch number, manufacturing and expiry dates, and test results against specification",
  "Batch manufacturing record extract",
  "Batch packaging record extract",
  "Packing list with batch numbers and quantities",
  "Invoice and e-way bill",
  "Material safety data sheet",
  "Product technical data sheet",
  "Any further documents your market requires",
] as const;

const buyerChecks = [
  [
    "Ask for the certificate with its scope page attached",
    "A GMP certificate on its own tells you very little. The scope page is the part worth reading: it names which dosage forms and sections are actually covered. A certificate shown without it does not tell you whether a facility is certified for your form. This applies to us and to everyone else you shortlist.",
  ],
  [
    "Read the licence schedule, not the certificate",
    "A manufacturing licence that covers tablets does not cover injectables, and one that covers general oral solids does not cover beta-lactams. Ask for the licence copy and check it against the issuing authority's own records.",
  ],
  [
    "Ask who holds the licence for your product",
    "Get the answer in writing before anything is produced. The licence holder carries the manufacturing liability, and that is a different question from who you are buying from.",
  ],
  [
    "Ask about segregation before placing an antibiotic range",
    "Beta-lactam products need segregation — a separate block with its own air handling, entry and dedicated equipment. Cross-contamination of a non-beta-lactam product is a recall, not a correction. Ask to see the block before you order, from any supplier.",
  ],
  [
    "Ask for the on-time despatch record",
    "A supplier who will not give you that figure has usually never measured it. Ask three suppliers for it and compare what comes back — the answers differ far more than the websites do.",
  ],
  [
    "Treat ranked supplier lists with suspicion",
    "Published lists of the top manufacturers in India are mostly paid placements, and they tell you nothing about whether any of those companies is licensed for your dosage form. Judge on licence scope, minimum order, lead time and on-time record instead.",
  ],
] as const;

const faqs = [
  [
    "Which dosage forms can you arrange?",
    "Oral solids, liquids, semi-solids and injectables: tablets, capsules, syrups and oral liquids, ointments and topicals, derma and skin care ranges, and generic formulations across those forms. Each form carries its own minimum batch size and lead time, confirmed against your actual product and volume at enquiry. A range spanning several forms is planned as a single order rather than split across suppliers.",
  ],
  [
    "What is the minimum order quantity?",
    "It depends on the dosage form, and within a form it moves again with the formulation, the pack format and the flavour. It is a batch-economics number rather than a sales policy: below a certain size the per-unit price rises faster than any discount can absorb. Tell us the form, the pack and your target volume and we confirm the nearest practical batch size with the quotation.",
  ],
  [
    "What drives the cost of a manufacturing order?",
    "Four things, in order of impact: active ingredient cost, batch size, pack format and dosage form. Active cost and batch size account for most of the gap between two quotations for the same product. Two quotations are only comparable if they are at the same batch size and the same pack, so always ask for both figures.",
  ],
  [
    "Can you manufacture using my own formulation?",
    "Yes. Your formulation is reviewed against what the nominated facility can run, a trial batch is produced and shared with you, and commercial production follows once you approve it. Your formulation and specification remain yours, and that is written into the manufacturing agreement rather than implied by it.",
  ],
  [
    "Do I need a drug licence to sell medicines under my own brand?",
    "Yes. To market medicines under your own brand in India you need a drug licence — in practice a wholesale drug licence for the premises you trade from — together with GST registration and a brand name you have cleared for use. The manufacturing licence sits with the manufacturing unit; you hold the licence to sell. The full document list is on the third-party manufacturing page.",
  ],
  [
    "Who holds the manufacturing licence for the product?",
    "The manufacturing unit does. On a third-party, contract or private label arrangement the licence stays with the facility, and the pack carries both entries: manufactured by the unit and marketed by you. Under a loan licence arrangement the position is different, and that is covered on the third-party manufacturing page.",
  ],
  [
    "What shelf life is assigned to the products?",
    "Shelf life is assigned on stability data for that specific formulation and pack rather than by convention, which is why the same molecule can carry a different shelf life in a blister and in an HDPE bottle. The figure for your product is confirmed at quotation.",
  ],
  [
    "Can I visit the facility before placing an order?",
    "Facility visits and technical audits can be arranged by appointment with the nominated manufacturing unit, and you should ask. A facility that has never been audited by a client has not been tested.",
  ],
  [
    "What documents must I provide before production starts?",
    "Your drug licence copy, GST registration, a purchase order, approved artwork, and your brand name with evidence that it is clear to use. Where you supply your own formulation, add the formulation and its specification. Where you supply your own packing material, add its specification too. We confirm the full list in writing at quotation stage.",
  ],
  [
    "Do you publish a price list?",
    "No. A rate list cannot account for active ingredient cost, batch size or pack format, which are what actually set the price, and costs move with the raw material market. Send your product, pack and volume and you get a firm quotation instead.",
  ],
] as const;

const relatedServices = [
  [
    "Pharmaceutical contract manufacturing",
    "MOQ by dosage form, cost structure, agreement terms, IP and exclusivity.",
    "/services/contract-manufacturing",
  ],
  [
    "Third-party pharmaceutical manufacturing",
    "The four documents you need, loan licensing, statutory label compliance.",
    "/services/third-party-manufacturing",
  ],
  [
    "Private label and OEM manufacturing",
    "Your brand, your artwork, your pack design, and who owns the formula.",
    "/services/oem-private-label",
  ],
  [
    "Pharmaceutical export services",
    "Market tiers, registration, Incoterms and destination documents.",
    "/services/export-services",
  ],
] as const;

export default function PharmaceuticalManufacturingPage() {
  /* FAQPage schema is deliberately omitted. Google stopped showing FAQ rich
     results on 7 May 2026, so the markup produces nothing. The questions are
     kept as real h3 elements, which still earns its place for readers,
     screen readers and answer engines. */
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Pharmaceutical Manufacturing Services",
    provider: { "@type": "Organization", name: "Medico Pharma Healthcare" },
    areaServed: { "@type": "Country", name: "India" },
    serviceType: "Pharmaceutical Manufacturing",
    description:
      "Coordination of pharmaceutical manufacturing across oral solids, liquids, semi-solids and injectables through partner facilities in India, with batch documentation and own-brand packing.",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "/" },
      { "@type": "ListItem", position: 2, name: "Services", item: "/services" },
      { "@type": "ListItem", position: 3, name: "Pharmaceutical Manufacturing" },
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
            <span className="svc-eyebrow">Pharmaceutical manufacturing</span>
            <h1 className="hero-anim" style={{ animationDelay: "180ms" }}>
              Pharmaceutical Manufacturing Services in <em>India</em>
            </h1>

            <p className="pmx-anim" style={delay(260)}>
              Tablets, capsules, syrups, injectables, ointments and derma ranges produced through our
              manufacturing partner facilities, documented batch by batch and delivered ready for your label.
            </p>

            <div className="pmx-hero-actions pmx-anim" style={delay(360)}>
              <a href="#enquiry" className="pmx-button pmx-button-solid">
                Request a manufacturing quote <span aria-hidden="true">→</span>
              </a>
              <a href="#dosage-forms" className="pmx-button pmx-button-quiet">
                See the dosage forms <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="svc-hero-media">
            <div className="svc-hero-frame">
              <Image
                src="/images/services/pharmaceutical-manufacturing.webp"
                alt="Technicians in cleanroom gowning monitoring a tablet production line"
                width={1000}
                height={800}
                priority
                sizes="(max-width: 980px) 100vw, 46vw"
              />
            </div>
            <div className="svc-hero-badge">
              <b>Mumbai, Maharashtra</b>
              <span>Partner facilities</span>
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
            Medico Pharma Healthcare is a Mumbai-based pharmaceutical company that arranges pharmaceutical
            manufacturing through partner facilities on behalf of companies selling finished formulations under
            their own brand names. Tablets, capsules, syrups, injectables, ointments and derma ranges are made, packed, documented
            and despatched against your order.
          </p>
          <p>
            Every order follows the same route: your requirement is reviewed against the formulation masters
            available to us, a batch is planned and costed, production runs at the nominated facility under an
            approved batch record with in-process checks at each stage, and the consignment leaves with its
            certificate of analysis. Your quality and regulatory files stay complete without you chasing paperwork
            after delivery.
          </p>
          <p>
            Minimum batch sizes are set by batch economics rather than sales policy. Send your product list and you
            receive a firm quotation with the minimum and the lead time on it, rather than a price list that would
            be wrong for most enquiries anyway.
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

      {/* ---------- DOSAGE FORMS ---------- */}
      <section className="pmx-section pmx-capabilities" id="dosage-forms">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">01</span>
            <h2>Finished dosage form manufacturing capabilities</h2>
          </div>

          <p className="pmx-heading-copy">
            Our manufacturing coverage spans oral solid dosage, liquid orals, semi-solid formulation and sterile
            parenteral products. Where your range spans more than one form, it is planned as a single order rather
            than split across suppliers — which is usually where delays and documentation gaps start.
          </p>

          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Dosage form</th>
                  <th>Variants produced</th>
                  <th>Pack formats</th>
                </tr>
              </thead>
              <tbody>
                {dosageForms.map(([form, variants, packs]) => (
                  <tr key={form}>
                    <td>{form}</td>
                    <td>{variants}</td>
                    <td>{packs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            Minimum order quantity and lead time vary by dosage form and by pack format, and both are quoted
            against your actual product and volume rather than published as a single figure. Tell us the form, the
            pack and the approximate quantity and we confirm both at enquiry.
          </p>

          <p>
            Lead times run from approved artwork and purchase order, not from enquiry — which is why artwork is the
            step worth moving first. A formulation that is new to the nominated facility takes longer, because
            development, a trial batch and stability all come before the commercial run.
          </p>

          <h3>Bring your formulation, or start from a molecule</h3>
          <p>
            Bring your own formulation and we place it as it stands. Bring a molecule and a strength and the
            formulation is developed for you. Either way a trial batch is produced and shared with you before
            commercial production, so if a formulation does not behave on the available equipment you find out at
            trial-batch cost rather than commercial-batch cost.
          </p>

          <h3>Antibiotics and other segregated categories</h3>
          <p>
            Beta-lactam products, hormones and cytotoxics require segregation — a separate block with its own air
            handling, entry and dedicated equipment. Segregation is not a preference in these categories, because
            cross-contamination of a non-segregated product is a recall rather than a correction. Where your range
            includes one of them, tell us at enquiry and we will confirm which partner facility is appropriate and
            arrange for you to see the block before you place an order.
          </p>

          <p>
            <Link href="/products" className="pmx-text-link">
              Browse the product categories we supply →
            </Link>
          </p>
        </div>
      </section>

      {/* ---------- PROCESS ---------- */}
      <section className="pmx-section pmx-ledger-section" id="process">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">02</span>
            <h2>How a pharmaceutical manufacturing order runs, step by step</h2>
          </div>

          <p className="pmx-heading-copy">
            Seven steps from enquiry to despatch. Each one names what we do and what we need from you, because the
            step that stalls a launch is almost always the one where nobody said who owed what. Timings for each
            step are confirmed with your quotation, against your actual product and batch size.
          </p>

          <div className="pmx-service-ledger svc-steps pmx-reveal">
            {processSteps.map(([code, title, body, handover]) => (
              <div className="pmx-service-ledger-row" key={code}>
                <span className="pmx-kicker">{code}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <p>
                    <strong>{handover}</strong>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- COST AND MINIMUMS ---------- */}
      <section className="pmx-section pmx-models-section" id="economics">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">03</span>
            <h2>What sets your cost and your minimum order</h2>
          </div>

          <p className="pmx-heading-copy">
            We publish no prices, because a cost that is right for one pack and volume is wrong for the next. Four
            things drive the unit price, in order of weight: active ingredient cost, which is usually the largest
            line and the most volatile because it tracks the raw material market; batch size, which is the factor
            you control, since the same product at three times the batch does not cost three times as much to
            make; pack format, which moves a price more than most people expect; and dosage form, because sterile
            work carries a different cost base from oral solids.
          </p>

          <p>
            Minimum order quantity is quoted against your actual product and pack rather than published as one
            figure, because within a single dosage form it moves with the formulation, the pack format and the
            flavour. It is a batch-economics number rather than a sales policy: below a certain size the per-unit
            price rises faster than any discount can absorb.
          </p>

          <p>
            The full cost breakdown — what sits in a base quotation, what is billed separately, and what sets the
            minimum form by form — is on the contract manufacturing page rather than repeated here.
          </p>

          <p>
            <Link href="/services/contract-manufacturing" className="pmx-text-link">
              Full cost structure and what a quotation includes →
            </Link>
          </p>
        </div>
      </section>

      {/* ---------- MODELS ---------- */}
      <section className="pmx-section pmx-glance-section">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">04</span>
            <h2>Four ways companies work with us</h2>
          </div>

          <p className="pmx-heading-copy">
            You pick by who owns the brand, who owns the formula and how much commercial risk you want to carry.
            The terms for each sit on its own page rather than being repeated here.
          </p>

          <div className="pmx-related-list">
            {models.map(([title, body, href, detail]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
                <Link href={href} className="pmx-text-link">
                  {detail} →
                </Link>
              </article>
            ))}
          </div>

          <p>
            Not sure which fits? Send the product list and we will tell you which route each part of it belongs in
            — including, where it is true, that you would be better off manufacturing it yourself.
          </p>
        </div>
      </section>

      {/* ---------- PACKAGING ---------- */}
      <section className="pmx-section pmx-quality-section" id="packaging">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">05</span>
            <h2>Packaging and labelling</h2>
          </div>

          <p className="pmx-heading-copy">
            Pack format is chosen on the product&apos;s moisture and light sensitivity first and on presentation
            second — alu-alu for a hygroscopic tablet, amber glass for a light-sensitive liquid. Pack sizes are
            confirmed against your specification at quotation.
          </p>

          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Dosage form</th>
                  <th>Pack formats</th>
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
            Secondary and tertiary packing — mono cartons, outer cartons, shrink-wrapped bundles and corrugated
            shippers — is set to suit your despatch pattern and your distributor&apos;s storage. Patient
            information leaflets and package inserts are prepared against the batch they belong to.
          </p>

          <p>
            Artwork is proofed and signed off by you in writing before any printing begins. Own-brand labelling is
            the default: the pack carries your identity, with the manufacturing unit named only where the Rules
            place it.
          </p>

          <p>
            <Link href="/services/oem-private-label" className="pmx-text-link">
              Artwork development, pack design and shade matching →
            </Link>
          </p>
        </div>
      </section>

      {/* ---------- DOCUMENTATION ---------- */}
      <section className="pmx-section pmx-why-section" id="documents">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">06</span>
            <h2>Documentation with every batch</h2>
          </div>

          <p className="pmx-heading-copy">
            A defined document set travels with every consignment rather than following by email a week later:
          </p>

          <div className="pmx-quality-list">
            {batchDocuments.map((doc) => (
              <div key={doc}>
                <p>{doc}</p>
              </div>
            ))}
          </div>

          <p>
            Batch records are retained by the manufacturing unit and can be made available for your audit or your
            regulator&apos;s. Retained samples of every batch are held under specified storage conditions — without
            them a market complaint can only be apologised for, never investigated. Retention periods are confirmed
            in the quality agreement.
          </p>

          <p>
            <Link href="/services/export-services" className="pmx-text-link">
              Export consignments carry additional certificates — see the full set →
            </Link>
          </p>
        </div>
      </section>

      {/* ---------- BUYER CHECKS ---------- */}
      <section className="pmx-section pmx-audience-section" id="checks">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">07</span>
            <h2>What to ask any manufacturing partner before you order</h2>
          </div>

          <p className="pmx-heading-copy">
            Everyone in this category advertises quality and capacity, and claims without evidence are what every
            competitor also writes. These are the questions that actually separate suppliers — ask them of us and
            of everyone else on your shortlist.
          </p>

          <div className="pmx-service-ledger svc-steps pmx-reveal">
            {buyerChecks.map(([title, body], index) => (
              <div className="pmx-service-ledger-row" key={title}>
                <span className="pmx-kicker">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="pmx-section pmx-faq-section" id="faqs">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">08</span>
            <h2>Pharmaceutical manufacturing FAQs</h2>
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
            <h2>Request a pharmaceutical manufacturing quote</h2>
          </div>

          <p className="pmx-heading-copy">
            Send your product list, dosage form and approximate quantity, and you receive a firm quotation with the
            minimum order quantity and the lead time on it — not a brochure.
          </p>

          <ContactForm />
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
