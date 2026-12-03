import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Pharmaceutical Contract Manufacturing",
  description:
    "How contract manufacturing minimums and costs are actually set, what a quotation should contain, and what the agreement needs to say about your formulation and brand. Request a quote.",
  alternates: { canonical: "/services/contract-manufacturing" },
};

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

/* ------------------------------------------------------------------ *
 * CONTENT NOTE — see the pillar page for the full rule.
 * This page owns: MOQ logic, cost structure, agreement terms, licence
 * and liability split, and the model comparison. No certification,
 * licence, capacity, MOQ, lead-time, payment-term or exclusivity
 * figure is stated, because none has been evidenced. Add one only
 * with the document in hand.
 * ------------------------------------------------------------------ */

const trustStrip = [
  ["You keep", "Brand, trademark and formulation"],
  ["Quoted upfront", "MOQ, unit price at a stated batch size, lead time"],
  ["Agreement", "Written, before the first batch"],
  ["Based in", "Mumbai, Maharashtra"],
] as const;

const jumpLinks = [
  ["MOQ and batch sizes", "#moq"],
  ["Cost and quotations", "#cost"],
  ["Agreement terms", "#agreement"],
  ["Licence and liability", "#licence"],
  ["Which model fits", "#models"],
  ["FAQs", "#faqs"],
  ["Get a quote", "#enquiry"],
] as const;

const minimumLogic = [
  ["Tablets", "Compression and coating run length", "Coating type, blister against alu-alu, number of strengths"],
  ["Capsules", "Filling run length and shell changeover", "Shell type, pellet against powder fill"],
  ["Syrups and oral liquids", "Vessel capacity and bottle line changeover", "Bottle type, flavour change, sugar-free base"],
  ["Injectables — vials and ampoules", "Sterile batch viability", "Fill volume, terminal against aseptic filling"],
  ["Dry powder injection", "Sterile batch viability", "Vial size, diluent ampoule included or not"],
  ["Ointments and creams", "Vessel capacity and tube line changeover", "Base type, tube against jar, fill weight"],
  ["Derma and skin care", "Shade and base changeover", "Shade matching, pump against flip-top pack"],
  ["Antibiotics", "Segregated line clearance and cleaning cycle", "Segregation requirement, cleaning validation"],
  ["Generics", "Whether the molecule is already on the available list", "Development needed or not"],
] as const;

const costTable = [
  ["Active ingredient and excipients", "In the base quote", "Raw material market, source, grade"],
  ["Manufacturing and labour", "In the base quote", "Batch size, dosage form, number of strengths"],
  ["In-process and finished-product testing", "In the base quote", "Specification and the number of tests"],
  ["Primary packaging", "In the base quote", "Format: blister, alu-alu, bottle, tube, vial"],
  ["Secondary packaging", "In the base quote", "Carton printing, insert, shipper configuration"],
  ["Batch documentation set", "In the base quote", "Standard set; extra documents billed"],
  ["Batch release", "In the base quote", "—"],
  ["Artwork plates and cylinders", "Billed separately", "One-time, per pack and per colour count"],
  ["Stability studies", "Billed separately", "Only where the formulation is new to the facility"],
  ["Analytical method development", "Billed separately", "Only where no validated method exists"],
  ["Registration support documents", "Billed separately", "Destination market requirements"],
  ["Freight and insurance", "Billed separately", "Unless a delivered price is requested"],
] as const;

const agreementTerms = [
  [
    "What the agreement covers",
    "Scope of products, specifications, minimum order quantity and pricing basis, lead times, quality responsibilities, who holds which licence, IP ownership, confidentiality, duration, territory and termination. It also names both parties exactly as they will appear on the label.",
  ],
  [
    "Brand and IP ownership",
    "Your brand, your trademark and your formulation remain yours. That is written into the agreement, not implied by it. A formulation you bring is used for your product only and is not offered to another client in any form. Where a formulation is developed for you, ownership of the result and of any analytical method developed alongside it is stated explicitly in the agreement rather than left to understanding.",
  ],
  [
    "Confidentiality",
    "A signed mutual non-disclosure agreement before any technical discussion is ordinary practice in this category, and a manufacturer who treats the request as unusual has told you something useful. Ask for one before you share a formulation.",
  ],
  [
    "The quality agreement",
    "Separate from the commercial agreement and just as important. It assigns every quality responsibility to one named party: specification approval, raw material release, in-process checks, finished-product release, retained samples, complaint handling and recall. Without one, responsibility gets argued about after the event instead of agreed before it.",
  ],
  [
    "Change control",
    "No change to formulation, active ingredient source, specification, pack or artwork should be made without your written approval, and changes the manufacturer needs to make should be notified before they happen with the reason given. This is where most of these relationships quietly go wrong, so it belongs in the agreement as a clause rather than a promise.",
  ],
  [
    "Termination and exit",
    "On termination you should receive your formulation documentation, your artwork files, your retained batch records and any remaining finished stock against payment. The risks in this kind of arrangement concentrate at exit, which is exactly why the exit terms are worth settling at the start.",
  ],
] as const;

const agreementStructures = [
  [
    "Principal to principal",
    "Two independent parties, each holding its own licence. This is the structure most contract work uses.",
  ],
  [
    "Loan licence",
    "You hold the manufacturing licence and use approved premises, so the regulatory responsibility sits with you rather than with the facility. It suits companies that need the product registered in their own name.",
  ],
  [
    "Toll manufacturing",
    "You supply the materials and pay a conversion charge.",
  ],
  [
    "Turnkey",
    "The opposite of toll: everything is sourced for you and handed over as finished, packed, documented stock.",
  ],
] as const;

const responsibilities = [
  ["Drug manufacturing licence", "—", "Manufacturing unit"],
  ["Licence to sell and distribute", "You", "—"],
  ["Formulation ownership", "You", "—"],
  ["Specification approval", "Approves", "Proposes"],
  ["Artwork design and approval", "You", "Proofs and prints"],
  ["Label regulatory compliance", "Joint", "Joint"],
  ["Raw material qualification and release", "—", "Manufacturing unit"],
  ["In-process and finished-product testing", "—", "Manufacturing unit"],
  ["Batch release", "—", "Manufacturing unit"],
  ["Batch records and retention", "—", "Manufacturing unit"],
  ["Retained samples", "—", "Manufacturing unit"],
  ["Storage after despatch", "You", "—"],
  ["Distribution and market complaints", "You", "Investigates"],
  ["Recall decision and execution", "Notified", "Manufacturing unit"],
  ["Withdrawal from your distribution chain", "You", "—"],
] as const;

const modelComparison = [
  ["Who owns the brand", "You", "You", "You"],
  ["Who owns the formulation", "You, or the developer where commissioned", "Usually the manufacturer", "Usually the manufacturer, or you under OEM"],
  ["Who holds the drug licence", "Manufacturing unit", "Manufacturing unit", "Manufacturing unit"],
  ["Who handles artwork", "You design, we proof and print", "You design, we proof and print", "Designed to your brief"],
  ["Volume commitment", "Committed over a term", "Order by order", "Order by order"],
  ["Capacity reserved", "Where agreed", "No", "No"],
  ["Best for", "A settled portfolio with predictable volumes", "Adding products without a plant", "Ranges where pack design is the product"],
] as const;

const inHouseComparison = [
  ["Capital outlay", "None beyond working capital", "Substantial, and committed before the first batch"],
  ["Regulatory burden", "Sits with the manufacturing unit", "Sits with you"],
  ["Drug manufacturing licence", "Held by the manufacturing unit", "Obtained and maintained by you"],
  ["Fixed cost when idle", "Nil", "Full"],
  ["Adding a dosage form", "A purchase order", "New block, qualification, licence amendment"],
  ["Technical staffing", "The facility's", "Yours to recruit and retain"],
  ["Quality system cost", "Included in the unit price", "Yours to build and staff"],
  ["Unit cost at high volume", "Higher", "Lower"],
  ["Control over scheduling", "Shared", "Full"],
  ["Best for", "Portfolios spanning several forms, uneven demand, fast launches", "One or two products at sustained high volume"],
] as const;

const clientProfiles = [
  ["Pharma startup, first launch", "Lowest minimum, one or two products", "IP ownership, exit terms, trial batch"],
  ["Small company, growing range", "Mid volume, repeat orders across forms", "Change control, minimum order flexibility"],
  ["Marketing company consolidating supply", "Annual volumes across forms", "Capacity reservation, price protection"],
  ["Distributor or institutional supply", "Large single-form volume", "Delivery window, documentation completeness"],
  ["Exporter or overseas principal", "Container scale", "Destination documents, registration support"],
] as const;

const faqs = [
  [
    "What is contract manufacturing in pharma?",
    "The licensed production of finished medicines for a company that owns the brand but not a plant. The manufacturing unit holds the drug manufacturing licence and carries the manufacturing liability; the brand owner holds the licence to sell and carries the market. Both names appear on the pack.",
  ],
  [
    "What is the minimum order quantity?",
    "It depends on the dosage form. Tablets and capsules carry the lowest minimums; sterile injectables the highest, because a sterile batch cannot run below a viable size. It also moves with formulation, pack format and flavour, so tell us all three at enquiry and the figure we quote will hold. The table above sets out what drives it for each form.",
  ],
  [
    "How is contract manufacturing cost calculated?",
    "Per unit, at a stated batch size, built from four components: active ingredient and excipient cost, manufacturing, packaging, and testing plus documentation. Actives are usually the largest and most volatile line. Two quotations are only comparable if they are at the same batch size and the same pack — always ask for both figures.",
  ],
  [
    "What does a quotation include?",
    "Manufacturing, in-process and finished-product testing, primary and secondary packing to your approved artwork, the batch documentation set and batch release. Billed separately and named individually: artwork plates, stability studies on a new formulation, analytical method development, extra registration documents and freight. The full breakdown is the table above.",
  ],
  [
    "Who owns the formulation and brand?",
    "You do. Your brand, your trademark and any formulation you bring remain yours, and that is written into the agreement rather than implied by it. A formulation you supply is used for your product only and is never offered to another client. Where a formulation is developed for you, ownership of the result is stated explicitly in the agreement — ask for that clause in writing before development starts.",
  ],
  [
    "Should an NDA be signed before discussing a formulation?",
    "Yes, and it is ordinary practice in this category. A mutual non-disclosure agreement before any technical discussion protects both sides, and any manufacturer who treats the request as unusual has told you something worth knowing.",
  ],
  [
    "Who holds the drug manufacturing licence?",
    "The manufacturing unit does, and you should ask for the copy. You hold the licence to sell, in practice a wholesale drug licence for the premises you trade from. Check that the licence actually covers the dosage form you need rather than assuming it does: read the schedule, not the certificate.",
  ],
  [
    "What is the difference between a CMO and a CDMO?",
    "Development. A CMO manufactures to a formulation you already hold; a CDMO creates the formulation, transfers the method, runs scale-up and generates the stability data before manufacturing it. So it is really a question about what you already own: if you hold a validated formulation you need a CMO, and if you hold only a molecule you need development capability as well.",
  ],
  [
    "How does this differ from third-party manufacturing?",
    "Commitment, not production. Third-party work is order by order with no volume commitment. A contract agreement carries committed volumes and often reserved capacity and price protection. The same lines, the same batch record, a different commercial exposure.",
  ],
  [
    "What documents do I need before we start?",
    "From you: drug licence copy, GST registration, purchase order, approved artwork, and evidence your brand name is clear to use, plus your formulation and specification where you are supplying them. From the manufacturing side: the licence copy, certificate of analysis, batch record extracts and the signed agreement. The full checklist is on the third-party manufacturing page.",
  ],
  [
    "How do I get a quotation?",
    "Use the form below or email your product list. We need the molecule, strength, dosage form, pack and approximate annual quantity. Say so if you want the agreement outline alongside the price and it comes with it.",
  ],
] as const;

const relatedServices = [
  [
    "Pharmaceutical manufacturing",
    "Dosage forms, the order process, packaging and batch documentation in full.",
    "/services/pharmaceutical-manufacturing",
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

export default function ContractManufacturingPage() {
  /* FAQPage schema deliberately omitted — FAQ rich results deprecated 7 May 2026. */
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Pharmaceutical Contract Manufacturing",
    provider: { "@type": "Organization", name: "Medico Pharma Healthcare" },
    areaServed: { "@type": "Country", name: "India" },
    serviceType: "Pharmaceutical Contract Manufacturing",
    description:
      "Contract manufacturing coordination for finished pharmaceutical formulations, with minimum order quantity, cost structure and agreement terms set out before the first batch.",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "/" },
      { "@type": "ListItem", position: 2, name: "Services", item: "/services" },
      { "@type": "ListItem", position: 3, name: "Contract Manufacturing" },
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
            <span className="svc-eyebrow">Contract manufacturing</span>
            <h1 className="hero-anim" style={{ animationDelay: "180ms" }}>
              Pharmaceutical Contract Manufacturing <em>Services in India</em>
            </h1>

            <p className="pmx-anim" style={delay(260)}>
              You keep the brand, the formulation and the market. We place production with a licensed
              manufacturing facility — with the minimum order quantity, the cost basis and the lead time quoted
              before you commit.
            </p>

            <div className="pmx-hero-actions pmx-anim" style={delay(360)}>
              <a href="#enquiry" className="pmx-button pmx-button-solid">
                Request a contract manufacturing quote <span aria-hidden="true">→</span>
              </a>
              <a href="#moq" className="pmx-button pmx-button-quiet">
                See how minimums are set <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="svc-hero-media">
            <div className="svc-hero-frame">
              <Image
                src="/images/services/contract-manufacturing.webp"
                alt="Operator checking filled trays moving along a pharmaceutical packing line"
                width={1000}
                height={800}
                priority
                sizes="(max-width: 980px) 100vw, 46vw"
              />
            </div>
            <div className="svc-hero-badge">
              <b>Written agreement</b>
              <span>Before the first batch</span>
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
            Medico Pharma Healthcare arranges pharmaceutical contract manufacturing from Mumbai, Maharashtra, under
            written agreement. You own the brand, the trademark and the formulation. The manufacturing unit owns the
            licence, the production lines and the batch documentation.
          </p>
          <p>
            Contract manufacturing here means a defined commercial arrangement rather than an open-ended supply
            relationship: a minimum order quantity and a lead time fixed in writing before the first batch, a cost
            structure with nothing hidden inside it, and an agreement that states who holds what.
          </p>
          <p>
            Marketing companies, distributors and new pharma brands all work with us the same way — send the
            molecule, strength, pack format and approximate annual volume, and you receive a formal quotation rather
            than a product catalogue.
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

      {/* ---------- MOQ ---------- */}
      <section className="pmx-section pmx-capabilities" id="moq">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">01</span>
            <h2>Contract manufacturing minimums, batch sizes and lead times</h2>
          </div>

          <p className="pmx-heading-copy">
            There is no universal minimum order quantity in pharmaceutical contract manufacturing. It moves with the
            dosage form, and within a form it moves again with formulation, pack format and flavour. Most
            manufacturers will not explain how it is set at all; explaining it answers the question and saves both
            sides a call.
          </p>

          <h3>How a minimum is set</h3>
          <p>
            Minimum order quantity is not a sales policy. It is the point below which a batch cannot carry its own
            fixed costs: equipment setup, line clearance, cleaning validation, in-process testing and
            finished-product release cost the same on a small batch as on a large one. Below the minimum, the
            per-unit price rises faster than any discount can absorb.
          </p>

          <h3>What sets the minimum, form by form</h3>
          <p>
            The figure is quoted against your actual product and pack rather than published as one number, because
            within a single dosage form it moves with the formulation, the pack format and the flavour. What does
            not change is the logic behind it, and that is worth knowing before you compare quotations.
          </p>

          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Dosage form</th>
                  <th>What sets its minimum</th>
                  <th>What shifts it</th>
                </tr>
              </thead>
              <tbody>
                {minimumLogic.map(([form, sets, shifts]) => (
                  <tr key={form}>
                    <td>{form}</td>
                    <td>{sets}</td>
                    <td>{shifts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3>What changes your minimum</h3>
          <p>
            Four things move it. The formulation, because a master new to the facility needs a trial batch first.
            The pack format, since alu-alu and bottle lines carry different change-over costs. Flavour or shade,
            which adds a cleaning cycle between variants. And the active itself, where a high-value ingredient
            raises the capital tied up in a single batch. Tell us all four at enquiry stage and the figure we quote
            will hold.
          </p>

          <h3>Lead time and repeat orders</h3>
          <p>
            Lead time runs from approved artwork and purchase order, not from enquiry — artwork is the step that
            most often holds a launch. A formulation new to the facility adds time for development, trial batch and
            stability before the commercial run. A repeat order against an existing formulation and approved
            artwork runs faster, because formulation review, artwork proofing and material qualification are
            already behind you. Standing schedules can reserve a production slot, which takes lead time out of your
            planning altogether.
          </p>
        </div>
      </section>

      {/* ---------- COST ---------- */}
      <section className="pmx-section pmx-models-section" id="cost">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">02</span>
            <h2>Cost structure and what a quotation includes</h2>
          </div>

          <p className="pmx-heading-copy">
            We publish no prices, because a cost that is right for one pack and volume is wrong for the next. What
            we do publish is the structure, so you can read a quotation — ours or anyone else&apos;s — and know
            what sits inside it and what does not. Hidden cost in raw material, testing or documentation is the
            most common source of commercial friction in this category, and all of it is avoidable.
          </p>

          <h3>What drives price per unit</h3>
          <p>
            Four factors, in order of weight: active ingredient cost, batch size, pack format and dosage form.
            Actives and excipients are usually the largest single line and the most volatile, because they track
            the raw material market rather than anyone&apos;s costs. Batch size is the factor you control: the same
            product at three times the batch size does not cost three times as much to make.
          </p>

          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Cost component</th>
                  <th>Where it sits</th>
                  <th>What it depends on</th>
                </tr>
              </thead>
              <tbody>
                {costTable.map(([component, placement, depends]) => (
                  <tr key={component}>
                    <td>{component}</td>
                    <td>{placement}</td>
                    <td>{depends}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            Everything in the lower block should appear as a named line in the quotation, never as a percentage.
            Ask for it that way from any supplier.
          </p>

          <h3>How packaging affects price</h3>
          <p>
            More than most people expect. Alu-alu costs more than blister, a printed mono carton more than a plain
            one, glass more than PET, and an insert leaflet adds a step. We quote against the pack you will
            actually ship, so give us the final pack specification rather than a generic one.
          </p>

          <h3>How to request a quotation</h3>
          <p>
            Send the molecule or product name, strength, dosage form, pack format and approximate annual quantity.
            That is enough to quote against. Ask and the agreement outline comes with the price.
          </p>
        </div>
      </section>

      {/* ---------- AGREEMENT ---------- */}
      <section className="pmx-section pmx-quality-section" id="agreement">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">03</span>
            <h2>The agreement: terms, IP and exclusivity</h2>
          </div>

          <p className="pmx-heading-copy">
            Nothing should start without a written agreement. What follows is what a contract manufacturing
            agreement needs to contain, set out before you ask, because the terms are where this relationship
            either works or quietly does not. Duration, territory rights and payment terms are settled with your
            quotation rather than published, since all three depend on the product and the volume.
          </p>

          <div className="pmx-service-ledger svc-steps pmx-reveal">
            {agreementTerms.map(([title, body], index) => (
              <div className="pmx-service-ledger-row" key={title}>
                <span className="pmx-kicker">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </div>
            ))}
          </div>

          <h3>Other agreement structures</h3>
          <p>
            Four come up often enough to name plainly, and the difference between them is who carries the
            regulatory responsibility.
          </p>
          <div className="pmx-quality-list">
            {agreementStructures.map(([title, body]) => (
              <div key={title}>
                <strong>{title}</strong>
                <p>{body}</p>
              </div>
            ))}
          </div>
          <p>
            Loan licensing is covered in full on the{" "}
            <Link href="/services/third-party-manufacturing" className="pmx-text-link">
              third-party manufacturing page
            </Link>
            .
          </p>
        </div>
      </section>

      {/* ---------- LICENCE AND LIABILITY ---------- */}
      <section className="pmx-section pmx-why-section" id="licence">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">04</span>
            <h2>Drug licence, regulatory responsibility and liability</h2>
          </div>

          <p className="pmx-heading-copy">
            The question here is never just who makes the product. It is who is answerable for it.
          </p>

          <h3>Who holds the manufacturing licence</h3>
          <p>
            The manufacturing unit does, and you should ask for the licence copy so you can check it against the
            issuing authority&apos;s own records. The licence holder carries the manufacturing liability, so check
            that the licence actually covers the activity you are asking for rather than assuming it does. Read the
            schedule, not the certificate — a licence that covers tablets does not cover injectables, and one that
            covers general oral solids does not cover beta-lactams.
          </p>

          <h3>Do you need a licence too?</h3>
          <p>
            Yes, on both sides, for different things. The manufacturing unit holds the manufacturing licence. You
            need a licence to sell — in practice a wholesale drug licence for the premises you trade from — plus
            GST registration and a brand name cleared for use. Neither party can substitute for the other&apos;s.
          </p>

          <h3>Who appears on the label</h3>
          <p>
            The manufacturing unit appears as manufactured by; you appear as marketed by. That is a legal statement
            of responsibility rather than a branding choice. Your brand is the prominent element; the
            manufacturer&apos;s name appears where the regulations place it.
          </p>

          <h3>Your right to audit</h3>
          <p>
            You are entitled to audit the manufacturing unit and you should. An audit of premises, records and
            systems is normal practice and belongs in the agreement as a right rather than a favour. Notice periods
            are set in the agreement.
          </p>

          <h3>Recall</h3>
          <p>
            The manufacturing unit initiates and executes; you are notified immediately and are responsible for
            withdrawal from your own distribution chain. A written recall procedure with named responsibilities on
            both sides should form part of the quality agreement.
          </p>

          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Responsibility</th>
                  <th>You</th>
                  <th>Manufacturing side</th>
                </tr>
              </thead>
              <tbody>
                {responsibilities.map(([item, you, us]) => (
                  <tr key={item}>
                    <td>{item}</td>
                    <td>{you}</td>
                    <td>{us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ---------- MODELS ---------- */}
      <section className="pmx-section pmx-glance-section" id="models">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">05</span>
            <h2>Contract, third-party or private label: which model fits</h2>
          </div>

          <p className="pmx-heading-copy">
            There are three models in common use in India, and the differences that matter are about ownership, not
            production. Nothing changes on the factory floor.
          </p>

          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Factor</th>
                  <th>Contract</th>
                  <th>Third-party</th>
                  <th>Private label / OEM</th>
                </tr>
              </thead>
              <tbody>
                {modelComparison.map(([factor, contract, third, label]) => (
                  <tr key={factor}>
                    <td>{factor}</td>
                    <td>{contract}</td>
                    <td>{third}</td>
                    <td>{label}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            In practice: contract versus third-party comes down to commitment — third-party is order by order, a
            contract term reserves capacity and protects price. Private label is about whose brand and artwork go
            on the pack rather than how the product is made. Loan licensing turns on who holds the licence, and
            under loan licensing you do. A PCD franchise is not really a comparison at all: contract manufacturing
            makes you a brand owner, a PCD franchise makes you a distributor of someone else&apos;s brand.
          </p>

          <h3>Contract manufacturing or your own plant</h3>
          <p>
            The honest version of this comparison has a crossover point in it, not a verdict. It turns on one
            question: can a single dosage form fill a plant? Below that line, outsourcing wins on arithmetic. Above
            it, in-house does — and we will say so if your numbers point that way.
          </p>

          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Factor</th>
                  <th>Contract manufacturing</th>
                  <th>Building in-house</th>
                </tr>
              </thead>
              <tbody>
                {inHouseComparison.map(([factor, outsourced, inHouse]) => (
                  <tr key={factor}>
                    <td>{factor}</td>
                    <td>{outsourced}</td>
                    <td>{inHouse}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            The regulatory burden is the least discussed line in that table and the most expensive to acquire
            yourself: compliance, inspections, qualification records, recall responsibility and the cost of staying
            current with revised requirements. Idle capacity is the other one — an owned plant is paid for whether
            it runs or not.
          </p>
        </div>
      </section>

      {/* ---------- CLIENTS ---------- */}
      <section className="pmx-section pmx-audience-section">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">06</span>
            <h2>Who we arrange contract manufacturing for</h2>
          </div>

          <p className="pmx-heading-copy">
            What changes between these five is not the production — it is which clause of the agreement matters
            most to them.
          </p>

          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Client profile</th>
                  <th>Typical order</th>
                  <th>What matters most in the agreement</th>
                </tr>
              </thead>
              <tbody>
                {clientProfiles.map(([profile, order, matters]) => (
                  <tr key={profile}>
                    <td>{profile}</td>
                    <td>{order}</td>
                    <td>{matters}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            For a startup the formulation may be the whole company, so the exit clause and IP ownership are read
            twice. For a growing range it is change control, because uncontrolled changes to pack or source are
            what create recalls. For institutional supply it is the delivery window and the document set, not the
            price — tell us a tender deadline at enquiry stage, not after award.
          </p>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="pmx-section pmx-faq-section" id="faqs">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">07</span>
            <h2>Contract manufacturing FAQs</h2>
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
            <span className="pmx-section-code">08</span>
            <h2>Request a contract manufacturing quote</h2>
          </div>

          <p className="pmx-heading-copy">
            Send the product and the volume and you receive a formal written quotation with the minimum order
            quantity, the unit price at a stated batch size and the lead time — not a catalogue.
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
